export class Jogo {

    private jogadas: number[] = []
    
    resetar() {
        this.jogadas.length = 0
    }

    obterJogadas() {
        return [...this.jogadas]
    }

    jogar(index: number) {
        if(this.obterVencedor() !== null) {
            return false
        }
        const { neutro } = this.obterEstado()
        if(!neutro.includes(index)) {
            return false
        }
        this.jogadas.push(index)
        return true
    }

    obterVencedor(): 0|1|-1|null {
        const { neutro, ofensor, defensor } = this.obterEstado()
        if(this.filtrarSequencias(ofensor).length > 0) {
            return 1
        }
        if(this.filtrarSequencias(defensor).length > 0) {
            return -1
        }
        if(!neutro.length) {
            return 0
        }
        return null
    }

    obterEstado() {
        const permitidos = [0, 1, 2, 3, 4, 5, 6, 7, 8]
        const neutro = permitidos.filter(x => !this.jogadas.includes(x))
        const ofensor = this.jogadas.filter((x, i) => i % 2 === 0)
        const defensor = this.jogadas.filter(x => !ofensor.includes(x))
        return { neutro, ofensor, defensor }
    }

    private obterSequencias() {
        return [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // linhas
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // colunas
            [0, 4, 8], [2, 4, 6], // diagonais
        ]
    }

    private filtrarSequencias(escolhas: number[]) {
        return this.obterSequencias().filter(sequencia => sequencia.every(x => escolhas.includes(x)))
    }

}