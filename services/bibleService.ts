import { SearchResult, BibleReference } from '../types'
import { logger } from '../utils/logger'

const API_KEY = process.env.API_KEY

export const bibleService = {
  async search(query: string): Promise<SearchResult[]> {
    logger.info('Searching Bible with query:', query)
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bible/search?q=${encodeURIComponent(query)}`, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`
      }
    })
    if (!response.ok) {
      logger.error('Failed to fetch search results:', response.statusText)
      throw new Error('Failed to fetch search results')
    }
    return response.json()
  },

  async getVerse(reference: BibleReference): Promise<string> {
    logger.info('Fetching verse:', reference)
    const { book, chapter, verse } = reference
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/bible/verse/${book}/${chapter}/${verse}`, {
      headers: {
        'Authorization': `Bearer ${API_KEY}`
      }
    })
    if (!response.ok) {
      logger.error('Failed to fetch verse:', response.statusText)
      throw new Error('Failed to fetch verse')
    }
    return response.text()
  }
}

