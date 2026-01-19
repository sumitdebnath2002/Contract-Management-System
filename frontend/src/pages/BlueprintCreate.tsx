import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FieldType } from '../types'
import { blueprintApi } from '../services/api'

interface FieldInput {
  type: FieldType
  label: string
  x: number
  y: number
}

function BlueprintCreate() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [fields, setFields] = useState<FieldInput[]>([])
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const addField = () => {
    setFields([...fields, { type: 'TEXT', label: '', x: 0, y: fields.length }])
  }

  const updateField = (index: number, updates: Partial<FieldInput>) => {
    const updated = [...fields]
    updated[index] = { ...updated[index], ...updates }
    setFields(updated)
  }

  const removeField = (index: number) => {
    setFields(fields.filter((_, i) => i !== index))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name.trim()) {
      setError('Name is required')
      return
    }

    if (fields.length === 0) {
      setError('At least one field is required')
      return
    }

    for (const field of fields) {
      if (!field.label.trim()) {
        setError('All fields must have a label')
        return
      }
    }

    try {
      setSubmitting(true)
      await blueprintApi.create({ name, description, fields })
      navigate('/blueprints')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create blueprint')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div>
      <h1>Create Blueprint</h1>

      {error && <div className="error">{error}</div>}

      <form onSubmit={handleSubmit} className="card">
        <div className="form-group">
          <label>Blueprint Name</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Enter blueprint name"
          />
        </div>

        <div className="form-group">
          <label>Description (optional)</label>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Enter description"
            rows={2}
          />
        </div>

        <div className="form-group">
          <div className="flex-between">
            <label>Fields</label>
            <button type="button" onClick={addField}>Add Field</button>
          </div>

          <div className="field-list">
            {fields.length === 0 && (
              <p style={{ color: '#888' }}>No fields added yet</p>
            )}
            {fields.map((field, index) => (
              <div key={index} className="field-item">
                <select
                  value={field.type}
                  onChange={e => updateField(index, { type: e.target.value as FieldType })}
                  style={{ width: '150px' }}
                >
                  <option value="TEXT">Text</option>
                  <option value="DATE">Date</option>
                  <option value="SIGNATURE">Signature</option>
                  <option value="CHECKBOX">Checkbox</option>
                </select>
                <input
                  type="text"
                  value={field.label}
                  onChange={e => updateField(index, { label: e.target.value })}
                  placeholder="Field label"
                  style={{ flex: 1 }}
                />
                <input
                  type="number"
                  value={field.x}
                  onChange={e => updateField(index, { x: parseInt(e.target.value) || 0 })}
                  placeholder="X"
                  style={{ width: '60px' }}
                />
                <input
                  type="number"
                  value={field.y}
                  onChange={e => updateField(index, { y: parseInt(e.target.value) || 0 })}
                  placeholder="Y"
                  style={{ width: '60px' }}
                />
                <button type="button" className="danger" onClick={() => removeField(index)}>
                  Remove
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="flex-row">
          <button type="submit" disabled={submitting}>
            {submitting ? 'Creating...' : 'Create Blueprint'}
          </button>
          <button type="button" className="secondary" onClick={() => navigate('/blueprints')}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

export default BlueprintCreate

