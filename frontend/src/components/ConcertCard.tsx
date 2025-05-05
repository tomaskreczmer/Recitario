import { useState, useEffect } from 'react'
import type { Concert } from '../types/concert'
import { formatDisplayDate } from '../utils/dateUtils'
import { searchArtist } from '../services/spotifyService'

interface ConcertCardProps {
  concert: Concert
  onClick?: () => void
  className?: string
}

export default function ConcertCard({ concert, onClick, className = '' }: ConcertCardProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchArtistImage = async () => {
      try {
        const artist = await searchArtist(concert.artist)
        if (artist && artist.images.length > 0) {
          setImageUrl(artist.images[0].url)
        }
      } catch (error) {
        console.error('Error fetching artist image:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchArtistImage()
  }, [concert.artist])

  return (
    <div
      onClick={onClick}
      className={`bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow cursor-pointer ${className}`}
    >
      {loading ? (
        <div className="w-full h-48 bg-gray-200 animate-pulse flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
      ) : imageUrl ? (
        <img
          src={imageUrl}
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