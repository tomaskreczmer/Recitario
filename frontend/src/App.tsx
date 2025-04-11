import { useEffect, useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import List from './components/List'
import type { Concert } from './types'
import { concerts as initialConcerts } from './data/concerts'

function App() {
  const [concerts, setConcerts] = useState<Concert[]>(initialConcerts)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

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
