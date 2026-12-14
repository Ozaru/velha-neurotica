import { Injectable } from "@angular/core";
import { NeuralNetwork } from "brain.js";
import * as treino from './treino.json'
import * as treinamento from "./treino";

@Injectable({ providedIn: 'root' })
export class NpcService {

    private treinar = false
    private redeNeural = new NeuralNetwork()

    constructor() {
        if(this.treinar) {
            this.redeNeural = treinamento.carregar()
        } else {
            this.redeNeural.fromJSON(treino as any)
        }
    }

    escolherJogada(input: number[]) {
        const output = Array.from(
            this.redeNeural.run(input) as Float32Array
        )
        const range = 0.1
        const melhores: number[] = []
        let valor = 0
        
        const disponiveis = this.obterDisponiveis(input)
        disponiveis.forEach(x => {
            if(output[x] > (valor + range)){
                valor = output[x]
                melhores.length = 0
                melhores.push(x)
            }
            if(output[x] > (valor - range)){
                melhores.push(x)
            }
        })
        return melhores[Math.floor(Math.random() * melhores.length)]
    }

    private obterDisponiveis(input: number[]): number[] {
        return [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(campo => input[campo] === 0)
    }

}