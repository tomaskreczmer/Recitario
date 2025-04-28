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
        <label className="block text-sm font-medium text-[#7f2982] mb-1">
          Artista
        </label>
        <input
          type="text"
          value={newConcert.artist}
          onChange={(e) => setNewConcert({ ...newConcert, artist: e.target.value })}
          className="w-full px-3 py-2 border border-[#7f2982] rounded-md bg-white text-[#7f2982]"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#7f2982] mb-1">
          Fecha
        </label>
        <input
          type="date"
          value={newConcert.date}
          onChange={(e) => setNewConcert({ ...newConcert, date: e.target.value })}
          className="w-full px-3 py-2 border border-[#7f2982] rounded-md bg-white text-[#7f2982]"
          readOnly={!isEditing}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#7f2982] mb-1">
          URL de la imagen
        </label>
        <input
          type="text"
          value={newConcert.imageUrl}
          onChange={(e) => setNewConcert({ ...newConcert, imageUrl: e.target.value })}
          className="w-full px-3 py-2 border border-[#7f2982] rounded-md bg-white text-[#7f2982]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-[#7f2982] mb-1">
          Descripción
        </label>
        <textarea
          value={newConcert.description}
          onChange={(e) => setNewConcert({ ...newConcert, description: e.target.value })}
          className="w-full px-3 py-2 border border-[#7f2982] rounded-md bg-white text-[#7f2982]"
          rows={3}
        />
      </div>

      <div className="flex justify-end space-x-4">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-r from-[#f7717d] to-[#de639a] text-white font-medium"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-r from-[#f7b2b7] to-[#f7717d] text-[#7f2982] font-medium"
          disabled={!newConcert.artist}
        >
          {initialValues ? 'Guardar Cambios' : 'Agregar'}
        </button>
      </div>
    </form>
  )
} 