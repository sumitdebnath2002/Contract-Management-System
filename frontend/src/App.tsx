import { Routes, Route, NavLink } from 'react-router-dom'
import BlueprintList from './pages/BlueprintList'
import BlueprintCreate from './pages/BlueprintCreate'
import ContractDashboard from './pages/ContractDashboard'
import ContractCreate from './pages/ContractCreate'
import ContractDetail from './pages/ContractDetail'

function App() {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/blueprints" className={({ isActive }) => isActive ? 'active' : ''}>
              Blueprints
            </NavLink>
          </li>
          <li>
            <NavLink to="/contracts/new" className={({ isActive }) => isActive ? 'active' : ''}>
              New Contract
            </NavLink>
          </li>
        </ul>
      </nav>
      <div className="app">
        <Routes>
          <Route path="/" element={<ContractDashboard />} />
          <Route path="/blueprints" element={<BlueprintList />} />
          <Route path="/blueprints/new" element={<BlueprintCreate />} />
          <Route path="/contracts/new" element={<ContractCreate />} />
          <Route path="/contracts/:id" element={<ContractDetail />} />
        </Routes>
      </div>
    </div>
  )
}

export default App

