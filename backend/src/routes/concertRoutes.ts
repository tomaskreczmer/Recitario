import express from 'express';
import { all } from '../controllers/concertController';

const router = express.Router();

router.get('/', all);

export default router; 


