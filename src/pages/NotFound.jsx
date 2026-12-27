import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'

function NotFound() {
  return (
    <main>
      <Header
        title="Page Not Found"
        subtitle="The page you requested does not exist."
      />

      <p>
        <Link to="/dashboard">Return to Dashboard</Link>
      </p>
    </main>
  )
}

export default NotFound