import { v4 as uuidv4 } from 'uuid'
import { db } from '../models/database.js'
import { blueprintService } from './blueprintService.js'
import { Contract, ContractFieldValue, ContractStatus, CreateContractRequest } from '../models/types.js'

const VALID_TRANSITIONS: Record<ContractStatus, ContractStatus[]> = {
  CREATED: ['APPROVED', 'REVOKED'],
  APPROVED: ['SENT'],
  SENT: ['SIGNED', 'REVOKED'],
  SIGNED: ['LOCKED'],
  LOCKED: [],
  REVOKED: []
}

export class ContractService {
  getAll(filter?: string): Contract[] {
    if (filter) {
      return db.getContractsByFilter(filter)
    }
    return db.getAllContracts()
  }

  getById(id: string): Contract | undefined {
    return db.getContractById(id)
  }

  create(request: CreateContractRequest): Contract | { error: string } {
    const blueprint = blueprintService.getById(request.blueprintId)
    if (!blueprint) {
      return { error: 'Blueprint not found' }
    }

    const contractId = uuidv4()
    const now = new Date().toISOString()

    const fieldValues: ContractFieldValue[] = blueprint.fields.map(field => {
      const providedValue = request.fieldValues.find(
        fv => fv.blueprintFieldId === field.id
      )
      return {
        id: uuidv4(),
        contractId,
        blueprintFieldId: field.id,
        fieldType: field.type,
        label: field.label,
        value: providedValue?.value || ''
      }
    })

    const contract: Contract = {
      id: contractId,
      name: request.name,
      blueprintId: blueprint.id,
      blueprintName: blueprint.name,
      status: 'CREATED',
      fieldValues,
      createdAt: now,
      updatedAt: now
    }

    return db.saveContract(contract)
  }

  updateFieldValues(
    id: string, 
    fieldValues: { blueprintFieldId: string; value: string }[]
  ): Contract | { error: string } {
    const contract = db.getContractById(id)
    if (!contract) {
      return { error: 'Contract not found' }
    }

    if (contract.status === 'LOCKED') {
      return { error: 'Cannot modify a locked contract' }
    }

    if (contract.status === 'REVOKED') {
      return { error: 'Cannot modify a revoked contract' }
    }

    const updatedFieldValues = contract.fieldValues.map(fv => {
      const update = fieldValues.find(u => u.blueprintFieldId === fv.blueprintFieldId)
      if (update) {
        return { ...fv, value: update.value }
      }
      return fv
    })

    return db.updateContract(id, { fieldValues: updatedFieldValues }) as Contract
  }

  transition(id: string, targetStatus: ContractStatus): Contract | { error: string } {
    const contract = db.getContractById(id)
    if (!contract) {
      return { error: 'Contract not found' }
    }

    const allowedTransitions = VALID_TRANSITIONS[contract.status]
    if (!allowedTransitions.includes(targetStatus)) {
      return { 
        error: `Invalid transition from ${contract.status} to ${targetStatus}. Allowed: ${allowedTransitions.join(', ') || 'none'}` 
      }
    }

    return db.updateContract(id, { status: targetStatus }) as Contract
  }

  getAllowedTransitions(status: ContractStatus): ContractStatus[] {
    return VALID_TRANSITIONS[status] || []
  }

  delete(id: string): boolean {
    return db.deleteContract(id)
  }
}

export const contractService = new ContractService()

