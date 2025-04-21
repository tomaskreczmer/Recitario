import type { Concert } from '../types/concert'

const API_URL = 'http://localhost:4000'

export const getAllConcerts = async (): Promise<Concert[]> => {
  const response = await fetch(`${API_URL}/concerts`)
  if (!response.ok) {
    throw new Error('Failed to fetch concerts')
  }
  return response.json()
}

export const addConcert = async (concert: Omit<Concert, 'id'>): Promise<Concert> => {
  const response = await fetch(`${API_URL}/concerts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(concert),
  })
  if (!response.ok) {
    throw new Error('Failed to add concert')
  }
  return response.json()
} 