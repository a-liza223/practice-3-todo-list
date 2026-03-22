import './EmptyState.css'

export function EmptyState() {
  return (
    <li className="empty-state">
      <span className="empty-icon">📋</span>
      <p>Список задач пуст</p>
      <span className="empty-hint">Добавьте первую задачу прямо сейчас</span>
    </li>
  )
}
