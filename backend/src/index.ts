import express from 'express'
import cors from 'cors'
import { concerts } from './data/concerts'

const app = express()
const port = 4000

app.use(cors())
app.use(express.json())

app.get('/concerts', (req, res) => {
  res.json(concerts)
})

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
}) 