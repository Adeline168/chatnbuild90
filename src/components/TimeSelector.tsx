import React from 'react'
import { Sunrise, Sun, Moon } from 'lucide-react'

interface TimeSelectorProps {
  selected: 'morning' | 'midday' | 'evening' | null
  onSelect: (time: 'morning' | 'midday' | 'evening') => void
}

const TimeSelector: React.FC<TimeSelectorProps> = ({ selected, onSelect }) => {
  const times = [
    { id: 'morning', label: 'Morning', icon: Sunrise, color: '#FCEE09', gradient: 'from-[#FCEE09] to-[#FF0080]' },
    { id: 'midday', label: 'Midday', icon: Sun, color: '#FF0080', gradient: 'from-[#FF0080] to-[#00FFFF]' },
    { id: 'evening', label: 'Evening', icon: Moon, color: '#00FFFF', gradient: 'from-[#00FFFF] to-[#8AFF00]' }
  ]

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-2 font-['Orbitron']">
        SELECT TIME OF DAY
      </h2>
      <p className="text-gray-400 mb-8 font-['Exo_2']">When do you need an energy boost?</p>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {times.map((time) => {
          const Icon = time.icon
          const isSelected = selected === time.id
          
          return (
            <button
              key={time.id}
              onClick={() => onSelect(time.id as 'morning' | 'midday' | 'evening')}
              className={`p-6 rounded-xl border-2 transition-all duration-300 relative overflow-hidden group ${
                isSelected
                  ? 'border-transparent bg-gradient-to-br ' + time.gradient + ' shadow-[0_0_30px_rgba(255,0,128,0.3)]'
                  : 'border-[#2A2A2A] bg-[#0F0F0F] hover:border-[#3A3A3A]'
              }`}
            >
              {isSelected && (
                <div className="absolute inset-0 bg-gradient-to-br opacity-20 animate-pulse" style={{
                  backgroundImage: `linear-gradient(135deg, ${time.color}40 0%, transparent 100%)`
                }}></div>
              )}
              
              <div className="relative z-10">
                <Icon 
                  className={`w-12 h-12 mx-auto mb-4 transition-all duration-300 ${
                    isSelected ? 'text-white scale-110' : 'text-gray-500 group-hover:text-gray-400'
                  }`}
                  style={isSelected ? { filter: `drop-shadow(0 0 10px ${time.color})` } : {}}
                />
                <p className={`text-xl font-bold font-['Orbitron'] ${
                  isSelected ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'
                }`}>
                  {time.label.toUpperCase()}
                </p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default TimeSelector
