import { Request, Response } from 'express'
import { getAllConcerts, addConcert, deleteConcert, updateConcert } from '../services/concert.service'
import { getArtistImage } from '../services/spotifyService'

export const getConcerts = async (req: Request, res: Response) => {
  try {
    const concerts = getAllConcerts()
    
    // Fetch images for concerts that don't have one
    const concertsWithImages = await Promise.all(
      concerts.map(async (concert) => {
        if (!concert.imageUrl) {
          const imageUrl = await getArtistImage(concert.artist)
          return { ...concert, imageUrl }
        }
        return concert
      })
    )
    
    res.json(concertsWithImages)
  } catch (error) {
    console.error('Error fetching concerts:', error)
    res.status(500).json({ error: 'Error al obtener los conciertos' })
  }
}

export const createConcert = async (req: Request, res: Response) => {
  try {
    // Fetch the artist image from Spotify
    const imageUrl = await getArtistImage(req.body.artist)
    
    // Create the concert with the Spotify image
    const newConcert = addConcert({
      ...req.body,
      imageUrl: imageUrl || null
    })
    
    res.status(201).json(newConcert)
  } catch (error) {
    console.error('Error creating concert:', error)
    res.status(500).json({ error: 'Error al crear el concierto' })
  }
}

export const removeConcert = (req: Request, res: Response) => {
  const { id } = req.params
  const success = deleteConcert(id)
  if (!success) return res.status(404).json({ error: 'Concierto no encontrado' })
  res.status(204).send()
}

export const editConcert = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    
    // Fetch the artist image from Spotify if the artist name changed
    const imageUrl = req.body.artist ? await getArtistImage(req.body.artist) : undefined
    
    const updatedConcert = updateConcert(id, {
      ...req.body,
      ...(imageUrl && { imageUrl })
    })
    
    if (!updatedConcert) return res.status(404).json({ error: 'Concierto no encontrado' })
    res.json(updatedConcert)
  } catch (error) {
    console.error('Error updating concert:', error)
    res.status(500).json({ error: 'Error al actualizar el concierto' })
  }
}
