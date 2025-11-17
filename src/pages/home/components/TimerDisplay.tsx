
import { TimerMode } from '../../../hooks/usePomodoro';

interface TimerDisplayProps {
  timeLeft: number;
  timerMode: TimerMode;
  formatTime: (seconds: number) => string;
  activeTaskText?: string;
}

export default function TimerDisplay({ 
  timeLeft, 
  timerMode, 
  formatTime, 
  activeTaskText 
}: TimerDisplayProps) {
  return (
    <div className="text-center mb-8">
      {activeTaskText && (
        <div className="mb-4 p-3 bg-white/80 backdrop-blur-sm rounded-lg shadow-md">
          <p className="text-sm text-pink-600 font-medium mb-1">Active Task</p>
          <p className="text-lg font-semibold text-gray-800">{activeTaskText}</p>
        </div>
      )}
      
      <div className={`relative transform-gpu transition-all duration-1000 ${
        timerMode === 'focus' 
          ? 'perspective-1000 rotate-x-2 hover:rotate-x-0' 
          : 'perspective-1000 rotate-x-1 hover:rotate-x-0'
      }`}>
        <div className={`
          timer-card relative p-8 rounded-3xl shadow-2xl backdrop-blur-sm border-2 transition-all duration-500
          ${timerMode === 'focus' 
            ? 'bg-gradient-to-br from-pink-100/90 to-rose-100/90 border-pink-200 shadow-pink-200/50' 
            : 'bg-gradient-to-br from-green-100/90 to-emerald-100/90 border-green-200 shadow-green-200/50'
          }
        `}>
          <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-3xl"></div>
          
          <div className="relative z-10">
            <div className={`text-6xl md:text-8xl font-bold mb-4 transition-colors duration-500 ${
              timerMode === 'focus' ? 'text-pink-600' : 'text-green-600'
            }`}>
              {formatTime(timeLeft)}
            </div>
            
            <div className={`text-xl font-medium transition-colors duration-500 ${
              timerMode === 'focus' ? 'text-pink-500' : 'text-green-500'
            }`}>
              {timerMode === 'focus' ? '🍅 Focus Time' : '☕ Break Time'}
            </div>
          </div>
          
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-300 to-rose-300 rounded-3xl blur opacity-20 animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}
