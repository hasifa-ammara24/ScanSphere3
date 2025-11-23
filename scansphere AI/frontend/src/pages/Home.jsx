import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                AI Medical Assistant
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-primary-100">
                Intelligent health monitoring and disease detection powered by AI
              </p>
              <div className="flex gap-4 justify-center">
                <Link to="/register" className="btn-primary bg-white text-primary-600 hover:bg-gray-100">
                  Get Started
                </Link>
                <Link to="/login" className="btn-secondary bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600">
                  Login
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-12">Key Features</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card text-center">
                <div className="text-4xl mb-4">🔍</div>
                <h3 className="text-xl font-semibold mb-2">Multi-Disease Detection</h3>
                <p className="text-gray-600">
                  Advanced AI models analyze medical scans and reports to detect multiple conditions
                </p>
              </div>
              <div className="card text-center">
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-xl font-semibold mb-2">Severity Scoring</h3>
                <p className="text-gray-600">
                  Get detailed severity assessments with confidence levels and recommendations
                </p>
              </div>
              <div className="card text-center">
                <div className="text-4xl mb-4">🏥</div>
                <h3 className="text-xl font-semibold mb-2">Emergency Alerts</h3>
                <p className="text-gray-600">
                  Automatic notifications to nearby hospitals for critical conditions
                </p>
              </div>
              <div className="card text-center">
                <div className="text-4xl mb-4">💊</div>
                <h3 className="text-xl font-semibold mb-2">Medicine Verification</h3>
                <p className="text-gray-600">
                  Verify medications against your symptoms and medical history
                </p>
              </div>
              <div className="card text-center">
                <div className="text-4xl mb-4">📱</div>
                <h3 className="text-xl font-semibold mb-2">QR Code Sharing</h3>
                <p className="text-gray-600">
                  Easily share medical reports with doctors via QR codes
                </p>
              </div>
              <div className="card text-center">
                <div className="text-4xl mb-4">🌐</div>
                <h3 className="text-xl font-semibold mb-2">Multi-Language</h3>
                <p className="text-gray-600">
                  Support for multiple languages and voice input/output
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}

export default Home

