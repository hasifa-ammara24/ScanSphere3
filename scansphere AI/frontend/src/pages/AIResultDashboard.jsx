import { useState, useEffect } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { reportAPI } from '../utils/api'
import { shareReport } from '../utils/qrGenerator'
import { QRCodeSVG } from 'qrcode.react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import SeverityMeter from '../components/SeverityMeter'
import ComparisonChart from '../components/ComparisonChart'
import MedicineVerifier from '../components/MedicineVerifier'

function AIResultDashboard() {
  const [report, setReport] = useState(null)
  const [previousReport, setPreviousReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const reportId = location.state?.reportId || searchParams.get('reportId')

  useEffect(() => {
    const fetchReport = async () => {
      if (!reportId) {
        toast.error('No report ID provided')
        setLoading(false)
        return
      }

      try {
        const data = await reportAPI.getById(reportId)
        
        // Check if data is valid
        if (!data || data.message) {
          toast.error(data?.message || 'Report not found')
          setLoading(false)
          return
        }
        
        setReport(data)
        
        // Fetch previous report for comparison
        if (data.previous_report_id) {
          try {
            const prevData = await reportAPI.getById(data.previous_report_id)
            if (prevData && !prevData.message) {
              setPreviousReport(prevData)
            }
          } catch (error) {
            console.error('Failed to fetch previous report:', error)
          }
        }
      } catch (error) {
        console.error('Error fetching report:', error)
        toast.error(error?.message || 'Failed to load report')
        setLoading(false)
      } finally {
        setLoading(false)
      }
    }

    fetchReport()
  }, [reportId])

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary-600 border-t-transparent"></div>
        </main>
        <Footer />
      </div>
    )
  }

  if (!report) {
    return (
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow flex items-center justify-center px-4">
          <div className="text-center">
            <p className="text-gray-500 text-lg mb-4">Report not found</p>
            <button
              onClick={() => window.location.href = '/dashboard'}
              className="btn-primary"
            >
              Go to Dashboard
            </button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">AI Analysis Results</h1>
          <p className="text-gray-600">
            Report generated on {report.upload_date ? new Date(report.upload_date).toLocaleDateString() : 'N/A'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Severity Score */}
            {report.severity_score !== undefined && (
              <div className="card">
                <h2 className="text-xl font-semibold mb-4">Severity Assessment</h2>
                <SeverityMeter score={report.severity_score} />
                {report.confidence && (
                  <p className="text-sm text-gray-600 mt-2">
                    Confidence: {(report.confidence * 100).toFixed(1)}%
                  </p>
                )}
              </div>
            )}

            {/* Detected Diseases */}
            {report.detected_diseases && Array.isArray(report.detected_diseases) && report.detected_diseases.length > 0 && (
              <div className="card">
                <h2 className="text-xl font-semibold mb-4">Detected Conditions</h2>
                <div className="space-y-3">
                  {report.detected_diseases.map((disease, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-primary-50 rounded-lg border border-primary-200"
                    >
                      <h3 className="font-semibold text-primary-900">
                        {typeof disease === 'object' ? (disease.name || disease) : disease}
                      </h3>
                      {typeof disease === 'object' && disease.description && (
                        <p className="text-sm text-gray-600 mt-1">{disease.description}</p>
                      )}
                      {typeof disease === 'object' && disease.confidence && (
                        <p className="text-xs text-gray-500 mt-2">
                          Confidence: {(disease.confidence * 100).toFixed(1)}%
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Show message if no diseases detected */}
            {(!report.detected_diseases || (Array.isArray(report.detected_diseases) && report.detected_diseases.length === 0)) && (
              <div className="card">
                <h2 className="text-xl font-semibold mb-4">Detected Conditions</h2>
                <p className="text-gray-500">No conditions detected. Report is still processing or analysis is complete.</p>
              </div>
            )}

            {/* Recommendations */}
            {report.recommendations && Array.isArray(report.recommendations) && report.recommendations.length > 0 && (
              <div className="card">
                <h2 className="text-xl font-semibold mb-4">Recommendations</h2>
                <div className="space-y-2">
                  {report.recommendations.map((rec, idx) => (
                    <div key={idx} className="flex items-start">
                      <span className="text-primary-600 mr-2">•</span>
                      <p className="text-gray-700">{rec}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Show message if processing */}
            {report.status === 'processing' && (
              <div className="card">
                <h2 className="text-xl font-semibold mb-4">Processing Status</h2>
                <p className="text-gray-600">Your report is still being processed. Please check back in a few moments.</p>
              </div>
            )}

            {/* Comparison Chart */}
            <ComparisonChart
              currentReport={report}
              previousReport={previousReport}
            />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* QR Code */}
            <div className="card text-center">
              <h3 className="text-lg font-semibold mb-4">Share Report</h3>
              <div className="flex justify-center mb-4">
                {report._id && (
                  <QRCodeSVG value={JSON.stringify({ reportId: report._id })} size={200} />
                )}
              </div>
              <button
                onClick={() => report._id && shareReport(report._id)}
                className="btn-primary w-full text-sm"
                disabled={!report._id}
              >
                Share Report
              </button>
            </div>

            {/* Medicine Verification */}
            {report.medicines && (
              <MedicineVerifier
                medicines={report.medicines}
                verificationResult={report.medicine_verification}
              />
            )}

            {/* Next Steps */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Suggested Next Steps</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">1.</span>
                  <span>Consult with a healthcare professional</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">2.</span>
                  <span>Follow recommended lifestyle changes</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary-600 mr-2">3.</span>
                  <span>Schedule follow-up appointments</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default AIResultDashboard

