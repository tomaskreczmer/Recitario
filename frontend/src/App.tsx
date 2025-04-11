import { useEffect, useState } from 'react'

import List from './components/List'
import type { Concert } from './types'

function App() {
  const [concerts, setConcerts] = useState<Concert[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const getConcerts = async () => {
      try {
        const response = await fetch('/api/concerts')
        if (!response.ok) {
          throw new Error('Error al cargar los recitales')
        }
        const data = await response.json()
        setConcerts(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error desconocido')
      } finally {
        setLoading(false)
      }
    }
    getConcerts()
  }, [])

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-red-500 text-xl">{error}</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <List concerts={concerts} />
    </div>
  )
}

export default App
