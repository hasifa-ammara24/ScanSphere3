import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { historyAPI } from '../utils/api'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ReportCard from '../components/ReportCard'

function History() {
  const [reports, setReports] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const data = await historyAPI.getAll()
        setReports(data.reports || [])
      } catch (error) {
        toast.error('Failed to load report history')
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [])

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Report History</h1>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div>
          </div>
        ) : reports.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reports.map((report) => (
              <ReportCard key={report._id} report={report} />
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <p className="text-gray-500 text-lg mb-4">No reports found</p>
            <a href="/upload" className="btn-primary inline-block">
              Upload Your First Report
            </a>
          </div>
        )}
      </main>
      <Footer />
    </div>
  )
}

export default History

