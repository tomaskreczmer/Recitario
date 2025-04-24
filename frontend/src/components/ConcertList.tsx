import { useState } from 'react'
import type { Concert } from '../types/concert'
import Modal from './Modal'
import AddConcertForm from './AddConcertForm'
import { editConcert } from '../services/concertService'
import Toast from './Toast'

interface ConcertListProps {
  concerts: Concert[]
  onConcertClick: (concert: Concert) => void
  onDeleteConcert: (id: string) => void
  onEditConcert: (concert: Concert) => void
}

export default function ConcertList({ concerts, onConcertClick, onDeleteConcert, onEditConcert }: ConcertListProps) {
  const [concertToDelete, setConcertToDelete] = useState<Concert | null>(null)
  const [concertToEdit, setConcertToEdit] = useState<Concert | null>(null)
  const [toast, setToast] = useState<{ message: string; type: 'delete' | 'edit' } | null>(null)

  const handleDeleteClick = (e: React.MouseEvent, concert: Concert) => {
    e.stopPropagation()
    setConcertToDelete(concert)
  }

  const handleEditClick = (e: React.MouseEvent, concert: Concert) => {
    e.stopPropagation()
    setConcertToEdit(concert)
  }

  const handleConfirmDelete = async () => {
    if (!concertToDelete) return

    try {
      await onDeleteConcert(concertToDelete.id)
      setToast({ message: `Concierto "${concertToDelete.artist}" eliminado exitosamente`, type: 'delete' })
      setConcertToDelete(null)
    } catch (error) {
      console.error('Error deleting concert:', error)
    }
  }

  const handleEditSubmit = async (editedConcert: Omit<Concert, 'id'>) => {
    if (!concertToEdit) return

    try {
      const updatedConcert = await editConcert(concertToEdit.id, editedConcert)
      onEditConcert(updatedConcert)
      setToast({ message: `Concierto "${concertToEdit.artist}" modificado exitosamente`, type: 'edit' })
      setConcertToEdit(null)
    } catch (error) {
      console.error('Error editing concert:', error)
    }
  }

  if (concerts.length === 0) {
    return (
      <div className="text-center text-gray-500 py-4">
        No hay conciertos programados para esta fecha
      </div>
    )
  }

  return (
    <div className="relative">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
          show={!!toast}
        />
      )}

      <div className="space-y-4">
        {concerts.map((concert) => (
          <div
            key={concert.id}
            className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center justify-between">
              <div 
                className="flex items-center space-x-4 flex-grow cursor-pointer"
                onClick={() => onConcertClick(concert)}
              >
                {concert.imageUrl && (
                  <img
                    src={concert.imageUrl}
                    alt={concert.artist}
                    className="w-16 h-16 object-cover rounded"
                  />
                )}
                <div>
                  <h3 className="font-medium text-lg">{concert.artist}</h3>
                  {concert.description && (
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {concert.description}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex space-x-2">
                <button
                  onClick={(e) => handleEditClick(e, concert)}
                  className="text-blue-500 hover:text-blue-700 transition-colors"
                  title="Editar concierto"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                    />
                  </svg>
                </button>
                <button
                  onClick={(e) => handleDeleteClick(e, concert)}
                  className="text-red-500 hover:text-red-700 transition-colors"
                  title="Eliminar concierto"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {concertToDelete && (
        <Modal
          isOpen={!!concertToDelete}
          onClose={() => setConcertToDelete(null)}
          title="Confirmar eliminación"
        >
          <div className="p-4">
            <p className="mb-4">
              ¿Estás seguro que deseas eliminar el concierto de {concertToDelete.artist}?
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setConcertToDelete(null)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
              >
                Cancelar
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 text-white bg-red-500 rounded-md hover:bg-red-600"
              >
                Eliminar
              </button>
            </div>
          </div>
        </Modal>
      )}

      {concertToEdit && (
        <Modal
          isOpen={!!concertToEdit}
          onClose={() => setConcertToEdit(null)}
          title="Editar Concierto"
        >
          <div className="p-4">
            <AddConcertForm
              initialDate={concertToEdit.date}
              onSubmit={handleEditSubmit}
              onCancel={() => setConcertToEdit(null)}
              isEditing={true}
              initialValues={{
                artist: concertToEdit.artist,
                description: concertToEdit.description || '',
                imageUrl: concertToEdit.imageUrl || ''
              }}
            />
          </div>
        </Modal>
      )}
    </div>
  )
}