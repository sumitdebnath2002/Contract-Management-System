import { Router } from 'express'
import { contractController } from '../controllers/contractController.js'

const router = Router()

router.get('/', (req, res) => contractController.getAll(req, res))
router.get('/:id', (req, res) => contractController.getById(req, res))
router.post('/', (req, res) => contractController.create(req, res))
router.put('/:id/fields', (req, res) => contractController.updateFieldValues(req, res))
router.post('/:id/transition', (req, res) => contractController.transition(req, res))
router.delete('/:id', (req, res) => contractController.delete(req, res))

export default router

