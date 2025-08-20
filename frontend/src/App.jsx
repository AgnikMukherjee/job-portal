import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Jobs from './pages/Jobs.jsx'
import JobDetails from './pages/JobDetails.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import { useAuth } from './state/AuthContext.jsx'

const PrivateAdmin = ({ children }) => {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (user.role !== 'admin') return <Navigate to="/" />;
  return children;
};

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="container py-6">
        <Routes>
          <Route path="/" element={<Jobs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/admin" element={
            <PrivateAdmin>
              <AdminDashboard />
            </PrivateAdmin>
          } />
        </Routes>
      </div>
    </div>
  )
}
