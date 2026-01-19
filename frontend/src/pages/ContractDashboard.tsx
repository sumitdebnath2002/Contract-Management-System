import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Contract } from '../types'
import { contractApi } from '../services/api'

function ContractDashboard() {
  const [contracts, setContracts] = useState<Contract[]>([])
  const [filter, setFilter] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchContracts = async () => {
    try {
      setLoading(true)
      const data = await contractApi.getAll(filter || undefined)
      setContracts(data)
      setError('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch contracts')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchContracts()
  }, [filter])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this contract?')) return
    try {
      await contractApi.delete(id)
      fetchContracts()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete contract')
    }
  }

  return (
    <div>
      <div className="flex-between">
        <h1>Contract Dashboard</h1>
        <Link to="/contracts/new">
          <button>New Contract</button>
        </Link>
      </div>

      <div className="tabs">
        <button
          className={`tab ${filter === '' ? 'active' : ''}`}
          onClick={() => setFilter('')}
        >
          All
        </button>
        <button
          className={`tab ${filter === 'active' ? 'active' : ''}`}
          onClick={() => setFilter('active')}
        >
          Active
        </button>
        <button
          className={`tab ${filter === 'pending' ? 'active' : ''}`}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
        <button
          className={`tab ${filter === 'signed' ? 'active' : ''}`}
          onClick={() => setFilter('signed')}
        >
          Signed
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="card">
        {loading ? (
          <div>Loading...</div>
        ) : contracts.length === 0 ? (
          <div className="empty-state">
            <p>No contracts found. Create your first contract to get started.</p>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Contract Name</th>
                <th>Blueprint</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {contracts.map(contract => (
                <tr key={contract.id}>
                  <td>{contract.name}</td>
                  <td>{contract.blueprintName}</td>
                  <td>
                    <span className={`status-badge status-${contract.status}`}>
                      {contract.status}
                    </span>
                  </td>
                  <td>{new Date(contract.createdAt).toLocaleDateString()}</td>
                  <td>
                    <Link to={`/contracts/${contract.id}`}>
                      <button>View</button>
                    </Link>
                    <button className="danger" onClick={() => handleDelete(contract.id)}>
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

export default ContractDashboard

