import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { reportAPI } from '../utils/api'
import { startVoiceInput, speakText } from '../utils/voiceAssistant'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import UploadCard from '../components/UploadCard'

function UploadReport() {
  const [scanFile, setScanFile] = useState(null)
  const [reportFile, setReportFile] = useState(null)
  const [symptoms, setSymptoms] = useState('')
  const [medicines, setMedicines] = useState('')
  const [loading, setLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const navigate = useNavigate()

  const handleVoiceInput = async () => {
    setIsListening(true)
    try {
      const transcript = await startVoiceInput()
      setSymptoms(transcript)
      toast.success('Voice input captured!')
    } catch (error) {
      toast.error('Voice input failed: ' + error.message)
    } finally {
      setIsListening(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!scanFile && !reportFile) {
      toast.error('Please upload at least one file')
      return
    }

    setLoading(true)
    try {
      const formData = new FormData()
      if (scanFile) formData.append('scan_image', scanFile)
      if (reportFile) formData.append('report_pdf', reportFile)
      formData.append('symptoms', symptoms)
      formData.append('medicines', medicines)

      const result = await reportAPI.upload(formData)
      
      // Check if result has report_id
      if (!result || !result.report_id) {
        toast.error('Upload failed: No report ID returned')
        setLoading(false)
        return
      }
      
      toast.success('Report uploaded successfully! Processing...')
      navigate('/processing', { state: { reportId: result.report_id } })
    } catch (error) {
      console.error('Upload error:', error)
      toast.error(error?.message || error?.error || 'Upload failed')
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Upload Medical Report</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          <UploadCard
            title="Upload Scan/Image"
            onFileSelect={setScanFile}
          />
          {scanFile && (
            <div className="text-sm text-green-600">
              Selected: {scanFile.name}
            </div>
          )}

          <UploadCard
            title="Upload Report PDF (Optional)"
            onFileSelect={setReportFile}
          />
          {reportFile && (
            <div className="text-sm text-green-600">
              Selected: {reportFile.name}
            </div>
          )}

          <div className="card">
            <h3 className="text-xl font-semibold mb-4">Additional Information</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Symptoms
              </label>
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                className="input-field"
                rows="4"
                placeholder="Describe your symptoms..."
              />
              <button
                type="button"
                onClick={handleVoiceInput}
                disabled={isListening}
                className="mt-2 btn-secondary text-sm"
              >
                {isListening ? 'Listening...' : '🎤 Voice Input'}
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Medications
              </label>
              <textarea
                value={medicines}
                onChange={(e) => setMedicines(e.target.value)}
                className="input-field"
                rows="3"
                placeholder="List your current medications..."
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full text-lg py-3"
          >
            {loading ? 'Uploading...' : 'Upload & Analyze'}
          </button>
        </form>
      </main>
      <Footer />
    </div>
  )
}

export default UploadReport

