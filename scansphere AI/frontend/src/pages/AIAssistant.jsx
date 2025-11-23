import { useState, useRef, useEffect } from 'react'
import { assistantAPI } from '../utils/api'
import { startVoiceInput, speakText } from '../utils/voiceAssistant'
import toast from 'react-hot-toast'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function AIAssistant() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hello! I\'m your AI Medical Assistant. How can I help you today? You can ask me about your medical reports, health questions, or general medical information.',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const messagesEndRef = useRef(null)
  const chatContainerRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || loading) return

    const userMessage = input.trim()
    setInput('')
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }])
    setLoading(true)

    try {
      // Get conversation history (last 10 messages for context)
      const conversationHistory = messages.slice(-10).map((msg) => ({
        role: msg.role,
        content: msg.content,
      }))

      const response = await assistantAPI.chat(userMessage, conversationHistory)

      if (response.success) {
        setMessages((prev) => [
          ...prev,
          { role: 'assistant', content: response.message },
        ])
      } else {
        toast.error(response.message || 'Failed to get response')
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: 'I apologize, but I encountered an error. Please try again.',
          },
        ])
      }
    } catch (error) {
      console.error('Chat error:', error)
      toast.error(error?.message || 'Failed to send message')
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'I apologize, but I encountered an error. Please try again.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleVoiceInput = async () => {
    setIsListening(true)
    try {
      const transcript = await startVoiceInput()
      setInput(transcript)
      toast.success('Voice input captured!')
    } catch (error) {
      toast.error('Voice input failed: ' + error.message)
    } finally {
      setIsListening(false)
    }
  }

  const handleVoiceOutput = (text) => {
    speakText(text)
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow flex flex-col max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">AI Medical Assistant</h1>
          <p className="text-gray-600">
            Ask me anything about your health, medical reports, or get general medical guidance
          </p>
        </div>

        <div className="card flex-1 flex flex-col h-[600px]">
          {/* Chat Messages */}
          <div
            ref={chatContainerRef}
            className="flex-1 overflow-y-auto mb-4 space-y-4 p-4"
          >
            {messages.map((message, idx) => (
              <div
                key={idx}
                className={`flex ${
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[80%] rounded-lg p-4 ${
                    message.role === 'user'
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <div className="flex-1">
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                    {message.role === 'assistant' && (
                      <button
                        onClick={() => handleVoiceOutput(message.content)}
                        className="text-gray-500 hover:text-primary-600 transition-colors"
                        title="Read aloud"
                      >
                        🔊
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg p-4">
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-primary-600 border-t-transparent"></div>
                    <span className="text-gray-600">Thinking...</span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="border-t border-gray-200 pt-4">
            <div className="flex gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message or use voice input..."
                className="flex-1 input-field resize-none"
                rows="2"
                disabled={loading}
              />
              <div className="flex flex-col gap-2">
                <button
                  onClick={handleVoiceInput}
                  disabled={loading || isListening}
                  className={`btn-secondary px-4 py-2 ${
                    isListening ? 'bg-red-100 text-red-700' : ''
                  }`}
                  title="Voice Input"
                >
                  {isListening ? '🎤 Listening...' : '🎤'}
                </button>
                <button
                  onClick={handleSend}
                  disabled={loading || !input.trim()}
                  className="btn-primary px-4 py-2"
                >
                  {loading ? '...' : 'Send'}
                </button>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Press Enter to send, Shift+Enter for new line
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => setInput('Explain my latest medical report')}
            className="card hover:shadow-lg transition-shadow text-left"
          >
            <h3 className="font-semibold mb-1">📋 Report Explanation</h3>
            <p className="text-sm text-gray-600">Get help understanding your reports</p>
          </button>
          <button
            onClick={() => setInput('What are the symptoms of common cold?')}
            className="card hover:shadow-lg transition-shadow text-left"
          >
            <h3 className="font-semibold mb-1">💡 Health Information</h3>
            <p className="text-sm text-gray-600">Ask general health questions</p>
          </button>
          <button
            onClick={() => setInput('What should I do for a healthy lifestyle?')}
            className="card hover:shadow-lg transition-shadow text-left"
          >
            <h3 className="font-semibold mb-1">🏥 Health Tips</h3>
            <p className="text-sm text-gray-600">Get lifestyle recommendations</p>
          </button>
        </div>
      </main>
      <Footer />
    </div>
  )
}

export default AIAssistant

