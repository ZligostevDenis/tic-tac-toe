import { FC } from 'react';
import { GameStatus as GameStatusType, Player } from '@/entities/game';
import { cn } from '@/shared/lib/utils';
import styles from './GameStatus.module.css';

interface GameStatusProps {
  status: GameStatusType;
  currentPlayer: Player;
  winner: Player | null;
}

export const GameStatus: FC<GameStatusProps> = ({ status, currentPlayer, winner }) => {
  const isPlaying = status === 'playing';

  return (
    <div className={styles.container} aria-live="polite" aria-atomic="true">
      <div className={styles.players} aria-hidden="true">
        <span className={cn(styles.chip, styles.x, !isPlaying && winner === 'X' && styles.active, isPlaying && currentPlayer === 'X' && styles.active)}>X</span>
        <span className={cn(styles.chip, styles.o, !isPlaying && winner === 'O' && styles.active, isPlaying && currentPlayer === 'O' && styles.active)}>O</span>
      </div>

      <p className={styles.text}>
        {status === 'won' && (
          <span className={styles.result}>Победили {winner === 'X' ? 'крестики' : 'нолики'}!</span>
        )}
        {status === 'draw' && <span className={styles.result}>Ничья. Поле заполнено.</span>}
        {status === 'playing' && (
          <>
            Сейчас ходит <strong>{currentPlayer === 'X' ? 'крестик' : 'нолик'}</strong>
          </>
        )}
      </p>
    </div>
  );
};
