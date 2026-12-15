import { Injectable } from "@angular/core";
import { NeuralNetwork } from "brain.js";
import * as treino from './treino.json'
import * as treinamento from "./treino";

@Injectable({ providedIn: 'root' })
export class NpcService {

    private treinar = false
    private redeNeural = new NeuralNetwork()

    constructor() {
        if (this.treinar) {
            this.redeNeural = treinamento.carregar()
        } else {
            this.redeNeural.fromJSON(treino as any)
        }
    }

    escolherJogada(input: number[]) {
        return treinamento.escolherJogada(input, this.redeNeural)
    }

}