import dotenv from 'dotenv'
dotenv.config()

const SPOTIFY_API_URL = 'https://api.spotify.com/v1'

interface SpotifyToken {
  access_token: string
  token_type: string
  expires_in: number
}

let spotifyToken: SpotifyToken | null = null

const getSpotifyToken = async (): Promise<string> => {
  if (spotifyToken && Date.now() < spotifyToken.expires_in * 1000) {
    return spotifyToken.access_token
  }

  const clientId = process.env.SPOTIFY_CLIENT_ID
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET

  if (!clientId || !clientSecret) {
    throw new Error('Spotify credentials not configured')
  }

  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
    },
    body: 'grant_type=client_credentials',
  })

  if (!response.ok) {
    throw new Error('Failed to get Spotify token')
  }

  spotifyToken = await response.json()
  if (!spotifyToken) throw new Error('Failed to get Spotify token')
  return spotifyToken.access_token
}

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
    const token = await getSpotifyToken()
    const response = await fetch(
      `${SPOTIFY_API_URL}/search?q=${encodeURIComponent(artistName)}&type=artist&limit=1`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )

    if (!response.ok) {
      throw new Error('Failed to search artist')
    }

    const data = await response.json()
    return data.artists.items[0] || null
  } catch (error) {
    console.error('Error searching artist:', error)
    return null
  }
}

export const getArtistImage = async (artistName: string): Promise<string | null> => {
  try {
    const artist = await searchArtist(artistName)
    return artist?.images[0]?.url || null
  } catch (error) {
    console.error('Error getting artist image:', error)
    return null
  }
}

export const getArtistImages = async (artistNames: string[]): Promise<Map<string, string | null>> => {
  try {
    const imagePromises = artistNames.map(async (name) => {
      const imageUrl = await getArtistImage(name)
      return [name, imageUrl] as [string, string | null]
    })

    const results = await Promise.all(imagePromises)
    return new Map(results)
  } catch (error) {
    console.error('Error getting artist images:', error)
    return new Map()
  }
} 