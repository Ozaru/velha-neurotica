import { describe, it, expect } from 'vitest'
import { NpcService } from './npc.service'

describe('NpcService', () => {
  const npc = new NpcService()

  it('should return a move index from escolherJogada', () => {
    const board = [0, 0, 0, 0, 0, 0, 0, 0, 0]
    const move = npc.escolherJogada(board)
    expect(move).toBeTypeOf('number')
    expect(move).toBeGreaterThanOrEqual(0)
    expect(move).toBeLessThan(9)
  })
})
