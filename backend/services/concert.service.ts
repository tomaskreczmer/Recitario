import { concerts } from '../data/concerts'
import type { Concert } from '../types'

export const getAllConcerts = () => {
  return concerts
}

export const addConcert = (newConcert: Omit<Concert, 'id'>): Concert => {
  const concert: Concert = {
    id: (concerts.length + 1).toString(),
    artist: newConcert.artist,
    date: newConcert.date,
    description: newConcert.description || '',
    imageUrl: newConcert.imageUrl || null
  }
  concerts.push(concert)
  return concert
}

export const deleteConcert = (id: string): boolean => {
  const index = concerts.findIndex(c => c.id === id)
  if (index === -1) return false
  concerts.splice(index, 1)
  return true
}

export const updateConcert = (id: string, updatedConcert: Partial<Concert>): Concert | null => {
  const index = concerts.findIndex(c => c.id === id)
  if (index === -1) return null
  
  // Preserve existing imageUrl if not provided in update
  const imageUrl = updatedConcert.imageUrl !== undefined ? updatedConcert.imageUrl : concerts[index].imageUrl
  
  concerts[index] = { 
    ...concerts[index], 
    ...updatedConcert,
    imageUrl 
  }
  return concerts[index]
}
