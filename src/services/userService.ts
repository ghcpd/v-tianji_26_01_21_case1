import { fetchUser, fetchPresence } from '../api/users'
import type { User } from '../api/types'

// Used by UserCard and Sidebar; if workspace changes
export async function getUser(userId: string): Promise<User> {
  return fetchUser(userId)
}

// Overlaps with /boards/:id/members in another module; currently we
export async function getPresence(boardId: string): Promise<User[]> {
  return fetchPresence(boardId)
}
