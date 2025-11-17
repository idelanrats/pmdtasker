
import { useState } from 'react';
import Button from '../../../components/base/Button';
import Input from '../../../components/base/Input';

interface TaskFormProps {
  onAddTask: (text: string) => void;
}

export default function TaskForm({ onAddTask }: TaskFormProps) {
  const [taskText, setTaskText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskText.trim()) {
      onAddTask(taskText);
      setTaskText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-3">
        <div className="flex-1">
          <Input
            type="text"
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            placeholder="Add a new task..."
            className="text-sm"
          />
        </div>
        <Button type="submit" disabled={!taskText.trim()}>
          <i className="ri-add-line mr-1"></i>
          Add Task
        </Button>
      </div>
    </form>
  );
}
