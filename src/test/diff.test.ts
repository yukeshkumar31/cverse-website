import { describe, expect, it } from 'vitest'
import { diffLines } from '../lib/diff'

describe('diffLines', () => {
  it('marks added and removed lines', () => {
    const diff = diffLines('a\nb\nc', 'a\nx\nc')
    expect(diff).toEqual([
      { type: 'same', text: 'a' },
      { type: 'removed', text: 'b' },
      { type: 'added', text: 'x' },
      { type: 'same', text: 'c' },
    ])
  })
})
