import { Component, inject } from '@angular/core';
import { NpcService } from './services/npc.service';
import { Jogo } from './services/jogo';

@Component({
  imports: [],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  private npcService = inject(NpcService)
  private jogo = new Jogo()

  reset() {
    this.jogo = new Jogo()
  }

  obterResultado() {
    return this.jogo.obterVencedor()
  }

  obterTabuleiro() {
    const { neutro, ofensor, defensor } = this.jogo.obterEstado()
    const tabuleiro = new Array<number>(9)
    neutro.forEach(x => tabuleiro[x] = 0)
    ofensor.forEach(x => tabuleiro[x] = 1)
    defensor.forEach(x => tabuleiro[x] = -1)
    return tabuleiro
  }

  jogar(index: number) {
    if (this.jogo.jogar(index)) {
      this.escolher()
    }
  }

  escolher() {
    const tabuleiro = this.obterTabuleiro()
    const reverter = this.jogo.obterJogadas().length % 2 !== 0
    const input = !reverter ? tabuleiro : tabuleiro.map(x => {
      if (x === 1) {
        return -1
      } else if (x === -1) {
        return 1
      }
      return 0
    })
    const escolha = this.npcService.escolherJogada(input)
    this.jogo.jogar(escolha)
  }

}
