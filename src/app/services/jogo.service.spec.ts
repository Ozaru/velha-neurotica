import { describe, it, expect, beforeEach } from 'vitest'
import { JogoService } from './jogo.service'

describe('JogoService', () => {
  let jogo: JogoService

  beforeEach(() => {
    jogo = new JogoService()
    jogo.reset()
  })

  it('should start with all positions neutral', () => {
    const board = jogo.getBoard()
    expect(board).toEqual([0, 0, 0, 0, 0, 0, 0, 0, 0])
  })

  it('should allow alternating play until win', () => {
    // play a winning sequence for ofensor (1) at positions 0, 1, 2
    expect(jogo.play(0)).toBe(true)
    expect(jogo.play(3)).toBe(true)
    expect(jogo.play(1)).toBe(true)
    expect(jogo.play(4)).toBe(true)
    expect(jogo.play(2)).toBe(true)
    const winner = jogo.getWinner()
    expect(winner).toBe(1)
    // subsequent play attempts should fail
    expect(jogo.play(5)).toBe(false)
  })

  it('should detect draw when board is full without winner', () => {
    const moves = [0, 1, 2, 4, 3, 5, 7, 6, 8] // this ends in a draw
    moves.forEach((pos, i) => {
      expect(jogo.play(pos)).toBe(true)
      if (i < moves.length - 1) {
        expect(jogo.getWinner()).toBeNull()
      }
    })
    expect(jogo.getWinner()).toBe(0)
  })
})
