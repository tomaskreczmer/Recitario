import { useState } from 'react'
import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'
import type { Concert } from '../types'

interface CalendarProps {
  concerts: Concert[]
  onAddConcert: (concert: Omit<Concert, 'id'>) => void
}

export default function ConcertCalendar({ concerts, onAddConcert }: CalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [newConcert, setNewConcert] = useState({
    artist: '',
    date: '',
    venue: '',
    description: '',
    imageUrl: ''
  })

  // Convert Spanish date format to JavaScript Date
  const parseSpanishDate = (dateStr: string): Date | null => {
    const months = {
      'enero': 0, 'febrero': 1, 'marzo': 2, 'abril': 3, 'mayo': 4, 'junio': 5,
      'julio': 6, 'agosto': 7, 'septiembre': 8, 'octubre': 9, 'noviembre': 10, 'diciembre': 11
    }

    try {
      const parts = dateStr.toLowerCase().split(' ')
      if (parts.length === 4) { // formato: "15 de junio 2024"
        const day = parseInt(parts[0])
        const month = months[parts[2] as keyof typeof months]
        const year = parseInt(parts[3])
        
        if (!isNaN(day) && month !== undefined && !isNaN(year)) {
          return new Date(year, month, day)
        }
      }
      return null
    } catch (error) {
      console.error('Error parsing Spanish date:', dateStr, error)
      return null
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onAddConcert(newConcert)
    setNewConcert({
      artist: '',
      date: '',
      venue: '',
      description: '',
      imageUrl: ''
    })
    setShowAddForm(false)
  }

  // Convert concert dates to Date objects and create a map of dates to concerts
  const concertDates = concerts.reduce((acc, concert) => {
    const date = parseSpanishDate(concert.date)
    if (date) {
      const dateKey = date.toISOString().split('T')[0]
      if (!acc[dateKey]) {
        acc[dateKey] = []
      }
      acc[dateKey].push(concert)
    }
    return acc
  }, {} as Record<string, Concert[]>)

  // Function to check if a date has concerts
  const hasConcerts = (date: Date) => {
    const dateKey = date.toISOString().split('T')[0]
    return concertDates[dateKey]?.length > 0
  }

  // Function to get concerts for a specific date
  const getConcertsForDate = (date: Date) => {
    const dateKey = date.toISOString().split('T')[0]
    return concertDates[dateKey] || []
  }

  return (
    <div className="mt-8">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-center">Calendario de Conciertos</h2>
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition-colors"
          >
            {showAddForm ? 'Cancelar' : 'Agregar Concierto'}
          </button>
        </div>

        {showAddForm && (
          <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Artista
                </label>
                <input
                  type="text"
                  value={newConcert.artist}
                  onChange={(e) => setNewConcert({ ...newConcert, artist: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fecha (ej: 15 de junio 2024)
                </label>
                <input
                  type="text"
                  value={newConcert.date}
                  onChange={(e) => setNewConcert({ ...newConcert, date: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Lugar
                </label>
                <input
                  type="text"
                  value={newConcert.venue}
                  onChange={(e) => setNewConcert({ ...newConcert, venue: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL de la imagen
                </label>
                <input
                  type="text"
                  value={newConcert.imageUrl}
                  onChange={(e) => setNewConcert({ ...newConcert, imageUrl: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  value={newConcert.description}
                  onChange={(e) => setNewConcert({ ...newConcert, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  rows={3}
                  required
                />
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors"
              >
                Agregar Concierto
              </button>
            </div>
          </form>
        )}

        <div className="flex flex-col md:flex-row gap-8">
          <div className="mx-auto">
            <div className="react-calendar bg-white rounded-lg shadow-md p-4">
              <Calendar
                onChange={(value) => {
                  if (value instanceof Date) {
                    setSelectedDate(value)
                  }
                }}
                value={selectedDate}
                tileClassName={({ date }) => 
                  hasConcerts(date) ? 'bg-blue-100 hover:bg-blue-200' : ''
                }
                tileContent={({ date }) => 
                  hasConcerts(date) ? (
                    <div className="absolute top-0 right-0 w-2 h-2 bg-blue-500 rounded-full m-1" />
                  ) : null
                }
              />
            </div>
          </div>
          {selectedDate && (
            <div className="md:w-1/2">
              <h3 className="text-xl font-semibold mb-4">
                Conciertos para {selectedDate.toLocaleDateString('es-AR', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </h3>
              <div className="space-y-4">
                {getConcertsForDate(selectedDate).map((concert) => (
                  <div key={concert.id} className="bg-gray-50 p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                    <h4 className="font-bold text-lg text-gray-800">{concert.artist}</h4>
                    <p className="text-gray-600">{concert.venue}</p>
                    <p className="text-sm text-gray-500 mt-2">{concert.description}</p>
                    <div className="mt-2">
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                        {concert.date}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
} 