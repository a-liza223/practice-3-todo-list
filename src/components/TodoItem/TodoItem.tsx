import type { Todo } from '../../types/todo'
import './TodoItem.css'

interface TodoItemProps {
  todo: Todo
  index: number
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export function TodoItem({ todo, index, onToggle, onDelete }: TodoItemProps) {
  return (
    <li
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <label className="todo-label">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
        />
        <span className="checkbox-custom"></span>
        <span className="todo-text">{todo.text}</span>
      </label>
      <button
        className="delete-btn"
        onClick={() => onDelete(todo.id)}
        title="Удалить"
        aria-label="Удалить задачу"
      >
        <svg viewBox="0 0 24 24" width="18" height="18">
          <path fill="currentColor" d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/>
        </svg>
      </button>
    </li>
  )
}
