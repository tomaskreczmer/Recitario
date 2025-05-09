import express from 'express'
import { searchArtist } from '../services/spotifyService'

const router = express.Router()

router.get('/artist/:name', async (req, res) => {
  try {
    const artistName = req.params.name
    const artist = await searchArtist(artistName)
    
    if (!artist) {
      return res.status(404).json({ error: 'Artist not found' })
    }

    res.json(artist)
  } catch (error) {
    console.error('Error in Spotify artist search:', error)
    res.status(500).json({ error: 'Internal server error' })
  }
})

export default router 