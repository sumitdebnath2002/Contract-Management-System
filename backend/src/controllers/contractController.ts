import { Request, Response } from 'express'
import { contractService } from '../services/contractService.js'
import { CreateContractRequest, TransitionRequest, ContractStatus } from '../models/types.js'

export class ContractController {
  getAll(req: Request, res: Response): void {
    const filter = req.query.filter as string | undefined
    const contracts = contractService.getAll(filter)
    res.json({ success: true, data: contracts })
  }

  getById(req: Request, res: Response): void {
    const { id } = req.params
    const contract = contractService.getById(id)

    if (!contract) {
      res.status(404).json({ success: false, error: 'Contract not found' })
      return
    }

    const allowedTransitions = contractService.getAllowedTransitions(contract.status)
    res.json({ success: true, data: { ...contract, allowedTransitions } })
  }

  create(req: Request, res: Response): void {
    const request = req.body as CreateContractRequest

    if (!request.name || !request.name.trim()) {
      res.status(400).json({ success: false, error: 'Name is required' })
      return
    }

    if (!request.blueprintId) {
      res.status(400).json({ success: false, error: 'Blueprint ID is required' })
      return
    }

    const result = contractService.create(request)

    if ('error' in result) {
      res.status(400).json({ success: false, error: result.error })
      return
    }

    res.status(201).json({ success: true, data: result })
  }

  updateFieldValues(req: Request, res: Response): void {
    const { id } = req.params
    const { fieldValues } = req.body

    if (!fieldValues || !Array.isArray(fieldValues)) {
      res.status(400).json({ success: false, error: 'Field values are required' })
      return
    }

    const result = contractService.updateFieldValues(id, fieldValues)

    if ('error' in result) {
      res.status(400).json({ success: false, error: result.error })
      return
    }

    res.json({ success: true, data: result })
  }

  transition(req: Request, res: Response): void {
    const { id } = req.params
    const { targetStatus } = req.body as TransitionRequest

    if (!targetStatus) {
      res.status(400).json({ success: false, error: 'Target status is required' })
      return
    }

    const validStatuses: ContractStatus[] = ['CREATED', 'APPROVED', 'SENT', 'SIGNED', 'LOCKED', 'REVOKED']
    if (!validStatuses.includes(targetStatus)) {
      res.status(400).json({ success: false, error: `Invalid status: ${targetStatus}` })
      return
    }

    const result = contractService.transition(id, targetStatus)

    if ('error' in result) {
      res.status(400).json({ success: false, error: result.error })
      return
    }

    res.json({ success: true, data: result })
  }

  delete(req: Request, res: Response): void {
    const { id } = req.params
    const deleted = contractService.delete(id)

    if (!deleted) {
      res.status(404).json({ success: false, error: 'Contract not found' })
      return
    }

    res.json({ success: true, data: { message: 'Contract deleted successfully' } })
  }
}

export const contractController = new ContractController()

