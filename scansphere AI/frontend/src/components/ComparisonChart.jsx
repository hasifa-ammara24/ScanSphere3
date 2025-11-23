function ComparisonChart({ currentReport, previousReport }) {
  if (!previousReport) {
    return (
      <div className="card">
        <p className="text-gray-500">No previous report available for comparison</p>
      </div>
    )
  }

  // Helper function to extract disease name (handles both string and object formats)
  const getDiseaseName = (disease) => {
    if (typeof disease === 'string') return disease
    if (typeof disease === 'object' && disease !== null) return disease.name || disease
    return String(disease)
  }

  // Helper function to check if disease exists in array
  const hasDisease = (diseasesArray, diseaseName) => {
    if (!Array.isArray(diseasesArray)) return false
    return diseasesArray.some(d => {
      const name = getDiseaseName(d)
      return name === diseaseName
    })
  }

  // Get all unique disease names
  const currentDiseases = Array.isArray(currentReport.detected_diseases) 
    ? currentReport.detected_diseases.map(getDiseaseName)
    : []
  const previousDiseases = Array.isArray(previousReport.detected_diseases)
    ? previousReport.detected_diseases.map(getDiseaseName)
    : []
  
  const allDiseases = [...new Set([...currentDiseases, ...previousDiseases])]

  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-4">Comparison with Previous Report</h3>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-2">Current Report</p>
            <p className="text-2xl font-bold text-primary-600">
              {currentReport.severity_score !== undefined && currentReport.severity_score !== null 
                ? currentReport.severity_score 
                : 'N/A'}
            </p>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-600 mb-2">Previous Report</p>
            <p className="text-2xl font-bold text-gray-600">
              {previousReport.severity_score !== undefined && previousReport.severity_score !== null
                ? previousReport.severity_score
                : 'N/A'}
            </p>
          </div>
        </div>
        {allDiseases.length > 0 && (
          <div>
            <h4 className="font-medium mb-2">Disease Progression</h4>
            <div className="space-y-2">
              {allDiseases.map((diseaseName, idx) => {
                const currentHas = hasDisease(currentReport.detected_diseases, diseaseName)
                const previousHas = hasDisease(previousReport.detected_diseases, diseaseName)
                return (
                  <div key={idx} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm">{diseaseName}</span>
                    <div className="flex gap-2">
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          previousHas ? 'bg-yellow-100 text-yellow-700' : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        Previous
                      </span>
                      <span
                        className={`text-xs px-2 py-1 rounded ${
                          currentHas ? 'bg-primary-100 text-primary-700' : 'bg-gray-200 text-gray-500'
                        }`}
                      >
                        Current
                      </span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ComparisonChart

