import React, { useState } from 'react'
import { Zap, Brain, Target, CheckCircle2, Clock, Sparkles } from 'lucide-react'
import TimeSelector from './components/TimeSelector'
import StateSelector from './components/StateSelector'
import TargetSelector from './components/TargetSelector'
import TodoList from './components/TodoList'
import PowerUpSuggestions from './components/PowerUpSuggestions'
import FeedbackModal from './components/FeedbackModal'

export interface FormData {
  timeOfDay: 'morning' | 'midday' | 'evening' | null
  currentStates: string[]
  targetActivity: string[]
  targetRemarks: string
  mainFocus: string
  quickWins: string[]
}

function App() {
  const [step, setStep] = useState(1)
  const [showResults, setShowResults] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    timeOfDay: null,
    currentStates: [],
    targetActivity: [],
    targetRemarks: '',
    mainFocus: '',
    quickWins: []
  })

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }))
  }

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1)
    } else {
      setShowResults(true)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    }
  }

  const handleReset = () => {
    setFormData({
      timeOfDay: null,
      currentStates: [],
      targetActivity: [],
      targetRemarks: '',
      mainFocus: '',
      quickWins: []
    })
    setStep(1)
    setShowResults(false)
  }

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.timeOfDay !== null
      case 2:
        return formData.currentStates.length > 0
      case 3:
        return formData.targetActivity.length > 0
      case 4:
        return formData.mainFocus.trim() !== ''
      default:
        return false
    }
  }

  if (showResults) {
    return (
      <>
        <PowerUpSuggestions 
          formData={formData} 
          onReset={handleReset}
          onFeedback={() => setShowFeedback(true)}
        />
        {showFeedback && (
          <FeedbackModal 
            onClose={() => setShowFeedback(false)}
            formData={formData}
          />
        )}
      </>
    )
  }

  return (
    <div className="min-h-screen bg-[#0F0F0F] relative overflow-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FF0080] rounded-full filter blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#00FFFF] rounded-full filter blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-[#8AFF00] rounded-full filter blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      {/* Circuit pattern overlay */}
      <div className="fixed inset-0 opacity-5" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2300FFFF' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-4">
            <Zap className="w-12 h-12 text-[#FCEE09] animate-pulse" />
            <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF0080] via-[#00FFFF] to-[#8AFF00] font-['Orbitron']">
              POWER<span className="text-[#FCEE09]">UP</span>
            </h1>
          </div>
          <p className="text-[#00FFFF] text-lg font-['Exo_2'] tracking-wide">
            Restore & Boost Your Energy in Minutes
          </p>
          <div className="mt-4 h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-[#FF0080] to-transparent"></div>
        </div>

        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-['Orbitron'] transition-all duration-300 ${
                  s <= step 
                    ? 'bg-gradient-to-br from-[#FF0080] to-[#00FFFF] text-white shadow-[0_0_20px_rgba(255,0,128,0.5)]' 
                    : 'bg-[#1B1B1B] text-gray-600 border-2 border-[#2A2A2A]'
                }`}>
                  {s < step ? <CheckCircle2 className="w-5 h-5" /> : s}
                </div>
                {s < 4 && (
                  <div className={`flex-1 h-1 mx-2 transition-all duration-300 ${
                    s < step ? 'bg-gradient-to-r from-[#FF0080] to-[#00FFFF]' : 'bg-[#2A2A2A]'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xs text-[#00FFFF] font-['Exo_2'] mt-2">
            <span>Time</span>
            <span>State</span>
            <span>Target</span>
            <span>Focus</span>
          </div>
        </div>

        {/* Main content card */}
        <div className="bg-[#1B1B1B] border-2 border-[#2A2A2A] rounded-2xl p-8 shadow-[0_0_50px_rgba(0,255,255,0.1)] relative overflow-hidden">
          {/* Glowing corner accents */}
          <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#FF0080] opacity-50"></div>
          <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#00FFFF] opacity-50"></div>

          <div className="relative z-10">
            {step === 1 && (
              <TimeSelector 
                selected={formData.timeOfDay} 
                onSelect={(time) => updateFormData({ timeOfDay: time })} 
              />
            )}
            
            {step === 2 && (
              <StateSelector 
                selected={formData.currentStates} 
                onSelect={(states) => updateFormData({ currentStates: states })} 
              />
            )}
            
            {step === 3 && (
              <TargetSelector 
                selectedActivities={formData.targetActivity}
                remarks={formData.targetRemarks}
                onSelectActivities={(activities) => updateFormData({ targetActivity: activities })}
                onRemarksChange={(remarks) => updateFormData({ targetRemarks: remarks })}
              />
            )}
            
            {step === 4 && (
              <TodoList 
                mainFocus={formData.mainFocus}
                quickWins={formData.quickWins}
                onMainFocusChange={(focus) => updateFormData({ mainFocus: focus })}
                onQuickWinsChange={(wins) => updateFormData({ quickWins: wins })}
              />
            )}
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex gap-4 mt-8">
          {step > 1 && (
            <button
              onClick={handleBack}
              className="flex-1 py-4 px-6 bg-[#2A2A2A] text-white rounded-xl font-['Orbitron'] font-bold hover:bg-[#3A3A3A] transition-all duration-300 border-2 border-[#3A3A3A]"
            >
              BACK
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`flex-1 py-4 px-6 rounded-xl font-['Orbitron'] font-bold transition-all duration-300 ${
              canProceed()
                ? 'bg-gradient-to-r from-[#FF0080] to-[#00FFFF] text-white hover:shadow-[0_0_30px_rgba(255,0,128,0.5)] hover:scale-105'
                : 'bg-[#2A2A2A] text-gray-600 cursor-not-allowed border-2 border-[#3A3A3A]'
            }`}
          >
            {step === 4 ? 'GENERATE POWER-UP' : 'NEXT'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
