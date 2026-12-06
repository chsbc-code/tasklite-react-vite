import { PlusCircle } from 'lucide-react';
import { TodoItem } from './TodoItem';

export function TodoList({ todos, totalCount, filter, searchQuery, onToggle, onDelete }) {
  if (todos.length === 0) {
    const isFiltered = totalCount > 0 && (filter !== 'all' || searchQuery.trim() !== '');

    return (
      <div className="flex flex-col items-center justify-center px-6 py-12 text-center" aria-live="polite">
        <PlusCircle className="mb-3 h-10 w-10 text-slate-300 dark:text-slate-600" aria-hidden="true" />
        <h2 className="text-base font-semibold text-slate-800 dark:text-slate-100">
          {isFiltered ? 'No matching tasks' : 'All caught up!'}
        </h2>
        <p className="mt-1 max-w-xs text-sm text-slate-500 dark:text-slate-400">
          {isFiltered
            ? 'Try adjusting your status filter or search query.'
            : 'No tasks yet. Add a task above to get started.'}
        </p>
      </div>
    );
  }

  return (
    <ul className="divide-y divide-slate-100 dark:divide-slate-700/70" aria-label="Tasks list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}
