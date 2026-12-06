import { Calendar, Check, Trash2 } from 'lucide-react';

const PRIORITY_STYLES = {
  high: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
  medium:
    'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  low: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30',
};

function formatRelativeTime(timestamp) {
  if (!timestamp) return '';
  const diffSeconds = Math.floor((Date.now() - timestamp) / 1000);
  if (diffSeconds < 60) return 'just now';
  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;
  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return new Date(timestamp).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
}

function isOverdue(dueDate, completed) {
  if (!dueDate || completed) return false;
  const today = new Date().toISOString().split('T')[0];
  return dueDate < today;
}

export function TodoItem({ todo, onToggle, onDelete }) {
  const overdue = isOverdue(todo.dueDate, todo.completed);
  const priorityStyle = PRIORITY_STYLES[todo.priority] || PRIORITY_STYLES.medium;

  return (
    <li className="group flex items-start gap-3 border-b border-slate-100 px-5 py-3.5 transition-colors last:border-b-0 hover:bg-slate-50/80 dark:border-slate-700/70 dark:hover:bg-slate-800/60">
      <button
        type="button"
        role="checkbox"
        aria-checked={todo.completed}
        aria-label={`Mark "${todo.text}" as ${todo.completed ? 'incomplete' : 'complete'}`}
        onClick={() => onToggle(todo.id)}
        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition cursor-pointer ${
          todo.completed
            ? 'border-emerald-500 bg-emerald-500 text-white'
            : 'border-slate-300 bg-white hover:border-indigo-500 dark:border-slate-600 dark:bg-slate-800 dark:hover:border-indigo-400'
        }`}
      >
        {todo.completed && <Check className="h-3.5 w-3.5 stroke-[3]" />}
      </button>

      <div className="min-w-0 flex-1">
        <p
          className={`break-words text-sm font-medium transition-colors sm:text-[15px] ${
            todo.completed
              ? 'text-slate-400 line-through dark:text-slate-500'
              : 'text-slate-800 dark:text-slate-100'
          }`}
        >
          {todo.text}
        </p>

        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px]">
          {todo.category && (
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-medium text-slate-600 dark:bg-slate-700/70 dark:text-slate-300">
              {todo.category}
            </span>
          )}

          {todo.priority && (
            <span className={`rounded-md border px-2 py-0.5 font-semibold capitalize ${priorityStyle}`}>
              {todo.priority}
            </span>
          )}

          {todo.dueDate && (
            <span
              className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-medium ${
                overdue
                  ? 'bg-red-50 text-red-600 dark:bg-red-500/15 dark:text-red-300'
                  : 'bg-slate-100 text-slate-500 dark:bg-slate-700/70 dark:text-slate-400'
              }`}
            >
              <Calendar className="h-3 w-3" aria-hidden="true" />
              <span>
                {overdue ? 'Overdue: ' : 'Due '}
                {todo.dueDate}
              </span>
            </span>
          )}

          {todo.createdAt && (
            <span className="text-slate-400 dark:text-slate-500">
              • {formatRelativeTime(todo.createdAt)}
            </span>
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        title="Delete task"
        aria-label={`Delete task: "${todo.text}"`}
        className="rounded-lg p-1.5 text-slate-400 opacity-75 transition hover:bg-red-50 hover:text-red-600 group-hover:opacity-100 dark:hover:bg-red-500/15 dark:hover:text-red-400 cursor-pointer"
      >
        <Trash2 className="h-4 w-4" />
      </button>
    </li>
  );
}
