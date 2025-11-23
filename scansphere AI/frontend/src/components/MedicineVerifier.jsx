function MedicineVerifier({ medicines = [], verificationResult = null }) {
  // Ensure medicines is always an array
  const medicinesArray = Array.isArray(medicines) ? medicines : []
  
  // If medicines is a string, try to parse it or create array from it
  if (typeof medicines === 'string' && medicines.trim()) {
    try {
      const parsed = JSON.parse(medicines)
      if (Array.isArray(parsed)) {
        medicinesArray.push(...parsed)
      }
    } catch {
      // If it's not JSON, treat as single medicine name
      medicinesArray.push({ name: medicines })
    }
  }

  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-4">Medicine Verification</h3>
      {medicinesArray.length > 0 ? (
        <div className="space-y-3">
          {medicinesArray.map((medicine, idx) => {
            // Handle both object and string formats
            const medicineName = typeof medicine === 'string' ? medicine : (medicine?.name || 'Unknown')
            const medicineDosage = typeof medicine === 'object' ? (medicine?.dosage || 'N/A') : 'N/A'
            const symptomsTreated = typeof medicine === 'object' 
              ? (Array.isArray(medicine?.symptoms_treated) 
                  ? medicine.symptoms_treated 
                  : medicine?.symptoms_treated 
                    ? [medicine.symptoms_treated] 
                    : [])
              : []

            return (
              <div key={idx} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-semibold text-gray-900">{medicineName}</h4>
                    <p className="text-sm text-gray-600">Dosage: {medicineDosage}</p>
                    {symptomsTreated.length > 0 && (
                      <p className="text-sm text-gray-500 mt-1">
                        For: {Array.isArray(symptomsTreated) ? symptomsTreated.join(', ') : symptomsTreated}
                      </p>
                    )}
                  </div>
                  {verificationResult && Array.isArray(verificationResult) && verificationResult[idx] && (
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        verificationResult[idx].verified
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {verificationResult[idx].verified ? 'Verified' : 'Not Verified'}
                    </span>
                  )}
                </div>
                {verificationResult && Array.isArray(verificationResult) && verificationResult[idx] && verificationResult[idx].message && (
                  <p className="text-sm text-gray-600 mt-2">
                    {verificationResult[idx].message}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <p className="text-gray-500 text-center py-4">No medicines added</p>
      )}
    </div>
  )
}

export default MedicineVerifier

