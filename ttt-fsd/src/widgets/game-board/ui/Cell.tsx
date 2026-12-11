import { FC } from 'react';
import { CellValue } from '@/entities/game';
import { cn } from '@/shared/lib/utils';
import styles from './Cell.module.css';

interface CellProps {
  value: CellValue;
  row: number;
  col: number;
  isWinning: boolean;
  disabled: boolean;
  onSelect: (row: number, col: number) => void;
}

const XMark: FC = () => (
  <svg className={cn(styles.mark, styles.x)} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
    <line x1="10" y1="10" x2="30" y2="30" />
    <line x1="30" y1="10" x2="10" y2="30" />
  </svg>
);

const OMark: FC = () => (
  <svg className={cn(styles.mark, styles.o)} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
    <circle cx="20" cy="20" r="11" />
  </svg>
);

export const Cell: FC<CellProps> = ({ value, row, col, isWinning, disabled, onSelect }) => {
  const label = value
    ? `Клетка ${row + 1}, ${col + 1}. Занята: ${value}`
    : `Клетка ${row + 1}, ${col + 1}. Свободна`;

  return (
    <button
      type="button"
      className={cn(styles.cell, isWinning && styles.winning)}
      onClick={() => onSelect(row, col)}
      aria-label={label}
      disabled={disabled || value !== null}
    >
      {value === 'X' && <XMark />}
      {value === 'O' && <OMark />}
    </button>
  );
};
