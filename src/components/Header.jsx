import { CheckSquare } from 'lucide-react';

export function Header({ completedCount, totalCount }) {
  const formattedDate = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  return (
    <header className="flex items-center justify-between px-1">
      <div className="flex items-center gap-3">
        <span
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/30"
          aria-hidden="true"
        >
          <CheckSquare className="h-5 w-5" />
        </span>
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            TaskLite
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">{formattedDate}</p>
        </div>
      </div>

      <div
        className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:border-indigo-500/30 dark:bg-indigo-500/15 dark:text-indigo-300"
        aria-label="Task progress"
      >
        <span>{completedCount}</span>/<span>{totalCount}</span> done
      </div>
    </header>
  );
}
