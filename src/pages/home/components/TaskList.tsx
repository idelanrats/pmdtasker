
import { Task } from '../../../hooks/usePomodoro';
import Button from '../../../components/base/Button';

interface TaskListProps {
  tasks: Task[];
  activeTaskId: string | null;
  onSetActiveTask: (id: string) => void;
  onToggleComplete: (id: string) => void;
  onDeleteTask: (id: string) => void;
}

export default function TaskList({ 
  tasks, 
  activeTaskId, 
  onSetActiveTask, 
  onToggleComplete, 
  onDeleteTask 
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-4 bg-gradient-to-br from-pink-100 to-rose-100 rounded-full flex items-center justify-center">
          <i className="ri-task-line text-3xl text-pink-400"></i>
        </div>
        <p className="text-gray-500 text-lg">No tasks yet</p>
        <p className="text-gray-400 text-sm">Add your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <div
          key={task.id}
          className={`group relative p-4 rounded-xl border-2 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg ${
            activeTaskId === task.id
              ? 'bg-gradient-to-r from-pink-50 to-rose-50 border-pink-300 shadow-md active-task'
              : 'bg-white border-pink-100 hover:border-pink-200'
          } ${task.completed ? 'opacity-75' : ''}`}
        >
          <div className="flex items-center gap-3">
            <button
              onClick={() => onToggleComplete(task.id)}
              className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 cursor-pointer ${
                task.completed
                  ? 'bg-gradient-to-r from-pink-500 to-rose-500 border-pink-500'
                  : 'border-pink-300 hover:border-pink-500'
              }`}
            >
              {task.completed && (
                <i className="ri-check-line text-white text-sm"></i>
              )}
            </button>
            
            <div 
              className="flex-1 cursor-pointer"
              onClick={() => onSetActiveTask(task.id)}
            >
              <p className={`font-medium transition-all duration-200 ${
                task.completed 
                  ? 'line-through text-gray-500' 
                  : activeTaskId === task.id 
                    ? 'text-pink-700' 
                    : 'text-gray-700 hover:text-pink-600'
              }`}>
                {task.text}
              </p>
              
              {task.pomodorosCompleted > 0 && (
                <div className="flex items-center gap-1 mt-1">
                  <i className="ri-time-line text-pink-400 text-sm"></i>
                  <span className="text-xs text-pink-600 font-medium">
                    {task.pomodorosCompleted} pomodoro{task.pomodorosCompleted !== 1 ? 's' : ''} completed
                  </span>
                </div>
              )}
            </div>
            
            <Button
              onClick={() => onDeleteTask(task.id)}
              variant="danger"
              size="sm"
              className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              <i className="ri-delete-bin-line"></i>
            </Button>
          </div>
          
          {activeTaskId === task.id && (
            <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-300 to-rose-300 rounded-xl blur opacity-20 -z-10"></div>
          )}
        </div>
      ))}
    </div>
  );
}
