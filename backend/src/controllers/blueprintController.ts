import { Request, Response } from 'express'
import { blueprintService } from '../services/blueprintService.js'
import { CreateBlueprintRequest } from '../models/types.js'

export class BlueprintController {
  getAll(_req: Request, res: Response): void {
    const blueprints = blueprintService.getAll()
    res.json({ success: true, data: blueprints })
  }

  getById(req: Request, res: Response): void {
    const { id } = req.params
    const blueprint = blueprintService.getById(id)

    if (!blueprint) {
      res.status(404).json({ success: false, error: 'Blueprint not found' })
      return
    }

    res.json({ success: true, data: blueprint })
  }

  create(req: Request, res: Response): void {
    const request = req.body as CreateBlueprintRequest

    if (!request.name || !request.name.trim()) {
      res.status(400).json({ success: false, error: 'Name is required' })
      return
    }

    if (!request.fields || !Array.isArray(request.fields) || request.fields.length === 0) {
      res.status(400).json({ success: false, error: 'At least one field is required' })
      return
    }

    for (const field of request.fields) {
      if (!field.type || !field.label) {
        res.status(400).json({ success: false, error: 'Each field must have type and label' })
        return
      }

      const validTypes = ['TEXT', 'DATE', 'SIGNATURE', 'CHECKBOX']
      if (!validTypes.includes(field.type)) {
        res.status(400).json({ success: false, error: `Invalid field type: ${field.type}` })
        return
      }
    }

    const blueprint = blueprintService.create(request)
    res.status(201).json({ success: true, data: blueprint })
  }

  update(req: Request, res: Response): void {
    const { id } = req.params
    const request = req.body as Partial<CreateBlueprintRequest>

    const updated = blueprintService.update(id, request)

    if (!updated) {
      res.status(404).json({ success: false, error: 'Blueprint not found' })
      return
    }

    res.json({ success: true, data: updated })
  }

  delete(req: Request, res: Response): void {
    const { id } = req.params
    const deleted = blueprintService.delete(id)

    if (!deleted) {
      res.status(404).json({ success: false, error: 'Blueprint not found' })
      return
    }

    res.json({ success: true, data: { message: 'Blueprint deleted successfully' } })
  }
}

export const blueprintController = new BlueprintController()

