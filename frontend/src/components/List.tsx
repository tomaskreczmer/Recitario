import { useState, useEffect } from 'react'
import ConcertCalendar from './Calendar'
import ConcertModal from './ConcertModal'
import ConcertCard from './ConcertCard'
import type { Concert } from '../types/concert'
import { getAllConcerts, addConcert } from '../services/concertService'

interface ListProps {
  concerts: Concert[]
}

export default function List({ concerts: initialConcerts }: ListProps) {
  const [showCalendar, setShowCalendar] = useState(false)
  const [concertsList, setConcertsList] = useState<Concert[]>(initialConcerts)
  const [selectedConcert, setSelectedConcert] = useState<Concert | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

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

  const handleDeleteConcert = (id: string) => {
    setConcertsList(concertsList.filter(concert => concert.id !== id))
  }

  const handleConcertClick = (concert: Concert) => {
    setSelectedConcert(concert)
    setIsModalOpen(true)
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
          <ConcertCalendar 
            concerts={concertsList} 
            onAddConcert={handleAddConcert}
            onDeleteConcert={handleDeleteConcert}
            setConcerts={setConcertsList}
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {concertsList.map((concert) => (
          <ConcertCard
            key={concert.id}
            concert={concert}
            onClick={() => handleConcertClick(concert)}
          />
        ))}
      </div>

      <ConcertModal
        concert={selectedConcert}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}
