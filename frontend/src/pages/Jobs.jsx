import { useEffect, useState } from 'react'
import api from '../services/api'
import JobCard from '../components/JobCard.jsx'
import Filters from '../components/Filters.jsx'

export default function Jobs() {
  const [jobs, setJobs] = useState([])
  const [meta, setMeta] = useState({ page: 1, pages: 1 })
  const [filters, setFilters] = useState({})

  const load = async (page = 1) => {
    const params = new URLSearchParams({ page, limit: 8, ...filters }).toString()
    const { data } = await api.get(`/jobs?${params}`)
    setJobs(data.items); setMeta({ page: data.page, pages: data.pages })
  }

  useEffect(() => { load(1) }, [filters])

  return (
    <div className="space-y-4">
      <Filters onChange={setFilters} />
      <div className="grid md:grid-cols-2 gap-4">
        {jobs.map(j => <JobCard key={j._id} job={j} />)}
      </div>
      <div className="flex gap-2">
        <button disabled={meta.page<=1} className="btn" onClick={()=>load(meta.page-1)}>Prev</button>
        <button disabled={meta.page>=meta.pages} className="btn" onClick={()=>load(meta.page+1)}>Next</button>
      </div>
    </div>
  )
}
