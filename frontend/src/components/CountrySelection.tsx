import { useNavigate } from 'react-router-dom'

export default function CountrySelection() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#7f2982] to-[#16001e] flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <img src="/logo/logo.png" alt="Logo" className="h-24 w-auto mx-auto mb-4" />
        <h1 className="text-4xl font-bold text-[#f7b2b7] mb-2">RECITARIO</h1>
        <p className="text-lg text-[#f7717d]">Selecciona tu país para continuar</p>
      </div>

      <div className="grid grid-cols-1 gap-4 max-w-xs w-full">
        <button
          onClick={() => navigate('/home')}
          className="group relative overflow-hidden rounded-xl bg-white p-4 text-center shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
        >
          <div className="flex items-center space-x-3">
            <img
              src="https://flagcdn.com/w80/ar.png"
              alt="Argentina"
              className="w-8 h-6 object-cover rounded"
            />
            <div className="text-left">
              <h2 className="text-lg font-semibold text-[#7f2982]">Argentina</h2>
              <p className="text-sm text-gray-600">Ver conciertos en Argentina</p>
            </div>
          </div>
        </button>
      </div>

      <div className="mt-8 text-center">
        <p className="text-[#f7b2b7] text-sm">
          Próximamente más países disponibles
        </p>
      </div>
    </div>
  )
} 