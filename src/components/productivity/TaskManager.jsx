import React, { useState } from 'react';
import { Plus, Trash2, Check, Circle, Flag, Calendar, Tag } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import Button from '../ui/Button';
import Badge from '../ui/Badge';

const CATEGORIES_LIST = ['Insurance', 'Finance', 'General', 'Health', 'Work'];
const PRIORITIES = [
  { value: 'high', label: 'High', color: 'danger' },
  { value: 'medium', label: 'Medium', color: 'warning' },
  { value: 'low', label: 'Low', color: 'info' },
];

const TaskManager = () => {
  const { tasks, addTask, toggleTask, deleteTask } = useApp();
  const [newTaskText, setNewTaskText] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('General');
  const [newTaskPriority, setNewTaskPriority] = useState('medium');
  const [newTaskDueDate, setNewTaskDueDate] = useState('');
  const [filter, setFilter] = useState('all'); // all, active, completed
  const [showForm, setShowForm] = useState(false);

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    addTask({
      text: newTaskText.trim(),
      category: newTaskCategory,
      priority: newTaskPriority,
      dueDate: newTaskDueDate || null,
    });
    setNewTaskText('');
    setNewTaskDueDate('');
    setShowForm(false);
  };

  const filteredTasks = tasks.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });

  const activeTasks = tasks.filter(t => !t.completed).length;
  const completedTasks = tasks.filter(t => t.completed).length;

  return (
    <div className="space-y-6">
      {/* Stats Bar */}
      <div className="flex items-center gap-4 text-sm">
        <span className="text-slate-400">
          <span className="text-white font-bold">{activeTasks}</span> active
        </span>
        <span className="text-slate-400">
          <span className="text-emerald-400 font-bold">{completedTasks}</span> completed
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2">
        {['all', 'active', 'completed'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
              filter === f
                ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {f}
          </button>
        ))}

        <div className="flex-1" />

        <Button
          variant="primary"
          size="sm"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus className="h-4 w-4" />
          Add Task
        </Button>
      </div>

      {/* Add Task Form */}
      {showForm && (
        <form
          onSubmit={handleAdd}
          className="glass-panel rounded-xl p-4 space-y-4 animate-slide-down border border-slate-700/50"
        >
          <input
            type="text"
            placeholder="What do you need to do?"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            className="glass-input w-full px-4 py-3 rounded-lg text-sm text-white placeholder-slate-500"
            autoFocus
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs text-slate-400 font-semibold mb-1.5">
                <Tag className="h-3 w-3 inline mr-1" />
                Category
              </label>
              <select
                value={newTaskCategory}
                onChange={(e) => setNewTaskCategory(e.target.value)}
                className="glass-input w-full px-3 py-2 rounded-lg text-sm text-white bg-surface-900"
              >
                {CATEGORIES_LIST.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-400 font-semibold mb-1.5">
                <Flag className="h-3 w-3 inline mr-1" />
                Priority
              </label>
              <select
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value)}
                className="glass-input w-full px-3 py-2 rounded-lg text-sm text-white bg-surface-900"
              >
                {PRIORITIES.map((p) => (
                  <option key={p.value} value={p.value}>{p.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs text-slate-400 font-semibold mb-1.5">
                <Calendar className="h-3 w-3 inline mr-1" />
                Due Date
              </label>
              <input
                type="date"
                value={newTaskDueDate}
                onChange={(e) => setNewTaskDueDate(e.target.value)}
                className="glass-input w-full px-3 py-2 rounded-lg text-sm text-white bg-surface-900"
              />
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="ghost" size="sm" onClick={() => setShowForm(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              Add Task
            </Button>
          </div>
        </form>
      )}

      {/* Task List */}
      <div className="space-y-2">
        {filteredTasks.length === 0 ? (
          <div className="text-center py-12 text-slate-500">
            <Circle className="h-12 w-12 mx-auto mb-3 opacity-30" />
            <p className="text-sm">
              {filter === 'completed' ? 'No completed tasks yet' : 'No tasks yet. Add one above!'}
            </p>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const priorityConfig = PRIORITIES.find(p => p.value === task.priority) || PRIORITIES[1];
            const isOverdue = task.dueDate && !task.completed && new Date(task.dueDate) < new Date();

            return (
              <div
                key={task.id}
                className={`flex items-center gap-3 p-4 rounded-xl border transition-all group ${
                  task.completed
                    ? 'bg-surface-900/50 border-slate-800/50'
                    : 'glass-panel-light border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Checkbox */}
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`flex-shrink-0 h-5 w-5 rounded-full border-2 flex items-center justify-center transition-all ${
                    task.completed
                      ? 'bg-emerald-500 border-emerald-500'
                      : 'border-slate-600 hover:border-brand-500'
                  }`}
                >
                  {task.completed && <Check className="h-3 w-3 text-white" />}
                </button>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium ${
                      task.completed ? 'text-slate-500 line-through' : 'text-white'
                    }`}
                  >
                    {task.text}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant={priorityConfig.color}>{priorityConfig.label}</Badge>
                    <Badge variant="neutral">{task.category}</Badge>
                    {task.dueDate && (
                      <span className={`text-xs ${isOverdue ? 'text-red-400' : 'text-slate-500'}`}>
                        {isOverdue ? '⚠ Overdue: ' : ''}
                        {new Date(task.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </span>
                    )}
                  </div>
                </div>

                {/* Delete */}
                <button
                  onClick={() => deleteTask(task.id)}
                  className="flex-shrink-0 p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default TaskManager;
