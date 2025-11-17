
interface StatisticsProps {
  totalTasks: number;
  completedTasks: number;
  totalPomodoros: number;
}

export default function Statistics({ 
  totalTasks, 
  completedTasks, 
  totalPomodoros 
}: StatisticsProps) {
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-gradient-to-br from-pink-50 to-rose-50 p-4 rounded-xl border-2 border-pink-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-rose-500 rounded-lg flex items-center justify-center">
            <i className="ri-task-line text-white text-xl"></i>
          </div>
          <div>
            <p className="text-2xl font-bold text-pink-600">{totalTasks}</p>
            <p className="text-sm text-pink-500">Total Tasks</p>
          </div>
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-xl border-2 border-green-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center">
            <i className="ri-check-double-line text-white text-xl"></i>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-600">{completionRate}%</p>
            <p className="text-sm text-green-500">Completed</p>
          </div>
        </div>
      </div>
      
      <div className="bg-gradient-to-br from-purple-50 to-violet-50 p-4 rounded-xl border-2 border-purple-100">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-violet-500 rounded-lg flex items-center justify-center">
            <i className="ri-time-line text-white text-xl"></i>
          </div>
          <div>
            <p className="text-2xl font-bold text-purple-600">{totalPomodoros}</p>
            <p className="text-sm text-purple-500">Pomodoros</p>
          </div>
        </div>
      </div>
    </div>
  );
}
