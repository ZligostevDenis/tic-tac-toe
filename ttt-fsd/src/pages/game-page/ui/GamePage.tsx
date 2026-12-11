import { FC } from 'react';
import { GameBoard, useGameBoard } from '@/widgets/game-board';
import { GameStatus, RestartButton } from '@/features/game-status';
import styles from './GamePage.module.css';

export const GamePage: FC = () => {
  const { board, currentPlayer, status, winnerLine, onCellClick, onRestart } = useGameBoard();

  return (
    <main className={styles.page}>
      <header>
        <h1 className={styles.title}>Крестики-Нолики</h1>
        <p className={styles.subtitle}>Соберите три знака в ряд</p>
      </header>

      <GameStatus
        status={status}
        currentPlayer={currentPlayer}
        winner={winnerLine?.player ?? null}
      />

      <div className={styles.boardWrapper}>
        <GameBoard
          board={board}
          winnerLine={winnerLine}
          isGameOver={status !== 'playing'}
          onCellClick={onCellClick}
        />
      </div>

      <div className={styles.restartWrapper}>
        <RestartButton onClick={onRestart} />
      </div>
    </main>
  );
};
