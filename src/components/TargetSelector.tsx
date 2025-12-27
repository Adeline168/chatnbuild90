import React from 'react'
import { Users, Lightbulb, Target, Moon, Briefcase } from 'lucide-react'

interface TargetSelectorProps {
  selectedActivities: string[]
  remarks: string
  onSelectActivities: (activities: string[]) => void
  onRemarksChange: (remarks: string) => void
}

const TargetSelector: React.FC<TargetSelectorProps> = ({ 
  selectedActivities, 
  remarks, 
  onSelectActivities, 
  onRemarksChange 
}) => {
  const activities = [
    { id: 'meeting', label: 'Meeting', icon: Users, color: '#FF0080' },
    { id: 'brainstorming', label: 'Brainstorming', icon: Lightbulb, color: '#00FFFF' },
    { id: 'project', label: 'Important Project', icon: Target, color: '#8AFF00' },
    { id: 'sleep', label: 'Sleep/Rest', icon: Moon, color: '#FCEE09' },
    { id: 'work', label: 'Deep Work', icon: Briefcase, color: '#FF0080' }
  ]

  const toggleActivity = (activityId: string) => {
    if (selectedActivities.includes(activityId)) {
      onSelectActivities(selectedActivities.filter(a => a !== activityId))
    } else {
      onSelectActivities([...selectedActivities, activityId])
    }
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-2 font-['Orbitron']">
        TARGET ACTIVITY
      </h2>
      <p className="text-gray-400 mb-8 font-['Exo_2']">What do you need to do after this session?</p>
      
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
        {activities.map((activity) => {
          const Icon = activity.icon
          const isSelected = selectedActivities.includes(activity.id)
          
          return (
            <button
              key={activity.id}
              onClick={() => toggleActivity(activity.id)}
              className={`p-4 rounded-xl border-2 transition-all duration-300 relative overflow-hidden group ${
                isSelected
                  ? 'border-transparent shadow-[0_0_20px_rgba(255,0,128,0.2)]'
                  : 'border-[#2A2A2A] bg-[#0F0F0F] hover:border-[#3A3A3A]'
              }`}
              style={isSelected ? {
                background: `linear-gradient(135deg, ${activity.color}20 0%, transparent 100%)`
              } : {}}
            >
              <Icon 
                className={`w-8 h-8 mx-auto mb-2 transition-all duration-300 ${
                  isSelected ? 'scale-110' : 'text-gray-500 group-hover:text-gray-400'
                }`}
                style={isSelected ? { 
                  color: activity.color,
                  filter: `drop-shadow(0 0 8px ${activity.color})`
                } : {}}
              />
              <p className={`text-sm font-bold font-['Orbitron'] ${
                isSelected ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'
              }`}>
                {activity.label.toUpperCase()}
              </p>
            </button>
          )
        })}
      </div>

      <div className="mt-6">
        <label className="block text-[#00FFFF] font-['Orbitron'] font-bold mb-3">
          ADDITIONAL NOTES
        </label>
        <textarea
          value={remarks}
          onChange={(e) => onRemarksChange(e.target.value)}
          placeholder="Any specific goals or context for your next activity..."
          className="w-full p-4 bg-[#0F0F0F] border-2 border-[#2A2A2A] rounded-xl text-white placeholder-gray-600 focus:border-[#00FFFF] focus:outline-none transition-all duration-300 font-['Exo_2'] resize-none"
          rows={3}
          style={{
            boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)'
          }}
        />
      </div>
    </div>
  )
}

export default TargetSelector
