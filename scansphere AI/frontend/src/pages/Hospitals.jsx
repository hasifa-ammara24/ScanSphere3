import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { hospitalAPI } from '../utils/api'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import HospitalMap from '../components/HospitalMap'

function Hospitals() {
  const [hospitals, setHospitals] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        // Try to get user's location
        if (navigator.geolocation) {
          navigator.geolocation.getCurrentPosition(
            async (position) => {
              const { latitude, longitude } = position.coords
              const data = await hospitalAPI.getNearby(latitude, longitude)
              setHospitals(data.hospitals || [])
              setLoading(false)
            },
            async () => {
              // Fallback to all hospitals if location denied
              const data = await hospitalAPI.getAll()
              setHospitals(data.hospitals || [])
              setLoading(false)
            }
          )
        } else {
          const data = await hospitalAPI.getAll()
          setHospitals(data.hospitals || [])
          setLoading(false)
        }
      } catch (error) {
        toast.error('Failed to load hospitals')
        setLoading(false)
      }
    }

    fetchHospitals()
  }, [])

  const handleEmergency = async () => {
    if (window.confirm('Send emergency notification to nearby hospitals?')) {
      try {
        await hospitalAPI.notifyEmergency({
          message: 'Emergency medical assistance required',
        })
        toast.success('Emergency notification sent!')
      } catch (error) {
        toast.error('Failed to send emergency notification')
      }
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Nearby Hospitals</h1>
          <button
            onClick={handleEmergency}
            className="btn-primary bg-red-600 hover:bg-red-700"
          >
            🚨 Emergency Alert
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div>
          </div>
        ) : (
          <HospitalMap hospitals={hospitals} />
        )}
      </main>
      <Footer />
    </div>
  )
}

export default Hospitals

