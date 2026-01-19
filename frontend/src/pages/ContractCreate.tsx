import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Blueprint } from '../types'
import { blueprintApi, contractApi } from '../services/api'

function ContractCreate() {
  const navigate = useNavigate()
  const [blueprints, setBlueprints] = useState<Blueprint[]>([])
  const [selectedBlueprint, setSelectedBlueprint] = useState<Blueprint | null>(null)
  const [name, setName] = useState('')
  const [fieldValues, setFieldValues] = useState<Record<string, string>>({})
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const fetchBlueprints = async () => {
      try {
        const data = await blueprintApi.getAll()
        setBlueprints(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch blueprints')
      } finally {
        setLoading(false)
      }
    }
    fetchBlueprints()
  }, [])

  const handleBlueprintChange = (blueprintId: string) => {
    const bp = blueprints.find(b => b.id === blueprintId)
    setSelectedBlueprint(bp || null)
    setFieldValues({})
  }

  const handleFieldChange = (fieldId: string, value: string) => {
    setFieldValues(prev => ({ ...prev, [fieldId]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim()) {
      setError('Contract name is required')
      return
    }

    if (!selectedBlueprint) {
      setError('Please select a blueprint')
      return
    }

    const values = selectedBlueprint.fields.map(field => ({
      blueprintFieldId: field.id,
      value: fieldValues[field.id] || ''
    }))

    try {
      setSubmitting(true)
      await contractApi.create({
        name,
        blueprintId: selectedBlueprint.id,
        fieldValues: values
      })
      navigate('/')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create contract')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <div className="card">Loading...</div>

  return (
    <div>
      <h1>Create Contract</h1>

      {error && <div className="error">{error}</div>}

      {blueprints.length === 0 ? (
        <div className="card empty-state">
          <p>No blueprints available. Create a blueprint first.</p>
          <button onClick={() => navigate('/blueprints/new')}>Create Blueprint</button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="card">
          <div className="form-group">
            <label>Contract Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Enter contract name"
            />
          </div>

          <div className="form-group">
            <label>Select Blueprint</label>
            <select
              value={selectedBlueprint?.id || ''}
              onChange={e => handleBlueprintChange(e.target.value)}
            >
              <option value="">Choose a blueprint</option>
              {blueprints.map(bp => (
                <option key={bp.id} value={bp.id}>{bp.name}</option>
              ))}
            </select>
          </div>

          {selectedBlueprint && (
            <div className="form-group">
              <label>Contract Fields</label>
              <div className="field-list">
                {selectedBlueprint.fields.map(field => (
                  <div key={field.id} className="form-group">
                    <label>{field.label} ({field.type})</label>
                    {field.type === 'CHECKBOX' ? (
                      <input
                        type="checkbox"
                        checked={fieldValues[field.id] === 'true'}
                        onChange={e => handleFieldChange(field.id, e.target.checked ? 'true' : 'false')}
                        style={{ width: 'auto' }}
                      />
                    ) : field.type === 'DATE' ? (
                      <input
                        type="date"
                        value={fieldValues[field.id] || ''}
                        onChange={e => handleFieldChange(field.id, e.target.value)}
                      />
                    ) : field.type === 'SIGNATURE' ? (
                      <input
                        type="text"
                        value={fieldValues[field.id] || ''}
                        onChange={e => handleFieldChange(field.id, e.target.value)}
                        placeholder="Type signature"
                      />
                    ) : (
                      <input
                        type="text"
                        value={fieldValues[field.id] || ''}
                        onChange={e => handleFieldChange(field.id, e.target.value)}
                        placeholder={`Enter ${field.label.toLowerCase()}`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex-row">
            <button type="submit" disabled={submitting}>
              {submitting ? 'Creating...' : 'Create Contract'}
            </button>
            <button type="button" className="secondary" onClick={() => navigate('/')}>
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

export default ContractCreate

