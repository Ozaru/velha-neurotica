import { Injectable } from '@angular/core';

/**
 * Represents the current state of the tic‑tac‑toe board.
 * All values are zero‑based indexes (0‑8).
 */
export interface GameState {
  neutro: number[];
  ofensor: number[];
  defensor: number[];
}

/**
 * All winning sequences for a 3×3 board.
 */
export const WINNING_SEQUENCES: number[][] = [
  // rows
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  // columns
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  // diagonals
  [0, 4, 8],
  [2, 4, 6],
];

@Injectable({ providedIn: 'root' })
export class JogoService {
  private jogadas: number[] = [];

  /** Reset the game state. */
  reset(): void {
    this.jogadas.length = 0;
  }

  /** Return a copy of the moves. */
  getJogadas(): number[] {
    return [...this.jogadas];
  }

  /** Try to play a move at the given index. */
  play(index: number): boolean {
    if (this.getWinner() !== null) {
      return false;
    }
    const { neutro } = this.getState();
    if (!neutro.includes(index)) {
      return false;
    }
    this.jogadas.push(index);
    return true;
  }

  /** Determine the winner: 1 = ofensor, -1 = defensor, 0 = draw, null = ongoing */
  getWinner(): 0 | 1 | -1 | null {
    const { neutro, ofensor, defensor } = this.getState();
    if (this.filterSequences(ofensor).length > 0) {
      return 1;
    }
    if (this.filterSequences(defensor).length > 0) {
      return -1;
    }
    if (!neutro.length) {
      return 0;
    }
    return null;
  }

  /** Return the current state of the board. */
  getState(): GameState {
    const permitidos = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    const neutro = permitidos.filter((x) => !this.jogadas.includes(x));
    const ofensor = this.jogadas.filter((_, i) => i % 2 === 0);
    const defensor = this.jogadas.filter((x) => !ofensor.includes(x));
    return { neutro, ofensor, defensor };
  }

  /** Return the board as an array of 9 cells: 0 neutral, 1 ofensor, -1 defensor */
  getBoard(): number[] {
    const { neutro, ofensor, defensor } = this.getState();
    const tabuleiro: number[] = new Array(9).fill(0);
    neutro.forEach((x) => (tabuleiro[x] = 0));
    ofensor.forEach((x) => (tabuleiro[x] = 1));
    defensor.forEach((x) => (tabuleiro[x] = -1));
    return tabuleiro;
  }

  private filterSequences(escolhas: number[]): number[][] {
    return WINNING_SEQUENCES.filter((sequencia) => sequencia.every((x) => escolhas.includes(x)));
  }
}
