import { useState, useEffect } from 'react'
import { getUser } from '../services/userService'
import type { User } from '../api/types'

// Rendered in DiscussionPanel, CommentThread, and Sidebar; cache
interface UserCardProps {
  userId: string
  showAvatar?: boolean
}

export function UserCard({ userId, showAvatar = true }: UserCardProps) {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    getUser(userId).then(setUser)
  }, [userId])

  if (!user) return null

  return (
    <span className="user-card">
      {showAvatar && user.avatar && <img src={user.avatar} alt="" width={20} height={20} />}
      <span>{user.name}</span>
    </span>
  )
}
