import { Component, inject } from '@angular/core';
import { NpcService } from './services/npc.service';
import { JogoService } from './services/jogo.service';
import { MarkdownComponent } from 'ngx-markdown';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';

@Component({
  imports: [
    MarkdownComponent,
    NgbAccordionModule,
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
      const input = this.getInput();
      const escolha = this.npcService.escolherJogada(input);
      this.jogo.play(escolha);
    }
  }

  private getInput() {
    if(this.jogo.getJogadas().length % 2 === 0) {
      return this.jogo.getBoard();
    }
    return this.jogo.getBoard().map((x) => x === 1 ? -1 : x === -1 ? 1 : x);
  }

}
