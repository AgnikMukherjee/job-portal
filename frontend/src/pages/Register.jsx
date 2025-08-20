import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useAuth } from '../state/AuthContext.jsx'

export default function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('user')
  const [loading, setLoading] = useState(false)
  const { setUser, setToken } = useAuth()
  const nav = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/auth/register', { name, email, password, role })
      setUser(data.user); setToken(data.token)
      nav('/')
    } catch (e) {
      alert(e.response?.data?.message || e.message)
    } finally { setLoading(false) }
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Register</h1>
      <form onSubmit={submit} className="card space-y-3">
        <div><label className="label">Name</label><input className="input" value={name} onChange={e=>setName(e.target.value)} required /></div>
        <div><label className="label">Email</label><input className="input" type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
        <div><label className="label">Password</label><input className="input" type="password" value={password} onChange={e=>setPassword(e.target.value)} required /></div>
        <div><label className="label">Role</label>
          <select className="input" value={role} onChange={e=>setRole(e.target.value)}>
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
        <button disabled={loading} className="btn btn-primary w-full">{loading ? 'Loading...' : 'Create account'}</button>
        <p className="text-sm">Have an account? <Link className="text-blue-600" to="/login">Login</Link></p>
      </form>
    </div>
  )
}
