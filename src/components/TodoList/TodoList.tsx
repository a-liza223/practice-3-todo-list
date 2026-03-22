import type { Todo } from '../../types/todo'
import { TodoItem } from '../TodoItem/TodoItem'
import { EmptyState } from '../EmptyState/EmptyState'
import './TodoList.css'

interface TodoListProps {
  todos: Todo[]
  onToggle: (id: number) => void
  onDelete: (id: number) => void
}

export function TodoList({ todos, onToggle, onDelete }: TodoListProps) {
  return (
    <ul className="todo-list">
      {todos.length === 0 ? (
        <EmptyState />
      ) : (
        todos.map((todo, index) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            index={index}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))
      )}
    </ul>
  )
}
