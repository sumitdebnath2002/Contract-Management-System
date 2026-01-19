import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Contract, ContractStatus } from '../types'
import { contractApi } from '../services/api'

const STATUS_ACTIONS: Record<ContractStatus, { label: string; className: string }> = {
  APPROVED: { label: 'Approve', className: 'success' },
  SENT: { label: 'Send', className: 'warning' },
  SIGNED: { label: 'Sign', className: 'success' },
  LOCKED: { label: 'Lock', className: 'secondary' },
  REVOKED: { label: 'Revoke', className: 'danger' },
  CREATED: { label: 'Create', className: '' }
}

function ContractDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [contract, setContract] = useState<Contract | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [transitioning, setTransitioning] = useState(false)

  const fetchContract = async () => {
    if (!id) return
    try {
      setLoading(true)
      const data = await contractApi.getById(id)
      setContract(data)
      setError('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch contract')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchContract()
  }, [id])

  const handleTransition = async (targetStatus: ContractStatus) => {
    if (!id) return
    try {
      setTransitioning(true)
      await contractApi.transition(id, targetStatus)
      fetchContract()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Transition failed')
    } finally {
      setTransitioning(false)
    }
  }

  if (loading) return <div className="card">Loading...</div>
  if (!contract) return <div className="card">Contract not found</div>

  const isReadOnly = contract.status === 'LOCKED' || contract.status === 'REVOKED'

  return (
    <div>
      <div className="flex-between">
        <h1>{contract.name}</h1>
        <button className="secondary" onClick={() => navigate('/')}>Back to Dashboard</button>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="card">
        <div className="form-row" style={{ marginBottom: '1rem' }}>
          <div>
            <label>Status</label>
            <span className={`status-badge status-${contract.status}`}>
              {contract.status}
            </span>
          </div>
          <div>
            <label>Blueprint</label>
            <p>{contract.blueprintName}</p>
          </div>
          <div>
            <label>Created</label>
            <p>{new Date(contract.createdAt).toLocaleString()}</p>
          </div>
          <div>
            <label>Updated</label>
            <p>{new Date(contract.updatedAt).toLocaleString()}</p>
          </div>
        </div>

        <h2>Contract Fields</h2>
        <div className="field-list">
          {contract.fieldValues.map(fv => (
            <div key={fv.id} className="form-group">
              <label>{fv.label} ({fv.fieldType})</label>
              {fv.fieldType === 'CHECKBOX' ? (
                <input type="checkbox" checked={fv.value === 'true'} disabled style={{ width: 'auto' }} />
              ) : (
                <input type="text" value={fv.value || '-'} disabled />
              )}
            </div>
          ))}
        </div>

        {!isReadOnly && contract.allowedTransitions && contract.allowedTransitions.length > 0 && (
          <div style={{ marginTop: '1.5rem' }}>
            <h2>Actions</h2>
            <div className="flex-row">
              {contract.allowedTransitions.map(status => {
                const action = STATUS_ACTIONS[status]
                return (
                  <button
                    key={status}
                    className={action.className}
                    onClick={() => handleTransition(status)}
                    disabled={transitioning}
                  >
                    {action.label}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {isReadOnly && (
          <div style={{ marginTop: '1.5rem', padding: '1rem', background: '#f8f9fa', borderRadius: '6px' }}>
            <p>This contract is {contract.status.toLowerCase()} and cannot be modified.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ContractDetail

