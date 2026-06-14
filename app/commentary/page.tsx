'use client'

import { useState } from 'react'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Biblical Software - Commentary',
  description: 'Access biblical commentaries and interpretations',
}

export default function Commentary() {
  const [reference, setReference] = useState('')
  const [commentary, setCommentary] = useState<string | null>(null)

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Aquí iría la lógica real de búsqueda de comentarios
    setCommentary(`Comentario para ${reference}: Este pasaje es importante porque...`)
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Commentary</h1>
      <form onSubmit={handleSearch} className="mb-4">
        <input
          type="text"
          value={reference}
          onChange={(e) => setReference(e.target.value)}
          placeholder="Enter Bible reference (e.g., John 3:16)"
          className="border p-2 mr-2"
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Get Commentary
        </button>
      </form>
      {commentary && (
        <div className="mt-4 p-4 bg-gray-100 rounded">
          <h2 className="text-xl font-bold mb-2">Commentary:</h2>
          <p>{commentary}</p>
        </div>
      )}
    </div>
  )
}

