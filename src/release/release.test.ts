import { describe, expect, it } from 'vitest'
import { noteItems } from './release'

describe('release notes', () => {
  it('one item per line, without bullets; full-width signs become plain (the fonts have no ＋)', () => {
    expect(noteItems('• Кнопка «＋ Пополнить»\n\n- Быстрее！')).toEqual(['Кнопка «+ Пополнить»', 'Быстрее!'])
  })

  it('the menu sign «⋮» becomes «…» (not in the fonts)', () => {
    expect(noteItems('• Порядок и поиск — в «⋮».')).toEqual(['Порядок и поиск — в «…».'])
  })
})
