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

app.post('/contact', (req, res) => {
  const { name, email, phone, message } = req.body
  // In a real application, you would save this to a database
  console.log('Contact form submission:', { name, email, phone, message })
  res.status(200).json({ message: 'Form submitted successfully' })
})

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
}) 