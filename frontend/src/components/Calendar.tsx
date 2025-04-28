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
  onEditConcert: (id: string, updatedConcert: Omit<Concert, 'id'>) => void
}

export default function ConcertCalendar({ concerts, onAddConcert, onDeleteConcert, onEditConcert }: ConcertCalendarProps) {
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
    }
  }

  const handleEditConcert = (concert: Concert) => {
    const { id, ...updatedConcert } = concert
    onEditConcert(id, updatedConcert)
  }

  const filteredConcerts = selectedDate
    ? concerts.filter(concert => {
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
              <div className="space-y-4">
              <ConcertList
                concerts={filteredConcerts}
                onConcertClick={setSelectedConcert}
                onDeleteConcert={handleDeleteConcert}
                onEditConcert={handleEditConcert}
              />
              <button
                onClick={() => setShowForm(true)}
                className="px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-r from-[#de639a] to-[#f7717d] text-white font-medium"
              >
                Agregar Concierto
              </button>
              </div>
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