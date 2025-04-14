import express from 'express'
import cors from 'cors'


import concertRouter from './src/routes/concertRoutes'

const app = express()

app.use(cors())
app.use(express.json())


app.use('/concerts', concertRouter)

export default app
