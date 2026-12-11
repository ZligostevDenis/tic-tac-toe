export type CellValue = 'X' | 'O' | null;
export type Board = CellValue[][];
export type Player = 'X' | 'O';
export type GameStatus = 'playing' | 'won' | 'draw';

export interface WinnerLine {
  cells: [number, number][];
  player: Player;
}