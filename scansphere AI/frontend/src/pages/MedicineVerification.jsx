import { useState } from 'react'
import toast from 'react-hot-toast'
import { medicineAPI } from '../utils/api'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import MedicineVerifier from '../components/MedicineVerifier'

function MedicineVerification() {
  const [medicines, setMedicines] = useState([{ name: '', dosage: '', symptoms: '' }])
  const [symptoms, setSymptoms] = useState('')
  const [verificationResult, setVerificationResult] = useState(null)
  const [loading, setLoading] = useState(false)

  const addMedicine = () => {
    setMedicines([...medicines, { name: '', dosage: '', symptoms: '' }])
  }

  const updateMedicine = (index, field, value) => {
    const updated = [...medicines]
    updated[index][field] = value
    setMedicines(updated)
  }

  const removeMedicine = (index) => {
    setMedicines(medicines.filter((_, i) => i !== index))
  }

  const handleVerify = async () => {
    if (medicines.some((m) => !m.name)) {
      toast.error('Please fill in all medicine names')
      return
    }

    setLoading(true)
    try {
      const result = await medicineAPI.verify(medicines, symptoms)
      setVerificationResult(result.verification)
      toast.success('Verification complete!')
    } catch (error) {
      toast.error(error.message || 'Verification failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold mb-8">Medicine Verification</h1>

        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-4">Enter Your Medications</h2>
          
          <div className="space-y-4 mb-4">
            {medicines.map((medicine, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-2">
                  <input
                    type="text"
                    placeholder="Medicine Name"
                    value={medicine.name}
                    onChange={(e) => updateMedicine(index, 'name', e.target.value)}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Dosage"
                    value={medicine.dosage}
                    onChange={(e) => updateMedicine(index, 'dosage', e.target.value)}
                    className="input-field"
                  />
                  <input
                    type="text"
                    placeholder="Symptoms Treated"
                    value={medicine.symptoms}
                    onChange={(e) => updateMedicine(index, 'symptoms', e.target.value)}
                    className="input-field"
                  />
                </div>
                {medicines.length > 1 && (
                  <button
                    onClick={() => removeMedicine(index)}
                    className="text-red-600 text-sm hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={addMedicine}
            className="btn-secondary text-sm mb-4"
          >
            + Add Another Medicine
          </button>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Symptoms
            </label>
            <textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              className="input-field"
              rows="3"
              placeholder="Describe your current symptoms..."
            />
          </div>

          <button
            onClick={handleVerify}
            disabled={loading}
            className="btn-primary w-full"
          >
            {loading ? 'Verifying...' : 'Verify Medicines'}
          </button>
        </div>

        {verificationResult && (
          <MedicineVerifier
            medicines={medicines}
            verificationResult={verificationResult}
          />
        )}
      </main>
      <Footer />
    </div>
  )
}

export default MedicineVerification

