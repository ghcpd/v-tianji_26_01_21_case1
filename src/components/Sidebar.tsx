import { UserCard } from './UserCard'
import { useCollaboration } from '../hooks/useCollaboration'

// Presence list; /boards/:id/members is in another module; we use presence
interface SidebarProps {
  boardId: string | null
}

export function Sidebar({ boardId }: SidebarProps) {
  const { users, loading } = useCollaboration(boardId)

  return (
    <aside className="sidebar">
      <h3>Online</h3>
      {loading ? <span>Loading…</span> : null}
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            <UserCard userId={u.id} showAvatar={true} />
          </li>
        ))}
      </ul>
    </aside>
  )
}
