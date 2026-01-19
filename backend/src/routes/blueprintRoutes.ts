import { Router } from 'express'
import { blueprintController } from '../controllers/blueprintController.js'

const router = Router()

router.get('/', (req, res) => blueprintController.getAll(req, res))
router.get('/:id', (req, res) => blueprintController.getById(req, res))
router.post('/', (req, res) => blueprintController.create(req, res))
router.put('/:id', (req, res) => blueprintController.update(req, res))
router.delete('/:id', (req, res) => blueprintController.delete(req, res))

export default router

