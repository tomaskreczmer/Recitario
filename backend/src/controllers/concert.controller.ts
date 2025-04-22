import { Request, Response } from 'express'
import { getAllConcerts, addConcert, deleteConcert, updateConcert } from '../services/concert.service'

export const getConcerts = (req: Request, res: Response) => {
  res.json(getAllConcerts())
}

export const createConcert = (req: Request, res: Response) => {
  const newConcert = addConcert(req.body)
  res.status(201).json(newConcert)
}

export const removeConcert = (req: Request, res: Response) => {
  const { id } = req.params
  const success = deleteConcert(id)
  if (!success) return res.status(404).json({ error: 'Concierto no encontrado' })
  res.status(204).send()
}

export const editConcert = (req: Request, res: Response) => {
  const { id } = req.params
  const updatedConcert = updateConcert(id, req.body)
  if (!updatedConcert) return res.status(404).json({ error: 'Concierto no encontrado' })
  res.json(updatedConcert)
}
