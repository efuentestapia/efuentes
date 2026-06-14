'use client'

import { useState } from 'react'
import { useBibleSearch } from '@/hooks/useBibleSearch'

export default function Bible() {
  const { results, isLoading, error, search } = useBibleSearch()
  const [selectedVerse, setSelectedVerse] = useState<string | null>(null)

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const query = (e.currentTarget.elements.namedItem('query') as HTMLInputElement).value
    search(query)
  }

  const handleVerseClick = async (reference: { book: string; chapter: number; verse: number }) => {
    if (typeof window !== 'undefined' && 'electronAPI' in window) {
      const verse = await (window as any).electronAPI.getBibleVerse(reference)
      setSelectedVerse(verse)
    }
  }

  return (
    <div className="container mx-auto px-4">
      <h1 className="text-3xl font-bold mb-4">Bible Search</h1>
      <form onSubmit={handleSearch} className="mb-4">
        <input
          type="text"
          name="query"
          placeholder="Enter search query"
          className="border p-2 mr-2"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Search
        </button>
      </form>
      {isLoading && <p>Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}
      {results.length > 0 && (
        <ul>
          {results.map((result, index) => (
            <li key={index} className="mb-2">
              <button
                onClick={() => handleVerseClick(result.reference)}
                className="text-blue-500 hover:underline"
              >
                {`${result.reference.book} ${result.reference.chapter}:${result.reference.verse}`}
              </button>
              <p>{result.text}</p>
            </li>
          ))}
        </ul>
      )}
      {selectedVerse && (
        <div className="mt-4 p-4 bg-gray-100 rounded">
          <h2 className="text-xl font-bold mb-2">Selected Verse:</h2>
          <p>{selectedVerse}</p>
        </div>
      )}
    </div>
  )
}

