import express from 'express'
import cors from 'cors'
import path from 'path'

import concertRouter from './routes/concert.routes'
import spotifyRouter from './routes/spotify'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/concerts', concertRouter)
app.use('/spotify', spotifyRouter)

// In production, serve static files from the frontend build directory
if (process.env.NODE_ENV === 'production') {
  // Use absolute path from the project root
  const frontendPath = path.resolve(__dirname, '../../frontend/dist')
  app.use(express.static(frontendPath))
  
  // For all other routes, serve the index.html
  app.get('*', (req, res) => {
    const indexPath = path.join(frontendPath, 'index.html')
    res.sendFile(indexPath)
  })
}

export default app

