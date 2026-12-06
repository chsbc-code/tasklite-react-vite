import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { TodoForm } from './components/TodoForm';
import { FilterBar } from './components/FilterBar';
import { TodoList } from './components/TodoList';

const STORAGE_KEY = 'tasklite_todos_v1';

function loadInitialTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item) =>
          item &&
          typeof item.id === 'string' &&
          typeof item.text === 'string' &&
          typeof item.completed === 'boolean'
      )
      .map((item) => ({
        ...item,
        category: typeof item.category === 'string' ? item.category : 'Personal',
        priority: typeof item.priority === 'string' ? item.priority : 'medium',
        dueDate: typeof item.dueDate === 'string' ? item.dueDate : null,
      }));
  } catch (err) {
    console.warn('TaskLite: Failed to load tasks from localStorage.', err);
    return [];
  }
}

function generateId() {
  return `todo_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

export default function App() {
  const [todos, setTodos] = useState(loadInitialTodos);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
    } catch (err) {
      console.error('TaskLite: Failed to save tasks to localStorage.', err);
    }
  }, [todos]);

  const handleAddTodo = ({ text, category, priority, dueDate }) => {
    const newTodo = {
      id: generateId(),
      text,
      category,
      priority,
      dueDate,
      completed: false,
      createdAt: Date.now(),
    };
    setTodos((prev) => [newTodo, ...prev]);
  };

  const handleToggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const handleClearCompleted = () => {
    setTodos((prev) => prev.filter((todo) => !todo.completed));
  };

  const totalCount = todos.length;
  const completedCount = todos.filter((todo) => todo.completed).length;
  const activeCount = totalCount - completedCount;

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleTodos = todos.filter((todo) => {
    if (filter === 'active' && todo.completed) return false;
    if (filter === 'completed' && !todo.completed) return false;
    if (normalizedQuery) {
      const matchesText = todo.text.toLowerCase().includes(normalizedQuery);
      const matchesCategory = (todo.category || '').toLowerCase().includes(normalizedQuery);
      return matchesText || matchesCategory;
    }
    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200 px-4 py-10 text-slate-900 dark:from-slate-900 dark:to-slate-950 dark:text-slate-50">
      <main className="mx-auto flex w-full max-w-2xl flex-col gap-6" role="main">
        <Header completedCount={completedCount} totalCount={totalCount} />

        <section
          className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 dark:border-slate-700 dark:bg-slate-900 dark:shadow-black/40"
          aria-label="Task Management"
        >
          <TodoForm onAddTodo={handleAddTodo} />

          <FilterBar
            filter={filter}
            onFilterChange={setFilter}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            counts={{
              all: totalCount,
              active: activeCount,
              completed: completedCount,
            }}
          />

          <TodoList
            todos={visibleTodos}
            totalCount={totalCount}
            filter={filter}
            searchQuery={searchQuery}
            onToggle={handleToggleTodo}
            onDelete={handleDeleteTodo}
          />

          <footer className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-3.5 text-xs font-medium text-slate-500 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-400">
            <span>
              {activeCount} {activeCount === 1 ? 'item' : 'items'} left
            </span>
            <button
              type="button"
              onClick={handleClearCompleted}
              disabled={completedCount === 0}
              className={`rounded-lg px-2.5 py-1 transition ${
                completedCount > 0
                  ? 'text-slate-600 hover:bg-red-50 hover:text-red-600 dark:text-slate-300 dark:hover:bg-red-500/15 dark:hover:text-red-400 cursor-pointer'
                  : 'invisible opacity-0'
              }`}
            >
              Clear Completed
            </button>
          </footer>
        </section>
      </main>
    </div>
  );
}
