import { Board, CellValue, WinnerLine } from './types';
import { WIN_COMBINATIONS } from './constants';

export const checkWinner = (board: Board): WinnerLine | null => {
  const flat = board.flat();

  for (const combo of WIN_COMBINATIONS) {
    const [a, b, c] = combo;
    if (flat[a] && flat[a] === flat[b] && flat[a] === flat[c]) {
      return {
        player: flat[a],
        cells: [
          [Math.floor(a / 3), a % 3],
          [Math.floor(b / 3), b % 3],
          [Math.floor(c / 3), c % 3],
        ] as WinnerLine['cells']
      };
    }
  }
  return null;
};

export const checkDraw = (board: Board): boolean =>
  board.flat().every((cell): cell is CellValue => cell !== null);