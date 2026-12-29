export interface Phrase {
  text: string
  author: string | null
}

export interface PhraseProvider {
  url: string
  map: (body: unknown) => Phrase | null
}
