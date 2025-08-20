import { useEffect, useState } from 'react'
import api from '../services/api'
import JobForm from '../components/JobForm.jsx'

export default function AdminDashboard() {
  const [jobs, setJobs] = useState([])
  const [selected, setSelected] = useState(null)
  const [applications, setApplications] = useState([])

  const loadJobs = async () => {
    const { data } = await api.get('/jobs?limit=50')
    setJobs(data.items)
  }

  const loadApplications = async (jobId) => {
    const { data } = await api.get(`/jobs/${jobId}/applications`)
    setApplications(data)
  }

  useEffect(() => { loadJobs() }, [])

  const del = async (id) => {
    if (!confirm('Delete this job?')) return
    await api.delete(`/jobs/${id}`)
    setApplications([]); setSelected(null)
    loadJobs()
  }

  const update = async (job) => {
    const title = prompt('Edit title', job.title)
    if (!title) return
    const { data } = await api.put(`/jobs/${job._id}`, { ...job, title })
    setJobs(jobs.map(j => j._id === job._id ? data : j))
  }

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-4">
        <JobForm onCreated={() => loadJobs()} />
        <div className="card">
          <h2 className="text-lg font-semibold mb-3">Jobs</h2>
          <ul className="space-y-2">
            {jobs.map(j => (
              <li key={j._id} className="flex items-center justify-between">
                <button className="text-left" onClick={()=>{setSelected(j); loadApplications(j._id)}}>
                  <div className="font-medium">{j.title}</div>
                  <div className="text-sm text-gray-600">{j.company} • {j.location}</div>
                </button>
                <div className="flex gap-2">
                  <button className="btn" onClick={()=>update(j)}>Edit</button>
                  <button className="btn" onClick={()=>del(j._id)}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="space-y-4">
        <div className="card">
          <h2 className="text-lg font-semibold mb-3">Applications {selected && `for "${selected.title}"`}</h2>
          {!selected && <p className="text-sm text-gray-600">Select a job to view applications.</p>}
          <ul className="space-y-3">
            {applications.map(a => (
              <li key={a._id} className="border rounded-lg p-3">
                <div className="font-medium">{a.user?.name} — {a.user?.email}</div>
                <a className="text-blue-600" href={`${import.meta.env.VITE_API_URL?.replace('/api','')}/${a.resumePath}`} target="_blank">View Resume</a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
