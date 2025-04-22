import { useEffect } from 'react'

interface ToastProps {
  type: 'delete' | 'edit'
  onClose: () => void
  show: boolean
}

export default function Toast({ type, onClose, show }: ToastProps) {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose()
      }, 3000) // Asegúrate de que el tiempo sea suficiente para que el Toast sea visible

      return () => clearTimeout(timer)
    }
  }, [show, onClose])

  if (!show) return null // Asegúrate de que el Toast no se renderice si `show` es falso

  return (
    <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-fade-in">
      <div
        className={`${
          type === 'delete' ? 'bg-red-500' : 'bg-green-500'
        } text-white px-6 py-3 rounded-lg shadow-lg flex items-center space-x-2`}
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
        <span>
          {type === 'delete'
            ? 'Concierto eliminado exitosamente'
            : 'Concierto modificado exitosamente'}
        </span>
      </div>
    </div>
  )
}