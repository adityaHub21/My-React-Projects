import { useState } from 'react'
import './App.css'
import AddEmployee from './components/AddEmployee'
import ShowEmployee from './components/ShowEmployee'
import UpdateEmployee from './components/UpdateEmployee'

function App() {
  const [count, setCount] = useState(0)
  const [theme, setTheme] = useState('theme-light')
  const [activeSection, setActiveSection] = useState('add')

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'theme-light' ? 'theme-dark' : 'theme-light'))
  }

  const handleNavClick = (section) => {
    setActiveSection(section)
  }

  return (
    <div className={`app-shell ${theme}`}>
      <header className="app-header">
        <div className="brand">
          <span className="brand-mark">EMS</span>
          <div>
            <h1>Employee Management System</h1>
            <p>Clean, responsive UI for employee records and fast actions.</p>
          </div>
        </div>

        <div className="header-actions">
          <nav className="app-nav">
            <button
              className={`nav-btn ${activeSection === 'add' ? 'active' : ''}`}
              onClick={() => handleNavClick('add')}
            >
              Add
            </button>
            <button
              className={`nav-btn ${activeSection === 'update' ? 'active' : ''}`}
              onClick={() => handleNavClick('update')}
            >
              Update
            </button>
            <button
              className={`nav-btn ${activeSection === 'employees' ? 'active' : ''}`}
              onClick={() => handleNavClick('employees')}
            >
              Employees
            </button>
          </nav>

          <button className="theme-toggle" onClick={toggleTheme}>
            {theme === 'theme-light' ? 'Dark Mode' : 'Light Mode'}
          </button>
        </div>
      </header>

      <main className="app-main">
        <section className="hero-card">
          <div className="hero-content">
            <h2>Organize your workforce with confidence</h2>
            <p>
              Add, update, and review employee records in one polished dashboard.
              The interface is responsive and built for quick team management.
            </p>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-value">{count}</span>
              <span className="stat-label">Recent changes</span>
            </div>
          </div>
        </section>

        <div className="sections-container">
          {activeSection === 'add' && (
            <section className="section-fade">
              <div className="card">
                <AddEmployee setAdd={(v) => setCount(count + v)} />
              </div>
            </section>
          )}

          {activeSection === 'update' && (
            <section className="section-fade">
              <div className="card">
                <UpdateEmployee setRefresh={() => setCount(count + 1)} />
              </div>
            </section>
          )}

          {activeSection === 'employees' && (
            <section className="section-fade">
              <div className="card">
                <ShowEmployee refresh={count} setRefresh={setCount} />
              </div>
            </section>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
