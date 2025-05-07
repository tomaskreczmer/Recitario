const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export interface SpotifyArtist {
  id: string
  name: string
  images: Array<{ url: string; height: number; width: number }>
  genres: string[]
  popularity: number
  external_urls: { spotify: string }
}

export const searchArtist = async (artistName: string): Promise<SpotifyArtist | null> => {
  try {
    const response = await fetch(`${API_URL}/spotify/artist/${encodeURIComponent(artistName)}`)
    
    if (!response.ok) {
      if (response.status === 404) {
        return null
      }
      throw new Error('Failed to search artist')
    }

    return response.json()
  } catch (error) {
    console.error('Error searching artist:', error)
    return null
  }
} 