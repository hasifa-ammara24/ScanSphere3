function HospitalMap({ hospitals = [] }) {
  // Placeholder for map integration (Google Maps, Mapbox, etc.)
  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-4">Nearby Hospitals</h3>
      <div className="bg-gray-200 rounded-lg h-64 flex items-center justify-center mb-4">
        <p className="text-gray-500">Map integration placeholder</p>
        <p className="text-sm text-gray-400 mt-2">
          (Integrate Google Maps or Mapbox here)
        </p>
      </div>
      <div className="space-y-3">
        {hospitals.length > 0 ? (
          hospitals.map((hospital, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-900">{hospital.name}</h4>
              <p className="text-sm text-gray-600">{hospital.location}</p>
              <p className="text-sm text-gray-500">{hospital.specialization}</p>
              {hospital.contact_info && (
                <p className="text-sm text-primary-600 mt-2">{hospital.contact_info}</p>
              )}
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-4">No hospitals found nearby</p>
        )}
      </div>
    </div>
  )
}

export default HospitalMap

