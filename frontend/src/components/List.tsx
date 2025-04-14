import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import ConcertCalendar from './Calendar'
import type { Concert } from '../types'
import { getAllConcerts, addConcert } from '../services/concertService'

interface ListProps {
  concerts: Concert[]
}

export default function List({ concerts: initialConcerts }: ListProps) {
  const navigate = useNavigate()
  const [showCalendar, setShowCalendar] = useState(false)
  const [concertsList, setConcertsList] = useState<Concert[]>(initialConcerts)

  useEffect(() => {
    const fetchConcerts = async () => {
      try {
        const concerts = await getAllConcerts()
        setConcertsList(concerts)
      } catch (error) {
        console.error('Error fetching concerts:', error)
      }
    }
    fetchConcerts()
  }, [])

  const handleAddConcert = async (newConcert: Omit<Concert, 'id'>) => {
    try {
      const addedConcert = await addConcert(newConcert)
      setConcertsList([...concertsList, addedConcert])
    } catch (error) {
      console.error('Error adding concert:', error)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Conciertos</h1>
        <div className="space-x-4">
          <button
            onClick={() => setShowCalendar(!showCalendar)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            {showCalendar ? 'Ocultar Calendario' : 'Mostrar Calendario'}
          </button>
        </div>
      </div>

      {showCalendar && (
        <div className="mb-8">
          <ConcertCalendar concerts={concertsList} onAddConcert={handleAddConcert} />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {concertsList.map((concert) => (
          <div
            key={concert.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => navigate(`/concert/${concert.id}`)}
          >
            <img
              src={concert.imageUrl}
              alt={concert.artist}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{concert.artist}</h2>
              <p className="text-gray-600 mb-2">{concert.venue}</p>
              <p className="text-sm text-gray-500">{concert.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function formatDate(dateString: string): string {
  // Convert the date string to a Date object
  const date = new Date(dateString)
  
  // Format the date in the required format: MM/DD/YYYY HH:mm
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const year = date.getFullYear()
  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')
  
  return `${month}/${day}/${year} ${hours}:${minutes}`
}
