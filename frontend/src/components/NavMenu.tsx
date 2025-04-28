import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { submitContactForm } from '../services/contactService'

interface HeaderProps {
  onShowAll: () => void
  onShowCalendar: () => void
  onShowUpcoming: () => void
  onBack: () => void
  showBackButton: boolean
  currentSection: 'upcoming' | 'all' | 'calendar' | 'contact'
}

interface ContactFormData {
  name: string
  email: string
  phone: string
  message: string
}

export default function Header({ onShowAll, onShowCalendar, onShowUpcoming, onBack, showBackButton, currentSection }: HeaderProps) {
  const navigate = useNavigate()
  const [showContactForm, setShowContactForm] = useState(false)
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'success' | 'error' | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      await submitContactForm(formData)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', phone: '', message: '' })
      setTimeout(() => {
        setShowContactForm(false)
        setSubmitStatus(null)
      }, 2000)
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const buttonClasses = "px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 font-medium"
  const activeButtonClasses = "bg-gradient-to-r from-[#f7b2b7] to-[#f7717d] text-[#7f2982]"
  const inactiveButtonClasses = "bg-gradient-to-r from-[#de639a] to-[#f7717d] text-white"

  const handleTitleClick = () => {
    onShowUpcoming()
    setShowContactForm(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 bg-[#7f2982] shadow-lg z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <img src="/logo/logo.png" alt="Logo" className="h-20 w-auto" />
            <h1 
              onClick={handleTitleClick}
              className="ml-4 text-4xl font-bold text-[#f7b2b7] cursor-pointer hover:text-[#f7717d] transition-colors"
            >
              RECITARIO
            </h1>
          </div>
          <div className="flex items-center space-x-4">
            {showBackButton && (
              <button
                onClick={onBack}
                className={`${buttonClasses} ${inactiveButtonClasses}`}
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z" clipRule="evenodd" />
                </svg>
              </button>
            )}
            <button
              onClick={onShowUpcoming}
              className={`${buttonClasses} ${currentSection === 'upcoming' ? activeButtonClasses : inactiveButtonClasses}`}
            >
              Mostrar próximos
            </button>
            <button
              onClick={onShowAll}
              className={`${buttonClasses} ${currentSection === 'all' ? activeButtonClasses : inactiveButtonClasses}`}
            >
              Mostrar todos
            </button>
            <button
              onClick={onShowCalendar}
              className={`${buttonClasses} ${currentSection === 'calendar' ? activeButtonClasses : inactiveButtonClasses}`}
            >
              Mostrar calendario
            </button>
            <button
              onClick={() => setShowContactForm(!showContactForm)}
              className={`${buttonClasses} ${currentSection === 'contact' ? activeButtonClasses : inactiveButtonClasses}`}
            >
              Contacto
            </button>
          </div>
        </div>
      </div>

      {showContactForm && (
        <div className="absolute top-full right-0 mt-2 max-w-md bg-[#7f2982] p-6 rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold mb-4 text-[#f7b2b7]">Formulario de Contacto</h2>
          {submitStatus === 'success' && (
            <div className="mb-4 p-4 bg-[#f7b2b7] text-[#7f2982] rounded-lg">
              ¡Mensaje enviado con éxito!
            </div>
          )}
          {submitStatus === 'error' && (
            <div className="mb-4 p-4 bg-[#f7717d] text-white rounded-lg">
              Error al enviar el mensaje. Por favor, intente nuevamente.
            </div>
          )}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-[#f7b2b7] mb-1">
                Nombre
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-[#f7b2b7] rounded-md bg-[#16001e] text-[#f7b2b7]"
                required
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#f7b2b7] mb-1">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 border border-[#f7b2b7] rounded-md bg-[#16001e] text-[#f7b2b7]"
                required
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#f7b2b7] mb-1">
                Teléfono
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-3 py-2 border border-[#f7b2b7] rounded-md bg-[#16001e] text-[#f7b2b7]"
                required
                disabled={isSubmitting}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#f7b2b7] mb-1">
                Mensaje
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-3 py-2 border border-[#f7b2b7] rounded-md bg-[#16001e] text-[#f7b2b7]"
                rows={4}
                required
                disabled={isSubmitting}
              />
            </div>
            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => setShowContactForm(false)}
                className="px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-r from-[#f7717d] to-[#de639a] text-white font-medium"
                disabled={isSubmitting}
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="px-6 py-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-r from-[#f7b2b7] to-[#f7717d] text-[#7f2982] font-medium"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Enviando...' : 'Enviar'}
              </button>
            </div>
          </form>
        </div>
      )}
    </header>
  )
} 