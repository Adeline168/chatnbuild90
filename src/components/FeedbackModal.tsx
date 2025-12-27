import React, { useState } from 'react'
import { FormData } from '../App'
import { X, Send, CheckCircle2 } from 'lucide-react'

interface FeedbackModalProps {
  onClose: () => void
  formData: FormData
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ onClose, formData }) => {
  const [rating, setRating] = useState<number>(0)
  const [feedback, setFeedback] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async () => {
    setIsSubmitting(true)
    
    try {
      const response = await fetch('https://adelinelim.app.n8n.cloud/webhook/vibe-coder', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          rating,
          feedback,
          sessionData: {
            timeOfDay: formData.timeOfDay,
            currentStates: formData.currentStates,
            targetActivity: formData.targetActivity,
            targetRemarks: formData.targetRemarks,
            mainFocus: formData.mainFocus,
            quickWins: formData.quickWins
          },
          timestamp: new Date().toISOString()
        })
      })

      if (response.ok) {
        setIsSubmitted(true)
        setTimeout(() => {
          onClose()
        }, 2000)
      }
    } catch (error) {
      console.error('Error submitting feedback:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
        <div className="bg-[#1B1B1B] border-2 border-[#2A2A2A] rounded-2xl p-8 max-w-md w-full text-center">
          <CheckCircle2 className="w-16 h-16 text-[#8AFF00] mx-auto mb-4" style={{ filter: 'drop-shadow(0 0 20px #8AFF00)' }} />
          <h3 className="text-2xl font-bold text-white mb-2 font-['Orbitron']">
            FEEDBACK RECEIVED
          </h3>
          <p className="text-gray-400 font-['Exo_2']">
            Thank you for helping us improve!
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4">
      <div className="bg-[#1B1B1B] border-2 border-[#2A2A2A] rounded-2xl p-8 max-w-md w-full relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-white transition-colors duration-300"
        >
          <X className="w-6 h-6" />
        </button>

        <h3 className="text-3xl font-bold text-white mb-2 font-['Orbitron']">
          SEND FEEDBACK
        </h3>
        <p className="text-gray-400 mb-6 font-['Exo_2']">
          How was your PowerUp experience?
        </p>

        {/* Rating */}
        <div className="mb-6">
          <p className="text-[#00FFFF] font-['Orbitron'] text-sm mb-3">RATING</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className={`w-12 h-12 rounded-lg border-2 transition-all duration-300 font-['Orbitron'] font-bold ${
                  star <= rating
                    ? 'bg-gradient-to-br from-[#FF0080] to-[#00FFFF] border-transparent text-white shadow-[0_0_20px_rgba(255,0,128,0.3)]'
                    : 'border-[#2A2A2A] text-gray-600 hover:border-[#3A3A3A]'
                }`}
              >
                {star}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback text */}
        <div className="mb-6">
          <p className="text-[#00FFFF] font-['Orbitron'] text-sm mb-3">YOUR FEEDBACK</p>
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Tell us about your experience..."
            className="w-full p-4 bg-[#0F0F0F] border-2 border-[#2A2A2A] rounded-xl text-white placeholder-gray-600 focus:border-[#00FFFF] focus:outline-none transition-all duration-300 font-['Exo_2'] resize-none"
            rows={4}
            style={{
              boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)'
            }}
          />
        </div>

        {/* Submit button */}
        <button
          onClick={handleSubmit}
          disabled={rating === 0 || isSubmitting}
          className={`w-full py-4 rounded-xl font-['Orbitron'] font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
            rating > 0 && !isSubmitting
              ? 'bg-gradient-to-r from-[#FF0080] to-[#00FFFF] text-white hover:shadow-[0_0_30px_rgba(255,0,128,0.5)]'
              : 'bg-[#2A2A2A] text-gray-600 cursor-not-allowed'
          }`}
        >
          {isSubmitting ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              SENDING...
            </>
          ) : (
            <>
              <Send className="w-5 h-5" />
              SUBMIT FEEDBACK
            </>
          )}
        </button>
      </div>
    </div>
  )
}

export default FeedbackModal
