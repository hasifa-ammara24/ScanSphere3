import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { doctorAPI } from '../utils/api'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ReportCard from '../components/ReportCard'

function DoctorPanel() {
  const [patients, setPatients] = useState([])
  const [selectedPatient, setSelectedPatient] = useState(null)
  const [reports, setReports] = useState([])
  const [selectedReport, setSelectedReport] = useState(null)
  const [note, setNote] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPatients = async () => {
      try {
        const data = await doctorAPI.getPatients()
        setPatients(data.patients || [])
      } catch (error) {
        toast.error('Failed to load patients')
      } finally {
        setLoading(false)
      }
    }

    fetchPatients()
  }, [])

  const handlePatientSelect = async (patientId) => {
    setSelectedPatient(patientId)
    try {
      const data = await doctorAPI.getPatientReports(patientId)
      setReports(data.reports || [])
    } catch (error) {
      toast.error('Failed to load patient reports')
    }
  }

  const handleAddNote = async () => {
    if (!note.trim()) {
      toast.error('Please enter a note')
      return
    }

    try {
      await doctorAPI.addNote(selectedPatient, selectedReport, note)
      toast.success('Note added successfully')
      setNote('')
    } catch (error) {
      toast.error('Failed to add note')
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Doctor Panel</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Patients List */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Patients</h2>
            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-4 border-primary-600 border-t-transparent"></div>
              </div>
            ) : patients.length > 0 ? (
              <div className="space-y-2">
                {patients.map((patient) => (
                  <button
                    key={patient._id}
                    onClick={() => handlePatientSelect(patient._id)}
                    className={`w-full text-left p-3 rounded-lg border transition-colors ${
                      selectedPatient === patient._id
                        ? 'bg-primary-50 border-primary-500'
                        : 'bg-gray-50 border-gray-200 hover:border-primary-300'
                    }`}
                  >
                    <p className="font-medium">{patient.name || patient.email}</p>
                    <p className="text-sm text-gray-600">{patient.email}</p>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No patients found</p>
            )}
          </div>

          {/* Reports List */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Patient Reports</h2>
            {selectedPatient ? (
              reports.length > 0 ? (
                <div className="space-y-3">
                  {reports.map((report) => (
                    <div
                      key={report._id}
                      onClick={() => setSelectedReport(report._id)}
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        selectedReport === report._id
                          ? 'bg-primary-50 border-primary-500'
                          : 'bg-gray-50 border-gray-200 hover:border-primary-300'
                      }`}
                    >
                      <p className="font-medium text-sm">
                        {new Date(report.upload_date).toLocaleDateString()}
                      </p>
                      {report.severity_score !== undefined && (
                        <p className="text-xs text-gray-600">
                          Severity: {report.severity_score}/10
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-center py-8">No reports for this patient</p>
              )
            ) : (
              <p className="text-gray-500 text-center py-8">Select a patient to view reports</p>
            )}
          </div>

          {/* Notes Section */}
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Add Doctor Notes</h2>
            {selectedReport ? (
              <>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="input-field mb-4"
                  rows="6"
                  placeholder="Enter your notes here..."
                />
                <button onClick={handleAddNote} className="btn-primary w-full">
                  Add Note
                </button>
              </>
            ) : (
              <p className="text-gray-500 text-center py-8">
                Select a patient and report to add notes
              </p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default DoctorPanel

