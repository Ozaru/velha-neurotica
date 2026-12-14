import { NeuralNetwork } from "brain.js"
// import fs from "fs"

const campos = [0, 1, 2, 3, 4, 5, 6, 7, 8]

const sequencias = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
]

type Tabuleiro = number[]

type Treinamento = {
    input: number[]
    output: number[]
}

// const arquivo = "./treino.json"

const redeNeural = new NeuralNetwork({
    inputSize: 9,
    outputSize: 9,
    hiddenLayers: [32, 32],
    activation: "sigmoid"
})

const cache = new Map<string, number>()

export function carregar(forcarTreinamento = false) {
    // if (!forcarTreinamento && fs.existsSync(arquivo)) {
    //     const json = JSON.parse(
    //         fs.readFileSync(arquivo, "utf8")
    //     )

    //     return redeNeural.fromJSON(json)
    // }
    cache.clear()
    const treinamentos = gerarTreinamentos()
    console.log("Total de treinamentos:", treinamentos.length)
    redeNeural.train(treinamentos, {
        iterations: 20000,
        errorThresh: 0.001,
        log: true,
        logPeriod: 1000
    })
    // fs.writeFileSync(
    //     arquivo,
    //     JSON.stringify(redeNeural.toJSON(), null, 2),
    //     "utf8"
    // )
    return redeNeural
}

function gerarTreinamentos(): Treinamento[] {
    const treinamentos = new Map<string, Treinamento>()
    const visitados = new Set<string>()
    function percorrer(tabuleiro: Tabuleiro, jogador: number) {
        const chaveEstado = `${jogador}:${tabuleiro.join(",")}`
        if (visitados.has(chaveEstado)) {
            return
        }
        visitados.add(chaveEstado)
        if (verificarVitoria(tabuleiro) !== 0) {
            return
        }
        const disponiveis = obterDisponiveis(tabuleiro)
        if (disponiveis.length === 0) {
            return
        }
        const input = tabuleiro.map(valor => valor * jogador)
        const melhores = obterMelhoresJogadas(input)
        const output = new Array<number>(9).fill(0)
        for (const campo of melhores) {
            output[campo] = 1 / melhores.length
        }
        const chave = input.join(",")
        if (!treinamentos.has(chave)) {
            treinamentos.set(chave, { input, output })
        }
        for (const campo of disponiveis) {
            const proximo = [...tabuleiro]
            proximo[campo] = jogador
            percorrer(proximo, -jogador)
        }
    }
    percorrer(new Array<number>(9).fill(0), 1)
    return [...treinamentos.values()]
}

function minimax(tabuleiro: Tabuleiro, jogador: number): number {
    const chave = `${jogador}:${tabuleiro.join(",")}`
    const resultadoCache = cache.get(chave)
    if (resultadoCache !== undefined) {
        return resultadoCache
    }
    const vencedor = verificarVitoria(tabuleiro)
    if (vencedor !== 0) {
        return vencedor === jogador ? 1 : -1
    }
    const disponiveis = obterDisponiveis(tabuleiro)
    if (disponiveis.length === 0) {
        return 0
    }
    let melhorResultado = -Infinity
    for (const campo of disponiveis) {
        const proximo = [...tabuleiro]
        proximo[campo] = jogador
        const resultado = -minimax(proximo, -jogador)
        melhorResultado = Math.max(
            melhorResultado,
            resultado
        )
        if (melhorResultado === 1) {
            break
        }
    }
    cache.set(chave, melhorResultado)
    return melhorResultado
}

function obterMelhoresJogadas(tabuleiro: Tabuleiro): number[] {
    const disponiveis = obterDisponiveis(tabuleiro)
    let melhorResultado = -Infinity
    const melhores: number[] = []
    for (const campo of disponiveis) {
        const proximo = [...tabuleiro]
        proximo[campo] = 1
        const resultado = -minimax(proximo, -1)
        if (resultado > melhorResultado) {
            melhorResultado = resultado
            melhores.length = 0
            melhores.push(campo)
        } else if (resultado === melhorResultado) {
            melhores.push(campo)
        }
    }
    return melhores
}

function verificarVitoria(tabuleiro: Tabuleiro): number {
    for (const sequencia of sequencias) {
        const [a, b, c] = sequencia
        if (
            tabuleiro[a] !== 0 &&
            tabuleiro[a] === tabuleiro[b] &&
            tabuleiro[b] === tabuleiro[c]
        ) {
            return tabuleiro[a]
        }
    }
    return 0
}

function obterDisponiveis(tabuleiro: Tabuleiro): number[] {
    return campos.filter(campo => tabuleiro[campo] === 0)
}

export function escolherJogada(tabuleiro: Tabuleiro): number {
    validarTabuleiro(tabuleiro)
    const disponiveis = obterDisponiveis(tabuleiro)
    if (disponiveis.length === 0) {
        throw new Error("Não existem jogadas disponíveis.")
    }
    if (verificarVitoria(tabuleiro) !== 0) {
        throw new Error("A partida já terminou.")
    }
    const output = Array.from(
        redeNeural.run(tabuleiro) as Float32Array
    )
    const melhores = obterMelhoresJogadas(tabuleiro)
    return melhores.reduce((melhor, campo) =>
        output[campo] > output[melhor] ? campo : melhor
    )
}

function validarTabuleiro(tabuleiro: Tabuleiro) {
    if (tabuleiro.length !== 9) {
        throw new Error("O tabuleiro precisa ter 9 posições.")
    }
    if (!tabuleiro.every(valor => [-1, 0, 1].includes(valor))) {
        throw new Error("Os valores devem ser -1, 0 ou 1.")
    }
    const aliados = tabuleiro.filter(x => x === 1).length
    const inimigos = tabuleiro.filter(x => x === -1).length
    if (aliados !== inimigos && aliados !== inimigos + 1) {
        throw new Error("Tabuleiro inválido: quantidade de peças inconsistente.")
    }
}
