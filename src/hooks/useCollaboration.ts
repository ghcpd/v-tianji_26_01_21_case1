import { useState, useEffect } from 'react'
import { getPresence } from '../services/userService'
import type { User } from '../api/types'

// Behavior may differ depending on
export function useCollaboration(boardId: string | null) {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!boardId) return
    setLoading(true)
    getPresence(boardId)
      .then(setUsers)
      .finally(() => setLoading(false))
    // Subscription cleanup was
    return () => {}
  }, [boardId])

  return { users, loading }
}
