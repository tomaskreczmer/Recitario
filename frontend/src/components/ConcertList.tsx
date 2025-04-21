import type { Concert } from '../types/concert'

interface ConcertListProps {
  concerts: Concert[]
  onConcertClick: (concert: Concert) => void
}

export default function ConcertList({ concerts, onConcertClick }: ConcertListProps) {
  if (concerts.length === 0) {
    return (
      <div className="text-center text-gray-500 py-4">
        No hay conciertos programados para esta fecha
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {concerts.map((concert) => (
        <div
          key={concert.id}
          onClick={() => onConcertClick(concert)}
          className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
        >
          <div className="flex items-center space-x-4">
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
        </div>
      ))}
    </div>
  )
} 