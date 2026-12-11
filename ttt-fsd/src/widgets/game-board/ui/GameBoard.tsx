import { FC } from 'react';
import { Board, WinnerLine } from '@/entities/game';
import { Cell } from './Cell';
import styles from './GameBoard.module.css';

interface GameBoardProps {
  board: Board;
  winnerLine: WinnerLine | null;
  isGameOver: boolean;
  onCellClick: (row: number, col: number) => void;
}

export const GameBoard: FC<GameBoardProps> = ({ board, winnerLine, isGameOver, onCellClick }) => {
  const isWinningCell = (row: number, col: number) =>
    winnerLine?.cells.some(([r, c]) => r === row && c === col) ?? false;

  return (
    <div className={styles.container} role="group" aria-label="Игровое поле, 3 на 3">
      {board.map((row, rIdx) =>
        row.map((cell, cIdx) => (
          <Cell
            key={`${rIdx}-${cIdx}`}
            value={cell}
            row={rIdx}
            col={cIdx}
            isWinning={isWinningCell(rIdx, cIdx)}
            disabled={isGameOver}
            onSelect={onCellClick}
          />
        ))
      )}
    </div>
  );
};
