import { Blueprint, Contract, ApiResponse, FieldType, ContractStatus } from '../types'

const API_BASE = '/api'

async function handleResponse<T>(response: Response): Promise<T> {
  const data = await response.json()
  if (!response.ok || !data.success) {
    throw new Error(data.error || 'Request failed')
  }
  return data.data
}

export const blueprintApi = {
  async getAll(): Promise<Blueprint[]> {
    const response = await fetch(`${API_BASE}/blueprints`)
    return handleResponse<Blueprint[]>(response)
  },

  async getById(id: string): Promise<Blueprint> {
    const response = await fetch(`${API_BASE}/blueprints/${id}`)
    return handleResponse<Blueprint>(response)
  },

  async create(data: {
    name: string
    description?: string
    fields: { type: FieldType; label: string; x: number; y: number }[]
  }): Promise<Blueprint> {
    const response = await fetch(`${API_BASE}/blueprints`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    return handleResponse<Blueprint>(response)
  },

  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE}/blueprints/${id}`, {
      method: 'DELETE'
    })
    await handleResponse(response)
  }
}

export const contractApi = {
  async getAll(filter?: string): Promise<Contract[]> {
    const url = filter ? `${API_BASE}/contracts?filter=${filter}` : `${API_BASE}/contracts`
    const response = await fetch(url)
    return handleResponse<Contract[]>(response)
  },

  async getById(id: string): Promise<Contract> {
    const response = await fetch(`${API_BASE}/contracts/${id}`)
    return handleResponse<Contract>(response)
  },

  async create(data: {
    name: string
    blueprintId: string
    fieldValues: { blueprintFieldId: string; value: string }[]
  }): Promise<Contract> {
    const response = await fetch(`${API_BASE}/contracts`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    })
    return handleResponse<Contract>(response)
  },

  async updateFields(
    id: string,
    fieldValues: { blueprintFieldId: string; value: string }[]
  ): Promise<Contract> {
    const response = await fetch(`${API_BASE}/contracts/${id}/fields`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fieldValues })
    })
    return handleResponse<Contract>(response)
  },

  async transition(id: string, targetStatus: ContractStatus): Promise<Contract> {
    const response = await fetch(`${API_BASE}/contracts/${id}/transition`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ targetStatus })
    })
    return handleResponse<Contract>(response)
  },

  async delete(id: string): Promise<void> {
    const response = await fetch(`${API_BASE}/contracts/${id}`, {
      method: 'DELETE'
    })
    await handleResponse(response)
  }
}

