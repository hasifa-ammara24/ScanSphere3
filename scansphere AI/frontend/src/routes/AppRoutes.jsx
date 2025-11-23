import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Home from '../pages/Home'
import Login from '../pages/Login'
import Dashboard from '../pages/Dashboard'
import UploadReport from '../pages/UploadReport'
import Processing from '../pages/Processing'
import AIResultDashboard from '../pages/AIResultDashboard'
import History from '../pages/History'
import Hospitals from '../pages/Hospitals'
import MedicineVerification from '../pages/MedicineVerification'
import DoctorPanel from '../pages/DoctorPanel'
import Profile from '../pages/Profile'
import AIAssistant from '../pages/AIAssistant'

function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" />
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Login isRegister />} />
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/upload"
        element={
          <PrivateRoute>
            <UploadReport />
          </PrivateRoute>
        }
      />
      <Route
        path="/processing"
        element={
          <PrivateRoute>
            <Processing />
          </PrivateRoute>
        }
      />
      <Route
        path="/results"
        element={
          <PrivateRoute>
            <AIResultDashboard />
          </PrivateRoute>
        }
      />
      <Route
        path="/history"
        element={
          <PrivateRoute>
            <History />
          </PrivateRoute>
        }
      />
      <Route
        path="/hospitals"
        element={
          <PrivateRoute>
            <Hospitals />
          </PrivateRoute>
        }
      />
      <Route
        path="/medicine-verification"
        element={
          <PrivateRoute>
            <MedicineVerification />
          </PrivateRoute>
        }
      />
      <Route
        path="/doctor"
        element={
          <PrivateRoute>
            <DoctorPanel />
          </PrivateRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        }
      />
      <Route
        path="/assistant"
        element={
          <PrivateRoute>
            <AIAssistant />
          </PrivateRoute>
        }
      />
    </Routes>
  )
}

export default AppRoutes

