import { v4 as uuidv4 } from 'uuid'
import { db } from '../models/database.js'
import { Blueprint, BlueprintField, CreateBlueprintRequest } from '../models/types.js'

export class BlueprintService {
  getAll(): Blueprint[] {
    return db.getAllBlueprints()
  }

  getById(id: string): Blueprint | undefined {
    return db.getBlueprintById(id)
  }

  create(request: CreateBlueprintRequest): Blueprint {
    const blueprintId = uuidv4()
    const now = new Date().toISOString()

    const fields: BlueprintField[] = request.fields.map(field => ({
      id: uuidv4(),
      blueprintId,
      type: field.type,
      label: field.label,
      x: field.x,
      y: field.y
    }))

    const blueprint: Blueprint = {
      id: blueprintId,
      name: request.name,
      description: request.description || '',
      fields,
      createdAt: now,
      updatedAt: now
    }

    return db.saveBlueprint(blueprint)
  }

  update(id: string, request: Partial<CreateBlueprintRequest>): Blueprint | undefined {
    const existing = db.getBlueprintById(id)
    if (!existing) return undefined

    const updates: Partial<Blueprint> = {}

    if (request.name) {
      updates.name = request.name
    }

    if (request.description !== undefined) {
      updates.description = request.description
    }

    if (request.fields) {
      updates.fields = request.fields.map(field => ({
        id: uuidv4(),
        blueprintId: id,
        type: field.type,
        label: field.label,
        x: field.x,
        y: field.y
      }))
    }

    return db.updateBlueprint(id, updates)
  }

  delete(id: string): boolean {
    return db.deleteBlueprint(id)
  }
}

export const blueprintService = new BlueprintService()

