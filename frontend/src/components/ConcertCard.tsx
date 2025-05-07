import type { Concert } from '../types/concert'
import { formatDisplayDate } from '../utils/dateUtils'

interface ConcertCardProps {
  concert: Concert
  onClick?: () => void
  className?: string
}

export default function ConcertCard({ concert, onClick, className = '' }: ConcertCardProps) {
  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer ${className}`}
    >
      {concert.imageUrl ? (
        <img
          src={concert.imageUrl}
          alt={concert.artist}
          className="w-full h-48 object-cover"
        />
      ) : (
        <div className="w-full h-48 bg-gradient-to-r from-[#f7b2b7] to-[#f7717d] flex items-center justify-center">
          <span className="text-white text-4xl font-bold">{concert.artist[0]}</span>
        </div>
      )}
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-2">{concert.artist}</h2>
        <p className="text-sm text-gray-500">{formatDisplayDate(concert.date)}</p>
      </div>
    </div>
  )
} 