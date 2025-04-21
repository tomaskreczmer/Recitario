import { useState, useEffect } from 'react'
import type { Concert } from '../types/concert'

interface AddConcertFormProps {
  initialDate: string
  onSubmit: (concert: Omit<Concert, 'id'>) => void
  onCancel: () => void
  isEditing?: boolean
  initialValues?: {
    artist: string
    description: string
    imageUrl: string
  }
}

export default function AddConcertForm({ initialDate, onSubmit, onCancel, isEditing = false, initialValues }: AddConcertFormProps) {
  const [newConcert, setNewConcert] = useState<Omit<Concert, 'id'>>({
    artist: initialValues?.artist || '',
    date: initialDate,
    description: initialValues?.description || '',
    imageUrl: initialValues?.imageUrl || ''
  })

  useEffect(() => {
    if (initialValues) {
      setNewConcert({
        artist: initialValues.artist,
        date: initialDate,
        description: initialValues.description,
        imageUrl: initialValues.imageUrl
      })
    }
  }, [initialValues, initialDate])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(newConcert)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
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
          Fecha
        </label>
        <input
          type="date"
          value={newConcert.date}
          onChange={(e) => setNewConcert({ ...newConcert, date: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
          readOnly={!isEditing}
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
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Descripción
        </label>
        <textarea
          value={newConcert.description}
          onChange={(e) => setNewConcert({ ...newConcert, description: e.target.value })}
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
          rows={3}
        />
      </div>

      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-white bg-blue-500 rounded-md hover:bg-blue-600"
          disabled={!newConcert.artist}
        >
          {initialValues ? 'Guardar Cambios' : 'Agregar'}
        </button>
      </div>
    </form>
  )
} 