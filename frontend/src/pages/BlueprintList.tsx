import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Blueprint } from '../types'
import { blueprintApi } from '../services/api'

function BlueprintList() {
  const [blueprints, setBlueprints] = useState<Blueprint[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchBlueprints = async () => {
    try {
      setLoading(true)
      const data = await blueprintApi.getAll()
      setBlueprints(data)
      setError('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch blueprints')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBlueprints()
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this blueprint?')) return
    try {
      await blueprintApi.delete(id)
      fetchBlueprints()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete blueprint')
    }
  }

  if (loading) return <div className="card">Loading...</div>

  return (
    <div>
      <div className="flex-between">
        <h1>Blueprints</h1>
        <Link to="/blueprints/new">
          <button>Create Blueprint</button>
        </Link>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="card">
        {blueprints.length === 0 ? (
          <div className="empty-state">
            <p>No blueprints yet. Create your first blueprint to get started.</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Description</th>
                <th>Fields</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {blueprints.map(bp => (
                <tr key={bp.id}>
                  <td>{bp.name}</td>
                  <td>{bp.description || '-'}</td>
                  <td>{bp.fields.length} fields</td>
                  <td>{new Date(bp.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button className="danger" onClick={() => handleDelete(bp.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default BlueprintList

