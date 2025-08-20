import { useState } from 'react'
import api from '../services/api'

export default function JobForm({ onCreated }) {
  const [form, setForm] = useState({ title: '', company: '', type: 'full-time', location: '', description: '' })
  const [loading, setLoading] = useState(false)
  const handle = e => setForm({ ...form, [e.target.name]: e.target.value })

  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await api.post('/jobs', form)
      onCreated?.(data)
      setForm({ title: '', company: '', type: 'full-time', location: '', description: '' })
    } catch (e) {
      alert(e.response?.data?.message || e.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={submit} className="card space-y-3">
      <div>
        <label className="label">Title</label>
        <input className="input" name="title" value={form.title} onChange={handle} required />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="label">Company</label>
          <input className="input" name="company" value={form.company} onChange={handle} required />
        </div>
        <div>
          <label className="label">Type</label>
          <select className="input" name="type" value={form.type} onChange={handle}>
            <option>full-time</option>
            <option>part-time</option>
            <option>contract</option>
            <option>internship</option>
            <option>remote</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <label className="label">Location</label>
          <input className="input" name="location" value={form.location} onChange={handle} required />
        </div>
      </div>
      <div>
        <label className="label">Description</label>
        <textarea className="input" name="description" rows="4" value={form.description} onChange={handle} required />
      </div>
      <button disabled={loading} className="btn btn-primary">{loading ? 'Creating...' : 'Create Job'}</button>
    </form>
  )
}
