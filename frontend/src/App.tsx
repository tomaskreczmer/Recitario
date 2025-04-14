import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import List from './components/List'
import type { Concert } from './types'

function App() {
  const [concerts, setConcerts] = useState<Concert[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchConcerts = async () => {
      try {
        const response = await fetch('/concerts')
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`)
        }
        const contentType = response.headers.get('content-type')
        if (!contentType || !contentType.includes('application/json')) {
          throw new Error('La respuesta no es JSON')
        }
        const data = await response.json()
        setConcerts(data)
      } catch (err) {
        console.error('Error fetching concerts:', err)
        setError(err instanceof Error ? err.message : 'Error desconocido')
      } finally {
        setLoading(false)
      }
    }

    fetchConcerts()
  }, [])

  const handleAddConcert = (newConcert: Omit<Concert, 'id'>) => {
    const concertWithId: Concert = {
      ...newConcert,
      id: (concerts.length + 1).toString()
    }
    setConcerts([...concerts, concertWithId])
  }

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
    <Router>
      <div className="min-h-screen bg-gray-100">
        <Routes>
          <Route 
            path="/" 
            element={<List concerts={concerts} />} 
          />
        </Routes>
      </div>
    </Router>
  )
}

export default App
