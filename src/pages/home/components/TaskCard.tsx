
import type { Task } from '../../../hooks/usePomodoro';

interface TaskCardProps {
  task: Task;
  isActive: boolean;
  isDragging: boolean;
  onDragStart: () => void;
  onDragEnd: () => void;
  onDelete: () => void;
  onToggleComplete: () => void;
  onSetActive: () => void;
}

export default function TaskCard({
  task,
  isActive,
  isDragging,
  onDragStart,
  onDragEnd,
  onDelete,
  onToggleComplete,
  onSetActive,
}: TaskCardProps) {
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className={`group relative bg-white rounded-lg p-4 border transition-all duration-200 cursor-move ${
        isDragging
          ? 'shadow-2xl scale-105 rotate-2 border-blue-300 z-50'
          : 'shadow-sm hover:shadow-md border-slate-200'
      } ${
        isActive
          ? 'ring-2 ring-blue-400 border-blue-300 bg-blue-50'
          : ''
      } ${
        task.completed
          ? 'opacity-75 bg-green-50 border-green-200'
          : ''
      }`}
    >
      {/* Drag Handle */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <i className="ri-drag-move-2-line text-slate-400 text-sm"></i>
      </div>

      {/* Task Content */}
      <div className="pr-6">
        <h4 
          className={`font-medium text-slate-800 mb-2 cursor-pointer hover:text-blue-600 transition-colors ${
            task.completed ? 'line-through text-slate-500' : ''
          }`}
          onClick={onSetActive}
        >
          {task.text}
        </h4>
        
        {/* Task Meta */}
        <div className="flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-2">
            {task.pomodorosCompleted > 0 && (
              <div className="flex items-center gap-1">
                <i className="ri-timer-2-line"></i>
                <span>{task.pomodorosCompleted} pomodoro{task.pomodorosCompleted !== 1 ? 's' : ''}</span>
              </div>
            )}
            
            {isActive && !task.completed && (
              <div className="flex items-center gap-1 text-blue-600">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="font-medium">Active</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-1">
            {!task.completed && (
              <button
                onClick={onToggleComplete}
                className="w-6 h-6 flex items-center justify-center rounded hover:bg-green-100 transition-colors"
                title="Mark as complete"
              >
                <i className="ri-check-line text-green-600"></i>
              </button>
            )}
            
            <button
              onClick={onDelete}
              className="w-6 h-6 flex items-center justify-center rounded hover:bg-red-100 transition-colors"
              title="Delete task"
            >
              <i className="ri-delete-bin-line text-red-500"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Priority Indicator (optional) */}
      {isActive && !task.completed && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500 rounded-l-lg"></div>
      )}
      
      {task.completed && (
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500 rounded-l-lg"></div>
      )}
    </div>
  );
}
