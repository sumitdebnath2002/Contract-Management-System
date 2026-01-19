export type FieldType = 'TEXT' | 'DATE' | 'SIGNATURE' | 'CHECKBOX'

export type ContractStatus = 'CREATED' | 'APPROVED' | 'SENT' | 'SIGNED' | 'LOCKED' | 'REVOKED'

export interface BlueprintField {
  id: string
  blueprintId: string
  type: FieldType
  label: string
  x: number
  y: number
}

export interface Blueprint {
  id: string
  name: string
  description: string
  fields: BlueprintField[]
  createdAt: string
  updatedAt: string
}

export interface ContractFieldValue {
  id: string
  contractId: string
  blueprintFieldId: string
  fieldType: FieldType
  label: string
  value: string
}

export interface Contract {
  id: string
  name: string
  blueprintId: string
  blueprintName: string
  status: ContractStatus
  fieldValues: ContractFieldValue[]
  createdAt: string
  updatedAt: string
}

export interface CreateBlueprintRequest {
  name: string
  description?: string
  fields: Omit<BlueprintField, 'id' | 'blueprintId'>[]
}

export interface CreateContractRequest {
  name: string
  blueprintId: string
  fieldValues: { blueprintFieldId: string; value: string }[]
}

export interface TransitionRequest {
  targetStatus: ContractStatus
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
}

