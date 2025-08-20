import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../state/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <nav className="bg-white shadow">
      <div className="container py-4 flex items-center justify-between">
        <Link to="/" className="font-bold text-xl">JobPortal</Link>
        <div className="flex items-center gap-3">
          {user?.role === 'admin' && <Link className="btn" to="/admin">Admin</Link>}
          {!user ? (
            <>
              <Link className="btn" to="/login">Login</Link>
              <Link className="btn btn-primary" to="/register">Register</Link>
            </>
          ) : (
            <button className="btn" onClick={() => { logout(); nav('/'); }}>Logout</button>
          )}
        </div>
      </div>
    </nav>
  )
}
