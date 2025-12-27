import React from 'react'
import { FormData } from '../App'
import { Clock, Zap, RefreshCw, MessageSquare } from 'lucide-react'

interface PowerUpSuggestionsProps {
  formData: FormData
  onReset: () => void
  onFeedback: () => void
}

interface Suggestion {
  duration: string
  title: string
  steps: string[]
  benefits: string[]
}

const PowerUpSuggestions: React.FC<PowerUpSuggestionsProps> = ({ formData, onReset, onFeedback }) => {
  const generateSuggestions = (): Suggestion[] => {
    const suggestions: Suggestion[] = []
    
    // Based on current state
    if (formData.currentStates.includes('overwhelmed')) {
      suggestions.push({
        duration: '90 seconds',
        title: 'Box Breathing Reset',
        steps: [
          'Inhale deeply for 4 counts',
          'Hold breath for 4 counts',
          'Exhale slowly for 4 counts',
          'Hold empty for 4 counts',
          'Repeat 3 times'
        ],
        benefits: ['Reduces overwhelm', 'Calms nervous system', 'Improves focus']
      })
    }

    if (formData.currentStates.includes('stressed')) {
      suggestions.push({
        duration: '2 minutes',
        title: 'Power Posture Break',
        steps: [
          'Stand up and stretch arms overhead',
          'Roll shoulders back 5 times',
          'Take 3 deep breaths with chest open',
          'Shake out tension in hands and arms',
          'Smile and reset your posture'
        ],
        benefits: ['Releases physical tension', 'Boosts confidence', 'Increases energy']
      })
    }

    if (formData.currentStates.includes('burned-out')) {
      suggestions.push({
        duration: '5 minutes',
        title: 'Energy Restoration Protocol',
        steps: [
          'Close eyes and visualize your goal',
          'List 3 things you\'re grateful for',
          'Do 10 jumping jacks or desk push-ups',
          'Drink a full glass of water',
          'Set one micro-goal for next 30 minutes'
        ],
        benefits: ['Restores mental energy', 'Reconnects with purpose', 'Physical activation']
      })
    }

    if (formData.currentStates.includes('lack-focus')) {
      suggestions.push({
        duration: '3 minutes',
        title: 'Clarity Activation',
        steps: [
          'Write down your #1 priority right now',
          'Close all unnecessary browser tabs',
          'Set a 25-minute focus timer',
          'Put phone in another room',
          'Take 3 deep breaths and begin'
        ],
        benefits: ['Sharpens mental clarity', 'Eliminates distractions', 'Activates focus mode']
      })
    }

    // Time-based suggestions
    if (formData.timeOfDay === 'morning') {
      suggestions.push({
        duration: '2 minutes',
        title: 'Morning Power Launch',
        steps: [
          'Review your main focus for today',
          'Visualize completing it successfully',
          'Do 20 seconds of high knees',
          'Drink water with lemon',
          'State your intention out loud'
        ],
        benefits: ['Sets positive momentum', 'Activates body and mind', 'Clarifies direction']
      })
    }

    if (formData.timeOfDay === 'midday') {
      suggestions.push({
        duration: '3 minutes',
        title: 'Midday Recharge',
        steps: [
          'Step away from your desk',
          'Look at something 20 feet away for 20 seconds',
          'Do neck and shoulder rolls',
          'Eat a healthy snack with protein',
          'Review progress and adjust priorities'
        ],
        benefits: ['Prevents afternoon slump', 'Reduces eye strain', 'Maintains momentum']
      })
    }

    if (formData.timeOfDay === 'evening') {
      suggestions.push({
        duration: '4 minutes',
        title: 'Evening Wind-Down Power',
        steps: [
          'Review what you accomplished today',
          'Write down 3 wins (any size)',
          'Prepare tomorrow\'s top 3 priorities',
          'Do gentle stretches',
          'Set a clear end time for work'
        ],
        benefits: ['Celebrates progress', 'Prepares for tomorrow', 'Enables better rest']
      })
    }

    // Target activity based
    if (formData.targetActivity.includes('meeting')) {
      suggestions.push({
        duration: '90 seconds',
        title: 'Pre-Meeting Power Prep',
        steps: [
          'Review meeting agenda and your key points',
          'Stand and do power pose for 30 seconds',
          'Take 3 confident breaths',
          'Smile (activates positive state)',
          'Enter with clear intention'
        ],
        benefits: ['Boosts confidence', 'Improves presence', 'Enhances communication']
      })
    }

    if (formData.targetActivity.includes('brainstorming')) {
      suggestions.push({
        duration: '2 minutes',
        title: 'Creative Flow Activation',
        steps: [
          'Doodle or sketch for 30 seconds',
          'List 5 random words quickly',
          'Do 10 cross-body movements',
          'Look at inspiring images',
          'Ask "What if...?" 3 times'
        ],
        benefits: ['Activates creative thinking', 'Breaks mental patterns', 'Generates fresh ideas']
      })
    }

    return suggestions.slice(0, 3) // Return top 3 most relevant
  }

  const suggestions = generateSuggestions()

  return (
    <div className="min-h-screen bg-[#0F0F0F] relative overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF0080] rounded-full filter blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00FFFF] rounded-full filter blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-[#8AFF00] rounded-full filter blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <Zap className="w-12 h-12 text-[#FCEE09] animate-pulse" />
            <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF0080] via-[#00FFFF] to-[#8AFF00] font-['Orbitron']">
              YOUR POWER-UP PLAN
            </h1>
          </div>
          <p className="text-[#00FFFF] text-lg font-['Exo_2'] tracking-wide">
            Personalized energy restoration protocols
          </p>
          <div className="mt-4 h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-[#FF0080] to-transparent"></div>
        </div>

        {/* Summary Card */}
        <div className="bg-[#1B1B1B] border-2 border-[#2A2A2A] rounded-2xl p-6 mb-8 shadow-[0_0_50px_rgba(0,255,255,0.1)]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-[#00FFFF] font-['Orbitron'] text-sm mb-2">TIME OF DAY</p>
              <p className="text-white font-bold font-['Exo_2'] text-lg capitalize">{formData.timeOfDay}</p>
            </div>
            <div>
              <p className="text-[#FF0080] font-['Orbitron'] text-sm mb-2">CURRENT STATE</p>
              <p className="text-white font-bold font-['Exo_2'] text-lg">{formData.currentStates.join(', ')}</p>
            </div>
            <div>
              <p className="text-[#8AFF00] font-['Orbitron'] text-sm mb-2">MAIN FOCUS</p>
              <p className="text-white font-bold font-['Exo_2'] text-lg">{formData.mainFocus}</p>
            </div>
          </div>
        </div>

        {/* Suggestions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {suggestions.map((suggestion, index) => (
            <div 
              key={index}
              className="bg-[#1B1B1B] border-2 border-[#2A2A2A] rounded-2xl p-6 shadow-[0_0_30px_rgba(0,255,255,0.1)] hover:shadow-[0_0_50px_rgba(255,0,128,0.2)] transition-all duration-300 relative overflow-hidden group"
            >
              {/* Glowing accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-[#FF0080] to-transparent opacity-20 group-hover:opacity-30 transition-opacity duration-300"></div>
              
              <div className="relative z-10">
                {/* Duration badge */}
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF0080] to-[#00FFFF] text-white px-4 py-2 rounded-full mb-4 text-sm font-['Orbitron'] font-bold">
                  <Clock className="w-4 h-4" />
                  {suggestion.duration}
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 font-['Orbitron']">
                  {suggestion.title}
                </h3>

                {/* Steps */}
                <div className="mb-4">
                  <p className="text-[#00FFFF] font-['Orbitron'] text-sm mb-3">STEPS:</p>
                  <ol className="space-y-2">
                    {suggestion.steps.map((step, i) => (
                      <li key={i} className="flex gap-3 text-gray-300 font-['Exo_2'] text-sm">
                        <span className="text-[#FF0080] font-bold">{i + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                {/* Benefits */}
                <div>
                  <p className="text-[#8AFF00] font-['Orbitron'] text-sm mb-2">BENEFITS:</p>
                  <div className="flex flex-wrap gap-2">
                    {suggestion.benefits.map((benefit, i) => (
                      <span 
                        key={i}
                        className="text-xs bg-[#0F0F0F] border border-[#2A2A2A] text-gray-400 px-3 py-1 rounded-full font-['Exo_2']"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onFeedback}
            className="px-8 py-4 bg-gradient-to-r from-[#00FFFF] to-[#8AFF00] text-black rounded-xl font-['Orbitron'] font-bold hover:shadow-[0_0_30px_rgba(0,255,255,0.5)] transition-all duration-300 flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-5 h-5" />
            SEND FEEDBACK
          </button>
          <button
            onClick={onReset}
            className="px-8 py-4 bg-[#2A2A2A] text-white rounded-xl font-['Orbitron'] font-bold hover:bg-[#3A3A3A] transition-all duration-300 border-2 border-[#3A3A3A] flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            START NEW SESSION
          </button>
        </div>
      </div>
    </div>
  )
}

export default PowerUpSuggestions
