// QR Code utility functions
// Use QRCodeSVG component directly in components

export const shareReport = async (reportId) => {
  const shareUrl = `${window.location.origin}/results/${reportId}`
  
  if (navigator.share) {
    try {
      await navigator.share({
        title: 'Medical Report',
        text: 'Check out my medical report',
        url: shareUrl,
      })
    } catch (error) {
      console.error('Error sharing:', error)
    }
  } else {
    // Fallback: copy to clipboard
    await navigator.clipboard.writeText(shareUrl)
    return 'Link copied to clipboard!'
  }
}

