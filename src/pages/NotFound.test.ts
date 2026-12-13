import { describe, expect, it } from 'vitest'
import { NOT_FOUND_SCRIPT } from './NotFound'

/** Runs the 404 script on an address and browser languages; returns <html lang> and the title it set. */
function run(pathname: string, languages: string[]) {
  const document = { documentElement: { lang: 'ru' }, title: '' }
  new Function('location', 'navigator', 'document', NOT_FOUND_SCRIPT)({ pathname }, { languages }, document)
  return [document.documentElement.lang, document.title]
}

describe('404 language', () => {
  it('takes the language of the address first', () => {
    expect(run('/en/old/', ['ru-RU'])).toEqual(['en', 'Page not found — Monisto'])
    expect(run('/privacy/ru/x', ['en-US'])[0]).toBe('ru')
  })
  it('then the browser language, then Russian', () => {
    expect(run('/old-link', ['de-DE', 'en-GB'])[0]).toBe('en')
    expect(run('/es/old', ['es-ES'])).toEqual(['ru', 'Страница не найдена — Monisto'])
  })
})
