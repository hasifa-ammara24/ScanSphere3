import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome, {user?.name || user?.email}!
          </h1>
          <p className="text-gray-600">Manage your health reports and access AI-powered insights</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Link
            to="/upload"
            className="card hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="text-4xl mb-4">📤</div>
            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600">
              Upload Report
            </h3>
            <p className="text-gray-600">
              Upload medical scans and reports for AI analysis
            </p>
          </Link>

          <Link
            to="/history"
            className="card hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600">
              Report History
            </h3>
            <p className="text-gray-600">
              View and compare your past medical reports
            </p>
          </Link>

          <Link
            to="/medicine-verification"
            className="card hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="text-4xl mb-4">💊</div>
            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600">
              Medicine Verification
            </h3>
            <p className="text-gray-600">
              Verify your medications against symptoms
            </p>
          </Link>

          <Link
            to="/hospitals"
            className="card hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="text-4xl mb-4">🏥</div>
            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600">
              Nearby Hospitals
            </h3>
            <p className="text-gray-600">
              Find hospitals and emergency services nearby
            </p>
          </Link>

          {user?.role === 'doctor' && (
            <Link
              to="/doctor"
              className="card hover:shadow-lg transition-shadow cursor-pointer group"
            >
              <div className="text-4xl mb-4">👨‍⚕️</div>
              <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600">
                Doctor Panel
              </h3>
              <p className="text-gray-600">
                Access patient reports and add notes
              </p>
            </Link>
          )}

          <Link
            to="/assistant"
            className="card hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600">
              AI Assistant
            </h3>
            <p className="text-gray-600">
              Chat with AI for health questions and report explanations
            </p>
          </Link>

          <Link
            to="/profile"
            className="card hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="text-4xl mb-4">👤</div>
            <h3 className="text-xl font-semibold mb-2 group-hover:text-primary-600">
              Profile Settings
            </h3>
            <p className="text-gray-600">
              Manage your account and preferences
            </p>
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="card">
          <h2 className="text-xl font-semibold mb-4">Quick Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-primary-50 rounded-lg">
              <p className="text-3xl font-bold text-primary-600">0</p>
              <p className="text-sm text-gray-600 mt-1">Total Reports</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-3xl font-bold text-green-600">0</p>
              <p className="text-sm text-gray-600 mt-1">Verified Medicines</p>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <p className="text-3xl font-bold text-yellow-600">0</p>
              <p className="text-sm text-gray-600 mt-1">Active Alerts</p>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Dashboard

