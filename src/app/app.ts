import { Component, inject } from '@angular/core';
import { NpcService } from './services/npc.service';
import { JogoService } from './services/jogo.service';
import { MarkdownComponent } from 'ngx-markdown';

@Component({
  imports: [
    MarkdownComponent,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  private npcService = inject(NpcService)
  private jogo = inject(JogoService)

  reset() {
    this.jogo.reset();
  }

  obterResultado() {
    return this.jogo.getWinner();
  }

  obterTabuleiro() {
    return this.jogo.getBoard();
  }

  jogar(index: number) {
    if (this.jogo.play(index)) {
      const tabuleiro = this.jogo.getBoard();
      const escolha = this.npcService.escolherJogada(tabuleiro);
      this.jogo.play(escolha);
    }
  }

}
