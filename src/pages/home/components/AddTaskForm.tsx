
import { useState } from 'react';

interface AddTaskFormProps {
  onAddTask: (text: string) => void;
}

export default function AddTaskForm({ onAddTask }: AddTaskFormProps) {
  const [taskText, setTaskText] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskText.trim()) {
      onAddTask(taskText.trim());
      setTaskText('');
      setIsExpanded(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setTaskText('');
      setIsExpanded(false);
    }
  };

  if (!isExpanded) {
    return (
      <button
        onClick={() => setIsExpanded(true)}
        className="w-full p-4 border-2 border-dashed border-slate-300 rounded-lg text-slate-500 hover:border-blue-400 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200 flex items-center justify-center gap-2"
      >
        <i className="ri-add-line text-lg"></i>
        <span>Add a task</span>
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg border-2 border-blue-200 p-4 shadow-sm">
      <textarea
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="What would you like to focus on?"
        className="w-full resize-none border-none outline-none text-slate-800 placeholder-slate-400 text-sm"
        rows={3}
        maxLength={200}
        autoFocus
      />
      
      <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100">
        <div className="text-xs text-slate-400">
          {taskText.length}/200 characters
        </div>
        
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setTaskText('');
              setIsExpanded(false);
            }}
            className="px-3 py-1 text-sm text-slate-500 hover:text-slate-700 transition-colors"
          >
            Cancel
          </button>
          
          <button
            type="submit"
            disabled={!taskText.trim()}
            className="px-4 py-1 bg-blue-500 text-white text-sm rounded-md hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Add Task
          </button>
        </div>
      </div>
    </form>
  );
}
