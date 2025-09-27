import React from 'react';

export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={onToggle}
          aria-checked={task.completed}
        />
        <span className="task-text">{task.text}</span>
      </label>

      <button className="delete-btn" onClick={onDelete} aria-label={`Delete ${task.text}`}>
        ✕
      </button>
    </li>
  );
}
