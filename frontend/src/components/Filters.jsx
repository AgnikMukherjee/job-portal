import { useState } from 'react'

export default function Filters({ onChange }) {
  const [filters, setFilters] = useState({ type: '', company: '', location: '', q: '' })
  const apply = () => onChange(filters)

  return (
    <div className="card grid grid-cols-1 md:grid-cols-5 gap-3 items-end">
      <div>
        <label className="label">Search</label>
        <input className="input" placeholder="Title or company" value={filters.q} onChange={e=>setFilters({...filters, q:e.target.value})} />
      </div>
      <div>
        <label className="label">Type</label>
        <select className="input" value={filters.type} onChange={e=>setFilters({...filters, type:e.target.value})}>
          <option value="">Any</option>
          <option>full-time</option>
          <option>part-time</option>
          <option>contract</option>
          <option>internship</option>
          <option>remote</option>
        </select>
      </div>
      <div>
        <label className="label">Company</label>
        <input className="input" value={filters.company} onChange={e=>setFilters({...filters, company:e.target.value})} />
      </div>
      <div>
        <label className="label">Location</label>
        <input className="input" value={filters.location} onChange={e=>setFilters({...filters, location:e.target.value})} />
      </div>
      <button className="btn btn-primary" onClick={apply}>Apply</button>
    </div>
  )
}
