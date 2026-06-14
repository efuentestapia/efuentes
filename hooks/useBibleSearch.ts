import { useState, useCallback } from 'react'
import { SearchResult } from '../types'
import { bibleService } from '../services/bibleService'
import { setCache, getCache } from '../utils/cache'
import { logger } from '../utils/logger'

export function useBibleSearch() {
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const search = useCallback(async (query: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const cachedResults = getCache(query)
      if (cachedResults) {
        logger.info('Using cached results for query:', query)
        setResults(cachedResults)
      } else {
        logger.info('Fetching new results for query:', query)
        const searchResults = await bibleService.search(query)
        setResults(searchResults)
        setCache(query, searchResults, 300000) // Cache for 5 minutes
      }
    } catch (err) {
      logger.error('Error during Bible search:', err)
      setError('An error occurred while searching. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }, [])

  return { results, isLoading, error, search }
}

