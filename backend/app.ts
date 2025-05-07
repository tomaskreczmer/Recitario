import express from 'express'
import cors from 'cors'

// Corrige la ruta de importación
import concertRouter from './src/routes/concert.routes'
import spotifyRouter from './src/routes/spotify'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/concerts', concertRouter)
app.use('/spotify', spotifyRouter)

export default app

