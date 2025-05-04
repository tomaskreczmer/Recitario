import express from 'express'
import cors from 'cors'

// Corrige la ruta de importación
import concertRouter from './src/routes/concert.routes'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/concerts', concertRouter)

export default app

