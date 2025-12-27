import React from 'react'
import { Brain, Frown, Zap, Focus } from 'lucide-react'

interface StateSelectorProps {
  selected: string[]
  onSelect: (states: string[]) => void
}

const StateSelector: React.FC<StateSelectorProps> = ({ selected, onSelect }) => {
  const states = [
    { id: 'overwhelmed', label: 'Overwhelmed', icon: Brain, color: '#FF0080' },
    { id: 'stressed', label: 'Stressed', icon: Frown, color: '#00FFFF' },
    { id: 'burned-out', label: 'Burned Out', icon: Zap, color: '#8AFF00' },
    { id: 'lack-focus', label: 'Lack Focus', icon: Focus, color: '#FCEE09' }
  ]

  const toggleState = (stateId: string) => {
    if (selected.includes(stateId)) {
      onSelect(selected.filter(s => s !== stateId))
    } else {
      onSelect([...selected, stateId])
    }
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-2 font-['Orbitron']">
        CURRENT STATE
      </h2>
      <p className="text-gray-400 mb-8 font-['Exo_2']">How are you feeling right now? (Select all that apply)</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {states.map((state) => {
          const Icon = state.icon
          const isSelected = selected.includes(state.id)
          
          return (
            <button
              key={state.id}
              onClick={() => toggleState(state.id)}
              className={`p-6 rounded-xl border-2 transition-all duration-300 relative overflow-hidden group text-left ${
                isSelected
                  ? 'border-transparent shadow-[0_0_20px_rgba(255,0,128,0.2)]'
                  : 'border-[#2A2A2A] bg-[#0F0F0F] hover:border-[#3A3A3A]'
              }`}
              style={isSelected ? {
                background: `linear-gradient(135deg, ${state.color}20 0%, transparent 100%)`
              } : {}}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300 ${
                  isSelected ? 'bg-opacity-20' : 'bg-[#1B1B1B]'
                }`} style={isSelected ? { backgroundColor: state.color + '40' } : {}}>
                  <Icon 
                    className={`w-6 h-6 transition-all duration-300 ${
                      isSelected ? 'scale-110' : 'text-gray-500 group-hover:text-gray-400'
                    }`}
                    style={isSelected ? { 
                      color: state.color,
                      filter: `drop-shadow(0 0 8px ${state.color})`
                    } : {}}
                  />
                </div>
                
                <div className="flex-1">
                  <p className={`text-lg font-bold font-['Orbitron'] ${
                    isSelected ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'
                  }`}>
                    {state.label.toUpperCase()}
                  </p>
                </div>

                <div className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all duration-300 ${
                  isSelected 
                    ? 'border-transparent' 
                    : 'border-[#3A3A3A]'
                }`} style={isSelected ? { 
                  backgroundColor: state.color,
                  boxShadow: `0 0 10px ${state.color}`
                } : {}}>
                  {isSelected && (
                    <svg className="w-4 h-4 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  )}
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default StateSelector
