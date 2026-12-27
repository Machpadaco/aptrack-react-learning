import { NavLink } from 'react-router-dom'

function AppNav() {
  return (
    <nav className="app-nav">
      <NavLink
        to="/dashboard"
        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
      >
        Dashboard
      </NavLink>
      <NavLink
        to="/login"
        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
      >
        Login
      </NavLink>
      <NavLink
        to="/register"
        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
      >
        Register
      </NavLink>
    </nav>
  )
}

export default AppNav