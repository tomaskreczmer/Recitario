import { useState } from 'react'
import Calendar from 'react-calendar'
import type { Concert } from '../types/concert'
import AddConcertForm from './AddConcertForm'
import ConcertList from './ConcertList'
import ConcertModal from './ConcertModal'
import { formatDate, parseDate, isSameDate } from '../utils/dateUtils'
import { deleteConcert } from '../services/concertService'
import 'react-calendar/dist/Calendar.css'

interface ConcertCalendarProps {
  concerts: Concert[]
  onAddConcert: (newConcert: Omit<Concert, 'id'>) => void
  onDeleteConcert: (id: string) => void
  setConcerts: React.Dispatch<React.SetStateAction<Concert[]>>
}

export default function ConcertCalendar({ concerts, onAddConcert, onDeleteConcert, setConcerts }: ConcertCalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedConcert, setSelectedConcert] = useState<Concert | null>(null)
  const [showForm, setShowForm] = useState(false)

  const handleDateSelect = (value: any) => {
    if (value instanceof Date) {
      setSelectedDate(value)
      setShowForm(false)
    }
  }

  const handleAddConcert = (newConcert: Omit<Concert, 'id'>) => {
    onAddConcert(newConcert)
    setShowForm(false)
    setSelectedDate(null)
  }

  const handleCancel = () => {
    setShowForm(false)
    setSelectedDate(null)
  }

  const handleDeleteConcert = async (id: string) => {
    try {
      await deleteConcert(id)
      onDeleteConcert(id)
    } catch (error) {
      console.error('Error deleting concert:', error)
      throw error // Propagar el error para que el toast no se muestre
    }
  }

  const filteredConcerts = selectedDate
    ? concerts.filter((concert) => {
        const concertDate = parseDate(concert.date)
        return isSameDate(concertDate, selectedDate)
      })
    : []

  const tileClassName = ({ date }: { date: Date }) => {
    const hasConcerts = concerts.some(concert => {
      const concertDate = parseDate(concert.date)
      return isSameDate(concertDate, date)
    })

    return hasConcerts ? 'bg-blue-100 rounded-full' : ''
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-xl font-bold mb-4">Calendario</h2>
          <Calendar
            onChange={handleDateSelect}
            value={selectedDate}
            tileClassName={tileClassName}
            locale="es-ES"
            className="border-0"
          />
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          {selectedDate && !showForm && (
            <div className="mb-4">
              <h3 className="text-lg font-semibold mb-2">
                Conciertos para {formatDate(selectedDate)}
              </h3>
              <ConcertList 
                concerts={filteredConcerts} 
                onConcertClick={setSelectedConcert}
                onDeleteConcert={handleDeleteConcert}
                onEditConcert={(updatedConcert) => {
                  const updatedConcerts = concerts.map(concert => 
                    concert.id === updatedConcert.id ? updatedConcert : concert
                  )
                  setConcerts(updatedConcerts)
                }}
              />
              <button
                onClick={() => setShowForm(true)}
                className="mt-4 w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors"
              >
                Agregar Concierto
              </button>
            </div>
          )}

          {showForm && selectedDate && (
            <AddConcertForm
              initialDate={formatDate(selectedDate)}
              onSubmit={handleAddConcert}
              onCancel={handleCancel}
            />
          )}
        </div>
      </div>

      {selectedConcert && (
        <ConcertModal
          concert={selectedConcert}
          onClose={() => setSelectedConcert(null)}
          isOpen={!!selectedConcert}
        />
      )}
    </div>
  )
} 