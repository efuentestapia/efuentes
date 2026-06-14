'use client'

import { useState } from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Biblical Software - Concordance',
  description: 'Search for words and phrases across the Bible',
}

export default function Concordance() {
  const [searchTerm, setSearchTerm] = useState('')
  const [results, setResults] = useState<string[]>([])

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Aquí iría la lógica real de búsqueda en la concordancia
    setResults([`Resultados para "${searchTerm}"`, 'Génesis 1:1', 'Juan 3:16', 'Salmos 23:1'])
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Concordance</h1>
      <form onSubmit={handleSearch} className="mb-4">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Enter search term"
          className="border p-2 mr-2"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Search
        </button>
      </form>
      {results.length > 0 && (
        <ul>
          {results.map((result, index) => (
            <li key={index} className="mb-2">{result}</li>
          ))}
        </ul>
      )}
    </div>
  )
}

