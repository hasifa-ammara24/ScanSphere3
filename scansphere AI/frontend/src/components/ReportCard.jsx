import { Link } from 'react-router-dom'

function ReportCard({ report }) {
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const getSeverityColor = (severity) => {
    if (severity >= 7) return 'text-red-600 bg-red-100'
    if (severity >= 4) return 'text-yellow-600 bg-yellow-100'
    return 'text-green-600 bg-green-100'
  }

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Report #{report._id?.slice(-6) || 'N/A'}
          </h3>
          <p className="text-sm text-gray-500">{formatDate(report.upload_date)}</p>
        </div>
        {report.severity_score !== undefined && (
          <span
            className={`px-3 py-1 rounded-full text-sm font-medium ${getSeverityColor(
              report.severity_score
            )}`}
          >
            Severity: {report.severity_score}/10
          </span>
        )}
      </div>
      {report.detected_diseases && report.detected_diseases.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Detected Conditions:</p>
          <div className="flex flex-wrap gap-2">
            {report.detected_diseases.map((disease, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs"
              >
                {disease}
              </span>
            ))}
          </div>
        </div>
      )}
      <Link
        to={`/results?reportId=${report._id}`}
        className="btn-primary text-sm inline-block"
      >
        View Details
      </Link>
    </div>
  )
}

export default ReportCard

