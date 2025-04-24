import type { Concert } from '../types/concert'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

export async function getAllConcerts(): Promise<Concert[]> {
  const response = await fetch(`${API_URL}/concerts`)
  if (!response.ok) {
    throw new Error('Error al obtener los conciertos')
  }
  return response.json()
}

export async function addConcert(concert: Omit<Concert, 'id'>): Promise<Concert> {
  const response = await fetch(`${API_URL}/concerts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(concert),
  })
  if (!response.ok) {
    throw new Error('Error al agregar el concierto')
  }
  return response.json()
}

export async function deleteConcert(id: string): Promise<void> {
  const response = await fetch(`${API_URL}/concerts/${id}`, {
    method: 'DELETE',
  })
  if (!response.ok) {
    throw new Error('Error al eliminar el concierto')
  }
}

export async function editConcert(id: string, concert: Omit<Concert, 'id'>): Promise<Concert> {
  const response = await fetch(`${API_URL}/concerts/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(concert),
  })
  if (!response.ok) {
    throw new Error('Error al editar el concierto')
  }
  return response.json()
}

export async function getConcertById(id: string): Promise<Concert> {
  const response = await fetch(`${API_URL}/concerts/${id}`)
  if (!response.ok) {
    throw new Error('Error al obtener el concierto')
  }
  return response.json()
}