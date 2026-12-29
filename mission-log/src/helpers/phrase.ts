import type { Phrase, PhraseProvider } from '@/interfaces/phrase'

const asRecord = (body: unknown): Record<string, unknown> | null => {
  if (!body || typeof body !== 'object') return null
  return body as Record<string, unknown>
}

const readText = (value: unknown): string => {
  return typeof value === 'string' ? value.trim() : ''
}

export const mapPositivePhrase = (body: unknown): Phrase | null => {
  const record = asRecord(body)
  if (!record) return null

  const text = readText(record.text)
  if (!text) return null

  return { text, author: null }
}

export const mapDummyQuote = (body: unknown): Phrase | null => {
  const record = asRecord(body)
  if (!record) return null

  const text = readText(record.quote)
  if (!text) return null

  const author = readText(record.author)

  return { text, author: author || null }
}

export const phraseProviders: PhraseProvider[] = [
  {
    url: 'https://www.positive-api.online/phrase/esp',
    map: mapPositivePhrase,
  },
  {
    url: 'https://dummyjson.com/quotes/random',
    map: mapDummyQuote,
  },
]
