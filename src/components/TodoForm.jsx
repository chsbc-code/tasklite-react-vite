import { useEffect, useRef, useState } from 'react';
import { Calendar, Flag, Plus, Tag } from 'lucide-react';

const CATEGORIES = ['Personal', 'Work', 'Shopping', 'Health', 'Study'];
const PRIORITIES = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
];

export function TodoForm({ onAddTodo }) {
  const [text, setText] = useState('');
  const [category, setCategory] = useState('Personal');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();

    if (!trimmed) {
      setError('Task description cannot be empty.');
      inputRef.current?.focus();
      return;
    }

    if (trimmed.length > 200) {
      setError('Task is too long (maximum 200 characters).');
      inputRef.current?.focus();
      return;
    }

    onAddTodo({
      text: trimmed,
      category,
      priority,
      dueDate: dueDate || null,
    });

    setText('');
    setDueDate('');
    setError('');
    inputRef.current?.focus();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-b border-slate-200 p-5 dark:border-slate-700"
      noValidate
    >
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor="todo-input" className="sr-only">
          New task title
        </label>
        <input
          ref={inputRef}
          id="todo-input"
          type="text"
          value={text}
          onChange={(e) => {
            setText(e.target.value);
            if (error) setError('');
          }}
          placeholder="What needs to be done? (Press / to focus)"
          autoComplete="off"
          maxLength={200}
          aria-describedby={error ? 'validation-msg' : undefined}
          className={`flex-1 rounded-xl border bg-slate-50 px-4 py-3 text-base text-slate-900 placeholder-slate-400 outline-none transition focus:bg-white focus:ring-3 dark:bg-slate-800/70 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:bg-slate-800 ${
            error
              ? 'animate-shake border-red-500 focus:border-red-500 focus:ring-red-500/25'
              : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-500/20 dark:border-slate-700 dark:focus:border-indigo-400'
          }`}
        />
        <button
          type="submit"
          aria-label="Add new task"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:ring-3 focus:ring-indigo-500/30 focus:outline-none active:scale-[0.99] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add Task</span>
        </button>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs">
        <label className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
          <Tag className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="sr-only">Category</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Task category"
            className="bg-transparent font-medium outline-none cursor-pointer dark:bg-slate-800"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
          <Flag className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="sr-only">Priority</span>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            aria-label="Task priority"
            className="bg-transparent font-medium outline-none cursor-pointer dark:bg-slate-800"
          >
            {PRIORITIES.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label} Priority
              </option>
            ))}
          </select>
        </label>

        <label className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-slate-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
          <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span className="sr-only">Due date</span>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            aria-label="Optional due date"
            className="bg-transparent font-medium outline-none cursor-pointer"
          />
        </label>
      </div>

      {error && (
        <p
          id="validation-msg"
          role="alert"
          aria-live="polite"
          className="mt-2 px-1 text-xs font-medium text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </form>
  );
}
