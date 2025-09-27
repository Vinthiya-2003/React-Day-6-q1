import React, { useState, useEffect } from 'react';
import TaskItem from './TaskItem';

const initialTasks = [
  { id: 1, text: 'Buy groceries', completed: false },
  { id: 2, text: 'Read a chapter', completed: true },
  { id: 3, text: 'Walk the dog', completed: false },
];

export default function TaskManager() {
  // load from localStorage if present, otherwise use initialTasks
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('tasks');
    return saved ? JSON.parse(saved) : initialTasks;
  });
  const [newText, setNewText] = useState('');

  // persist whenever tasks change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Toggle completed boolean
  function toggleComplete(id) {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  // Add new task
  function addTask(e) {
    e.preventDefault();
    const text = newText.trim();
    if (!text) return;
    const newTask = { id: Date.now(), text, completed: false };
    setTasks(prev => [newTask, ...prev]);
    setNewText('');
  }

  // Delete task
  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  return (
    <div className="task-manager">
      <h2>Task Manager</h2>

      <form className="task-form" onSubmit={addTask}>
        <input
          value={newText}
          onChange={e => setNewText(e.target.value)}
          placeholder="Add new task..."
          aria-label="New task"
        />
        <button type="submit">Add</button>
      </form>

      <ul className="task-list">
        {tasks.length === 0 ? (
          <li className="empty">No tasks — add one!</li>
        ) : (
          tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={() => toggleComplete(task.id)}
              onDelete={() => deleteTask(task.id)}
            />
          ))
        )}
      </ul>
    </div>
  );
}
