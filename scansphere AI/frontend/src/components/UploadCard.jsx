function UploadCard({ onFileSelect, title = 'Upload Medical Report' }) {
  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      onFileSelect(file)
    }
  }

  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-500 transition-colors">
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept="image/*,.pdf"
          onChange={handleFileChange}
        />
        <label
          htmlFor="file-upload"
          className="cursor-pointer flex flex-col items-center"
        >
          <svg
            className="w-12 h-12 text-gray-400 mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </svg>
          <span className="text-gray-600 font-medium">
            Click to upload or drag and drop
          </span>
          <span className="text-sm text-gray-500 mt-2">
            PNG, JPG, PDF up to 10MB
          </span>
        </label>
      </div>
    </div>
  )
}

export default UploadCard

