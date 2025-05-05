import { useNavigate } from 'react-router-dom'
import { useState } from 'react'

interface HeaderProps {
  onShowAll: () => void
  onShowCalendar: () => void
  onShowUpcoming: () => void
  onShowAbout: () => void
  currentSection: 'upcoming' | 'all' | 'calendar' | 'about'
}

export default function Header({ onShowAll, onShowCalendar, onShowUpcoming, onShowAbout, currentSection }: HeaderProps) {
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleTitleClick = () => {
    onShowUpcoming()
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  const handleNavigation = (action: () => void) => {
    action()
    setIsMenuOpen(false)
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

          {/* Mobile menu button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-[#f7b2b7] hover:text-[#f7717d] focus:outline-none"
            aria-label={isMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          {/* Desktop navigation */}
          <nav className="hidden md:flex space-x-4">
            <button
              onClick={onShowUpcoming}
              className={`px-6 py-2 rounded-full shadow-lg transition-transform duration-300 font-medium ${
                currentSection === 'upcoming'
                  ? 'bg-gradient-to-r from-[#f7b2b7] to-[#f7717d] text-[#7f2982]'
                  : 'bg-gradient-to-r from-[#de639a] to-[#f7717d] text-white hover:scale-105'
              }`}
            >
              Próximos
            </button>
            <button
              onClick={onShowAll}
              className={`px-6 py-2 rounded-full shadow-lg transition-transform duration-300 font-medium ${
                currentSection === 'all'
                  ? 'bg-gradient-to-r from-[#f7b2b7] to-[#f7717d] text-[#7f2982]'
                  : 'bg-gradient-to-r from-[#de639a] to-[#f7717d] text-white hover:scale-105'
              }`}
            >
              Todos
            </button>
            <button
              onClick={onShowCalendar}
              className={`px-6 py-2 rounded-full shadow-lg transition-transform duration-300 font-medium ${
                currentSection === 'calendar'
                  ? 'bg-gradient-to-r from-[#f7b2b7] to-[#f7717d] text-[#7f2982]'
                  : 'bg-gradient-to-r from-[#de639a] to-[#f7717d] text-white hover:scale-105'
              }`}
            >
              Calendario
            </button>
            <button
              onClick={onShowAbout}
              className={`px-6 py-2 rounded-full shadow-lg transition-transform duration-300 font-medium ${
                currentSection === 'about'
                  ? 'bg-gradient-to-r from-[#f7b2b7] to-[#f7717d] text-[#7f2982]'
                  : 'bg-gradient-to-r from-[#de639a] to-[#f7717d] text-white hover:scale-105'
              }`}
            >
              Acerca de
            </button>
          </nav>
        </div>

        {/* Mobile navigation */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          } overflow-hidden`}
        >
          <nav className="flex flex-col space-y-2 pb-4">
            <button
              onClick={() => handleNavigation(onShowUpcoming)}
              className={`w-full px-6 py-2 rounded-full shadow-lg transition-transform duration-300 font-medium ${
                currentSection === 'upcoming'
                  ? 'bg-gradient-to-r from-[#f7b2b7] to-[#f7717d] text-[#7f2982]'
                  : 'bg-gradient-to-r from-[#de639a] to-[#f7717d] text-white hover:scale-105'
              }`}
            >
              Próximos
            </button>
            <button
              onClick={() => handleNavigation(onShowAll)}
              className={`w-full px-6 py-2 rounded-full shadow-lg transition-transform duration-300 font-medium ${
                currentSection === 'all'
                  ? 'bg-gradient-to-r from-[#f7b2b7] to-[#f7717d] text-[#7f2982]'
                  : 'bg-gradient-to-r from-[#de639a] to-[#f7717d] text-white hover:scale-105'
              }`}
            >
              Todos
            </button>
            <button
              onClick={() => handleNavigation(onShowCalendar)}
              className={`w-full px-6 py-2 rounded-full shadow-lg transition-transform duration-300 font-medium ${
                currentSection === 'calendar'
                  ? 'bg-gradient-to-r from-[#f7b2b7] to-[#f7717d] text-[#7f2982]'
                  : 'bg-gradient-to-r from-[#de639a] to-[#f7717d] text-white hover:scale-105'
              }`}
            >
              Calendario
            </button>
            <button
              onClick={() => handleNavigation(onShowAbout)}
              className={`w-full px-6 py-2 rounded-full shadow-lg transition-transform duration-300 font-medium ${
                currentSection === 'about'
                  ? 'bg-gradient-to-r from-[#f7b2b7] to-[#f7717d] text-[#7f2982]'
                  : 'bg-gradient-to-r from-[#de639a] to-[#f7717d] text-white hover:scale-105'
              }`}
            >
              Acerca de
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}