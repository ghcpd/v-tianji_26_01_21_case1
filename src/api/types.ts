export interface User {
  id: string
  name: string
  avatar?: string
}

export interface UserInfo {
  _id: string
  displayName: string
  picture?: string
}

export interface Comment {
  id: string
  body: string
  authorId: string
  createdAt: string
  threadId?: string
}

export interface CommentItem {
  _id: string
  content: string
  userId: string
  created: number
  thread?: string
}

export interface Thread {
  id: string
  title: string
  boardId: string
  replyCount?: number
}

export interface ThreadRes {
  _id: string
  subject: string
  board: string
  replies?: number
}

export interface ApiListResponse<T> {
  data: T[]
  next?: string
}

export interface ApiSingleResponse<T> {
  data: T
}

export interface ApiPayload<T> {
  payload: T
  ok: boolean
}
