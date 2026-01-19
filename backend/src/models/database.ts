import { Blueprint, Contract } from './types.js'

class InMemoryDatabase {
  private blueprints: Map<string, Blueprint>
  private contracts: Map<string, Contract>

  constructor() {
    this.blueprints = new Map()
    this.contracts = new Map()
  }

  getAllBlueprints(): Blueprint[] {
    return Array.from(this.blueprints.values())
  }

  getBlueprintById(id: string): Blueprint | undefined {
    return this.blueprints.get(id)
  }

  saveBlueprint(blueprint: Blueprint): Blueprint {
    this.blueprints.set(blueprint.id, blueprint)
    return blueprint
  }

  updateBlueprint(id: string, updates: Partial<Blueprint>): Blueprint | undefined {
    const existing = this.blueprints.get(id)
    if (!existing) return undefined
    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() }
    this.blueprints.set(id, updated)
    return updated
  }

  deleteBlueprint(id: string): boolean {
    return this.blueprints.delete(id)
  }

  getAllContracts(): Contract[] {
    return Array.from(this.contracts.values())
  }

  getContractById(id: string): Contract | undefined {
    return this.contracts.get(id)
  }

  getContractsByStatus(status: string): Contract[] {
    return Array.from(this.contracts.values()).filter(c => c.status === status)
  }

  getContractsByFilter(filter: string): Contract[] {
    const contracts = Array.from(this.contracts.values())
    
    switch (filter) {
      case 'active':
        return contracts.filter(c => 
          ['CREATED', 'APPROVED', 'SENT'].includes(c.status)
        )
      case 'pending':
        return contracts.filter(c => 
          ['CREATED', 'APPROVED'].includes(c.status)
        )
      case 'signed':
        return contracts.filter(c => 
          ['SIGNED', 'LOCKED'].includes(c.status)
        )
      default:
        return contracts
    }
  }

  saveContract(contract: Contract): Contract {
    this.contracts.set(contract.id, contract)
    return contract
  }

  updateContract(id: string, updates: Partial<Contract>): Contract | undefined {
    const existing = this.contracts.get(id)
    if (!existing) return undefined
    const updated = { ...existing, ...updates, updatedAt: new Date().toISOString() }
    this.contracts.set(id, updated)
    return updated
  }

  deleteContract(id: string): boolean {
    return this.contracts.delete(id)
  }
}

export const db = new InMemoryDatabase()

