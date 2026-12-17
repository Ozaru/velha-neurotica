import { Injectable } from '@angular/core';

/**
 * Representa o estado atual do tabuleiro de tic‑tac‑toe.
 * Todos os valores são índices base‑zero (0‑8).
 */
export interface GameState {
  neutro: number[];
  ofensor: number[];
  defensor: number[];
}

/**
 * Todas as sequências vencedoras para um tabuleiro 3×3.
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

  /** Redefinir o estado do jogo. */
  reset(): void {
    this.jogadas.length = 0;
  }

  /** Retornar uma cópia das jogadas. */
  getJogadas(): number[] {
    return [...this.jogadas];
  }

  /** Tentar jogar em um índice especificado. */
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

  /** Determinar o vencedor: 1 = ofensivo, -1 = defensivo, 0 = empate, null = em andamento */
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

  /** Retornar o estado atual do tabuleiro. */
  getState(): GameState {
    const permitidos = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    const neutro = permitidos.filter((x) => !this.jogadas.includes(x));
    const ofensor = this.jogadas.filter((_, i) => i % 2 === 0);
    const defensor = this.jogadas.filter((x) => !ofensor.includes(x));
    return { neutro, ofensor, defensor };
  }

  /** Retornar o tabuleiro como um array de 9 células: 0 neutro, 1 ofensivo, -1 defensivo */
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
