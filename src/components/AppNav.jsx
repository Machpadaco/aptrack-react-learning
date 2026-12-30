import { useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import { getMe, logoutUser } from '../services/api.js'

function AppNav() {
  const [user, setUser] = useState(null)
  const [checking, setChecking] = useState(true)
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    let cancelled = false

    async function checkLogin() {
      try {
        const currentUser = await getMe()
        if (!cancelled) {
          setUser(currentUser)
        }
      } catch (err) {
        if (!cancelled) {
          setUser(null)
        }
      } finally {
        if (!cancelled) {
          setChecking(false)
        }
      }
    }

    checkLogin()

    return () => {
      cancelled = true
    }
  }, [location.pathname])

  async function handleLogout() {
    await logoutUser()
    setUser(null)
    navigate('/login')
  }

  function navClass({ isActive }) {
    return isActive ? 'nav-link active' : 'nav-link'
  }

  if (checking) {
    return (
      <nav className="app-nav">
        <NavLink to="/dashboard" className={navClass}>
          Dashboard
        </NavLink>
      </nav>
    )
  }

  return (
    <nav className="app-nav">
      <NavLink to="/dashboard" className={navClass}>
        Dashboard
      </NavLink>

      {user ? (
        <>
          <span className="nav-link">{user.name}</span>
          <button
            type="button"
            className="nav-link"
            onClick={handleLogout}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              font: 'inherit',
            }}
          >
            Logout
          </button>
        </>
      ) : (
        <>
          <NavLink to="/login" className={navClass}>
            Login
          </NavLink>
          <NavLink to="/register" className={navClass}>
            Register
          </NavLink>
        </>
      )}
    </nav>
  )
}

export default AppNav