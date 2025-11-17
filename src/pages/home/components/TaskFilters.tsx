
interface TaskFiltersProps {
  currentFilter: 'all' | 'active' | 'completed';
  onFilterChange: (filter: 'all' | 'active' | 'completed') => void;
  taskCounts: {
    all: number;
    active: number;
    completed: number;
  };
}

export default function TaskFilters({ 
  currentFilter, 
  onFilterChange, 
  taskCounts 
}: TaskFiltersProps) {
  const filters = [
    { key: 'all' as const, label: 'All', count: taskCounts.all },
    { key: 'active' as const, label: 'Active', count: taskCounts.active },
    { key: 'completed' as const, label: 'Completed', count: taskCounts.completed },
  ];

  return (
    <div className="flex justify-center mb-6">
      <div className="inline-flex bg-white rounded-full p-1 shadow-lg border-2 border-pink-100">
        {filters.map((filter) => (
          <button
            key={filter.key}
            onClick={() => onFilterChange(filter.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer ${
              currentFilter === filter.key
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md'
                : 'text-pink-600 hover:bg-pink-50'
            }`}
          >
            {filter.label} ({filter.count})
          </button>
        ))}
      </div>
    </div>
  );
}
