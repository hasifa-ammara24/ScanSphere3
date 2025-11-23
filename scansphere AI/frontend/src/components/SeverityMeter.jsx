function SeverityMeter({ score, maxScore = 10 }) {
  const percentage = (score / maxScore) * 100
  
  const getColor = () => {
    if (percentage >= 70) return 'bg-red-500'
    if (percentage >= 40) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-700">Severity Score</span>
        <span className="text-lg font-bold text-gray-900">{score}/{maxScore}</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className={`h-full ${getColor()} transition-all duration-500 ease-out`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>Low</span>
        <span>Moderate</span>
        <span>High</span>
      </div>
    </div>
  )
}

export default SeverityMeter

