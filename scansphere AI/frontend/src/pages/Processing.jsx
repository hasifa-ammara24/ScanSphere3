import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Processing() {
  const [progress, setProgress] = useState(0)
  const [currentStep, setCurrentStep] = useState(0)
  const navigate = useNavigate()
  const location = useLocation()
  const reportId = location.state?.reportId

  const steps = [
    'Uploading files...',
    'Extracting text (OCR)...',
    'Analyzing images...',
    'Running AI models...',
    'Generating recommendations...',
    'Finalizing report...',
  ]

  useEffect(() => {
    if (!reportId) {
      console.error('No reportId provided')
      navigate('/dashboard')
      return
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            navigate('/results', { state: { reportId } })
          }, 1000)
          return 100
        }
        return prev + 2
      })
    }, 100)

    const stepInterval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev >= steps.length - 1) {
          clearInterval(stepInterval)
          return prev
        }
        return prev + 1
      })
    }, 2000)

    return () => {
      clearInterval(interval)
      clearInterval(stepInterval)
    }
  }, [navigate, reportId])

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow flex items-center justify-center px-4">
        <div className="max-w-2xl w-full">
          <div className="card text-center">
            <div className="mb-8">
              <div className="inline-block animate-spin rounded-full h-16 w-16 border-4 border-primary-600 border-t-transparent mb-4"></div>
              <h2 className="text-2xl font-bold mb-4">Processing Your Report</h2>
              <p className="text-gray-600 mb-6">
                Our AI is analyzing your medical data...
              </p>
            </div>

            <div className="mb-6">
              <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                <div
                  className="bg-primary-600 h-4 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <p className="text-sm text-gray-600">{progress}% Complete</p>
            </div>

            <div className="space-y-3 text-left">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className={`flex items-center p-3 rounded-lg ${
                    idx <= currentStep
                      ? 'bg-primary-50 text-primary-700'
                      : 'bg-gray-50 text-gray-400'
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full mr-3 flex items-center justify-center ${
                      idx < currentStep
                        ? 'bg-green-500 text-white'
                        : idx === currentStep
                        ? 'bg-primary-600 text-white animate-pulse'
                        : 'bg-gray-300'
                    }`}
                  >
                    {idx < currentStep ? '✓' : idx + 1}
                  </div>
                  <span className="font-medium">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default Processing

