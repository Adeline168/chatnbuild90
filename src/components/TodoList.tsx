import React, { useState } from 'react'
import { Plus, X, Target, Zap } from 'lucide-react'

interface TodoListProps {
  mainFocus: string
  quickWins: string[]
  onMainFocusChange: (focus: string) => void
  onQuickWinsChange: (wins: string[]) => void
}

const TodoList: React.FC<TodoListProps> = ({ 
  mainFocus, 
  quickWins, 
  onMainFocusChange, 
  onQuickWinsChange 
}) => {
  const [newWin, setNewWin] = useState('')

  const addQuickWin = () => {
    if (newWin.trim()) {
      onQuickWinsChange([...quickWins, newWin.trim()])
      setNewWin('')
    }
  }

  const removeQuickWin = (index: number) => {
    onQuickWinsChange(quickWins.filter((_, i) => i !== index))
  }

  return (
    <div>
      <h2 className="text-3xl font-bold text-white mb-2 font-['Orbitron']">
        FOCUS & WINS
      </h2>
      <p className="text-gray-400 mb-8 font-['Exo_2']">Set your main focus and quick wins for today</p>
      
      {/* Main Focus */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <Target className="w-6 h-6 text-[#FF0080]" style={{ filter: 'drop-shadow(0 0 8px #FF0080)' }} />
          <label className="text-[#FF0080] font-['Orbitron'] font-bold text-lg">
            MAIN FOCUS
          </label>
        </div>
        <input
          type="text"
          value={mainFocus}
          onChange={(e) => onMainFocusChange(e.target.value)}
          placeholder="What's your #1 priority today?"
          className="w-full p-4 bg-[#0F0F0F] border-2 border-[#2A2A2A] rounded-xl text-white placeholder-gray-600 focus:border-[#FF0080] focus:outline-none transition-all duration-300 font-['Exo_2']"
          style={{
            boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)'
          }}
        />
      </div>

      {/* Quick Wins */}
      <div>
        <div className="flex items-center gap-3 mb-3">
          <Zap className="w-6 h-6 text-[#00FFFF]" style={{ filter: 'drop-shadow(0 0 8px #00FFFF)' }} />
          <label className="text-[#00FFFF] font-['Orbitron'] font-bold text-lg">
            QUICK WINS
          </label>
        </div>

        <div className="space-y-3 mb-4">
          {quickWins.map((win, index) => (
            <div 
              key={index}
              className="flex items-center gap-3 p-3 bg-[#0F0F0F] border-2 border-[#2A2A2A] rounded-xl group hover:border-[#00FFFF] transition-all duration-300"
            >
              <div className="w-2 h-2 rounded-full bg-[#00FFFF]" style={{ boxShadow: '0 0 8px #00FFFF' }}></div>
              <span className="flex-1 text-white font-['Exo_2']">{win}</span>
              <button
                onClick={() => removeQuickWin(index)}
                className="text-gray-600 hover:text-[#FF0080] transition-colors duration-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={newWin}
            onChange={(e) => setNewWin(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addQuickWin()}
            placeholder="Add a quick win..."
            className="flex-1 p-3 bg-[#0F0F0F] border-2 border-[#2A2A2A] rounded-xl text-white placeholder-gray-600 focus:border-[#00FFFF] focus:outline-none transition-all duration-300 font-['Exo_2']"
            style={{
              boxShadow: 'inset 0 2px 10px rgba(0,0,0,0.5)'
            }}
          />
          <button
            onClick={addQuickWin}
            className="px-6 py-3 bg-gradient-to-r from-[#00FFFF] to-[#8AFF00] text-black rounded-xl font-['Orbitron'] font-bold hover:shadow-[0_0_20px_rgba(0,255,255,0.5)] transition-all duration-300 flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            ADD
          </button>
        </div>
      </div>
    </div>
  )
}

export default TodoList
