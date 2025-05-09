import express from 'express'
import { getConcerts, createConcert, removeConcert, editConcert } from '../controllers/concert.controller'

const router = express.Router()

router.get('/', getConcerts)
router.post('/', createConcert)
router.delete('/:id', removeConcert)
router.put('/:id', editConcert)

export default router
