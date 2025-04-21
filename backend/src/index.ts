import express from 'express'
import cors from 'cors'
import { concerts } from './data/concerts'
import type { Concert } from './types'

const app = express()
const port = 4000

app.use(cors())
app.use(express.json())

app.get('/concerts', (req, res) => {
  res.json(concerts)
})

app.post('/concerts', (req, res) => {
  const newConcert: Concert = {
    ...req.body,
    id: (concerts.length + 1).toString()
  }
  concerts.push(newConcert)
  res.status(201).json(newConcert)
})

app.delete('/concerts/:id', (req, res) => {
  const { id } = req.params
  const index = concerts.findIndex(c => c.id === id)
  if (index === -1) {
    return res.status(404).json({ error: 'Concierto no encontrado' })
  }
  concerts.splice(index, 1)
  res.status(204).send()
})

app.put('/concerts/:id', (req, res) => {
  const { id } = req.params
  const updatedConcert = req.body
  const index = concerts.findIndex(c => c.id === id)
  
  if (index === -1) {
    return res.status(404).json({ error: 'Concierto no encontrado' })
  }

  // Preservar el ID y actualizar solo los campos permitidos
  concerts[index] = {
    ...concerts[index],
    artist: updatedConcert.artist,
    date: updatedConcert.date,
    description: updatedConcert.description,
    imageUrl: updatedConcert.imageUrl
  }

  res.json(concerts[index])
})

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
}) 