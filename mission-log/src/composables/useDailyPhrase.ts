import { phraseProviders } from '@/helpers/phrase'
import { getStoredData, setStoredData } from '@/utils/activeProjectStorage'
import { currentDate } from '@/utils/date'

import type { Phrase, PhraseProvider } from '@/interfaces/phrase'

const DAILY_PHRASE_DATE_KEY = 'dailyPhraseShownOn'

const shownToday = () => getStoredData(DAILY_PHRASE_DATE_KEY) === currentDate()

const fetchProviderPhrase = async (provider: PhraseProvider): Promise<Phrase | null> => {
  try {
    const response = await fetch(provider.url)
    if (!response.ok) return null

    const body: unknown = await response.json()
    return provider.map(body)
  } catch {
    return null
  }
}

const pickProviderOrder = (): PhraseProvider[] => {
  const providers = [...phraseProviders]
  if (Math.random() < 0.5) providers.reverse()
  return providers
}

export function useDailyPhrase() {
  const getDailyPhrase = async (): Promise<Phrase | null> => {
    if (shownToday()) return null

    for (const provider of pickProviderOrder()) {
      const phrase = await fetchProviderPhrase(provider)
      if (phrase) return phrase
    }

    return null
  }

  const markDailyPhraseShown = () => {
    setStoredData(DAILY_PHRASE_DATE_KEY, currentDate())
  }

  return {
    getDailyPhrase,
    markDailyPhraseShown,
  }
}
