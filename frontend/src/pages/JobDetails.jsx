import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'
import { useAuth } from '../state/AuthContext.jsx'

export default function JobDetails() {
  const { id } = useParams()
  const [job, setJob] = useState(null)
  const [file, setFile] = useState(null)
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    (async () => {
      const { data } = await api.get(`/jobs/${id}`)
      setJob(data)
    })()
  }, [id])

  const apply = async (e) => {
    e.preventDefault()
    if (!file) return alert('Please choose a resume file')
    setLoading(true)
    try {
      const form = new FormData()
      form.append('resume', file)
      await api.post(`/applications/${id}`, form, { headers: { 'Content-Type': 'multipart/form-data' } })
      alert('Application submitted!')
    } catch (e) {
      alert(e.response?.data?.message || e.message)
    } finally { setLoading(false) }
  }

  if (!job) return null
  return (
    <div className="space-y-4">
      <div className="card">
        <h1 className="text-2xl font-semibold">{job.title}</h1>
        <p className="text-gray-700">{job.company} • {job.location} • <span className="uppercase">{job.type}</span></p>
        <p className="mt-3 whitespace-pre-line">{job.description}</p>
      </div>

      {user?.role === 'user' && (
        <form onSubmit={apply} className="card space-y-3">
          <div>
            <label className="label">Upload Resume (PDF/DOC)</label>
            <input className="input" type="file" accept=".pdf,.doc,.docx" onChange={e=>setFile(e.target.files[0])} />
          </div>
          <button disabled={loading} className="btn btn-primary">{loading ? 'Submitting...' : 'Apply'}</button>
        </form>
      )}
      {!user && <p className="text-sm">Please login as a user to apply.</p>}
    </div>
  )
}
