import { Link } from 'react-router-dom'

export default function JobCard({ job }) {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">{job.title}</h3>
        <span className="text-sm px-2 py-1 rounded-full bg-gray-100">{job.type}</span>
      </div>
      <p className="text-sm text-gray-700 mt-1">{job.company} • {job.location}</p>
      <p className="text-gray-600 mt-2 line-clamp-2">{job.description}</p>
      <div className="mt-3">
        <Link to={`/jobs/${job._id}`} className="btn btn-primary">View</Link>
      </div>
    </div>
  )
}
