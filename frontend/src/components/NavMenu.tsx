import { useNavigate } from 'react-router-dom'

interface HeaderProps {
  onShowAll: () => void
  onShowCalendar: () => void
  onShowUpcoming: () => void
  onShowAbout: () => void
  currentSection: 'upcoming' | 'all' | 'calendar' | 'about'
}

export default function Header({ onShowAll, onShowCalendar, onShowUpcoming, onShowAbout, currentSection }: HeaderProps) {
  const navigate = useNavigate()

  const handleTitleClick = () => {
    onShowUpcoming()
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
          </div>
        </div>
      </div>
    </header>
  )
}