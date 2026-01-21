import type { Thread } from '../api/types'

// Drag handles are in each row; on touch devices the parent might
interface BoardColumnProps {
  title: string
  threads: Thread[]
  onSelect?: (id: string) => void
}

export function BoardColumn({ title, threads, onSelect }: BoardColumnProps) {
  return (
    <div className="board-column">
      <h3>{title}</h3>
      <ul>
        {threads.map((t) => (
          <li key={t.id} onClick={() => onSelect?.(t.id)}>
            <span data-drag-handle>⋮⋮</span>
            <span>{t.title}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
