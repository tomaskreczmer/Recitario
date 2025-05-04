import { useState, useEffect } from 'react'
import ConcertCalendar from './Calendar'
import ConcertModal from './ConcertModal'
import ConcertCard from './ConcertCard'
import Toast from './Toast'
import NavMenu from './NavMenu'
import type { Concert } from '../types/concert'
import { getAllConcerts, addConcert, editConcert } from '../services/concertService'

interface ListProps {
  concerts: Concert[]
}

export default function List({ concerts: initialConcerts }: ListProps) {
  const NUMBER_CARDS = 6 
  const [showCalendar, setShowCalendar] = useState(false)
  const [showAllConcerts, setShowAllConcerts] = useState(false)
  const [concertsList, setConcertsList] = useState<Concert[]>(initialConcerts)
  const [selectedConcert, setSelectedConcert] = useState<Concert | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [toast, setToast] = useState<{ message: string; type: 'delete' | 'edit' } | null>(null)
  const [currentSection, setCurrentSection] = useState<'upcoming' | 'all' | 'calendar' | 'about'>('upcoming')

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
      setToast({ message: 'Concierto agregado exitosamente', type: 'edit' })
    } catch (error) {
      console.error('Error adding concert:', error)
    }
  }

  const handleEditConcert = async (id: string, updatedConcert: Omit<Concert, 'id'>) => {
    try {
      const editedConcert = await editConcert(id, updatedConcert)
      setConcertsList(concertsList.map(concert =>
        concert.id === id ? editedConcert : concert
      ))
      setToast({ message: `Concierto "${editedConcert.artist}" modificado exitosamente`, type: 'edit' })
    } catch (error) {
      console.error('Error editing concert:', error)
    }
  }

  const handleDeleteConcert = (id: string) => {
    setConcertsList(concertsList.filter(concert => concert.id !== id))
    setToast({ message: 'Concierto eliminado exitosamente', type: 'delete' })
  }

  const handleConcertClick = (concert: Concert) => {
    setSelectedConcert(concert)
    setIsModalOpen(true)
  }

  const getUpcomingConcerts = (concerts: Concert[]) => {
    return concerts
      .filter(concert => new Date(concert.date) >= new Date())
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, showAllConcerts ? undefined : NUMBER_CARDS)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
          show={!!toast}
        />
      )}

      <NavMenu
        onShowAll={() => {
          setShowAllConcerts(true)
          setShowCalendar(false)
          setCurrentSection('all')
        }}
        onShowCalendar={() => {
          setShowCalendar(true)
          setShowAllConcerts(false)
          setCurrentSection('calendar')
        }}
        onShowUpcoming={() => {
          setShowAllConcerts(false)
          setShowCalendar(false)
          setCurrentSection('upcoming')
        }}
        onShowAbout={() => {
          setShowAllConcerts(false)
          setShowCalendar(false)
          setCurrentSection('about')
        }}
        currentSection={currentSection}
      />

      {currentSection === 'about' ? (
        <div className="text-center text-gray-700">
          <h2 className="text-2xl font-bold mb-4">Acerca de</h2>
          <p className="text-lg">
            Bienvenido a RECITARIO, tu calendario de conciertos favorito. Aquí puedes encontrar información sobre los próximos eventos musicales y agregar nuevos.
          </p>
        </div>
      ) : currentSection === 'calendar' ? (
        <div className="mb-8">
          <ConcertCalendar
            concerts={concertsList}
            onAddConcert={handleAddConcert}
            onDeleteConcert={handleDeleteConcert}
            setConcerts={setConcertsList}
            onEditConcert={handleEditConcert}
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {getUpcomingConcerts(concertsList).map(concert => (
            <ConcertCard
              key={concert.id}
              concert={concert}
              onClick={() => handleConcertClick(concert)}
            />
          ))}
        </div>
      )}

      <ConcertModal
        concert={selectedConcert}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}
