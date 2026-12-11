import { useCallback, useState } from 'react';
import {
  Board,
  GameStatus,
  Player,
  WinnerLine,
  EMPTY_BOARD,
  checkDraw,
  checkWinner,
} from '@/entities/game';

interface GameState {
  board: Board;
  currentPlayer: Player;
  status: GameStatus;
  winnerLine: WinnerLine | null;
}

const copyBoard = (): Board => EMPTY_BOARD.map((row) => [...row]);

const createInitialState = (): GameState => ({
  board: copyBoard(),
  currentPlayer: Math.random() < 0.5 ? 'X' : 'O',
  status: 'playing',
  winnerLine: null,
});

export const useGameBoard = () => {
  const [state, setState] = useState<GameState>(createInitialState);

  const onCellClick = useCallback((row: number, col: number) => {
    setState((prev) => {
      if (prev.status !== 'playing' || prev.board[row][col] !== null) return prev;

      const board = prev.board.map((r, i) =>
        i === row ? r.map((cell, j) => (j === col ? prev.currentPlayer : cell)) : r
      );

      const winnerLine = checkWinner(board);
      if (winnerLine) {
        return { board, currentPlayer: prev.currentPlayer, status: 'won', winnerLine };
      }
      if (checkDraw(board)) {
        return { board, currentPlayer: prev.currentPlayer, status: 'draw', winnerLine: null };
      }
      return {
        board,
        currentPlayer: prev.currentPlayer === 'X' ? 'O' : 'X',
        status: 'playing',
        winnerLine: null,
      };
    });
  }, []);

  const onRestart = useCallback(() => setState(createInitialState()), []);

  return { ...state, onCellClick, onRestart };
};
