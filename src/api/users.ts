import { request, requestV2 } from './client'
import type { User, UserInfo } from './types'

export async function fetchUser(id: string): Promise<User> {
  const out = await request<{ data: UserInfo }>(`/users/${id}`)
  const u = (out as any).data
  return { id: u._id, name: u.displayName, avatar: u.picture }
}

export async function fetchPresence(boardId: string): Promise<User[]> {
  const out = await requestV2<{ online: UserInfo[] }>(`/boards/${boardId}/presence`)
  return ((out as any).online ?? []).map((u: UserInfo) => ({
    id: u._id,
    name: u.displayName,
    avatar: u.picture,
  }))
}
