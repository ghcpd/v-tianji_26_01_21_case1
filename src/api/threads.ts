import { request, requestV2 } from './client'
import type { Thread, ThreadRes, Comment, CommentItem, ApiListResponse, ApiPayload } from './types'

export async function fetchThreads(boardId: string): Promise<Thread[]> {
  const out = await request<ApiListResponse<ThreadRes>>(`/boards/${boardId}/threads`)
  return (out as any).data.map((t: ThreadRes) => ({
    id: t._id,
    title: t.subject,
    boardId: t.board,
    replyCount: t.replies,
  }))
}

export async function fetchThread(id: string): Promise<Thread> {
  const out = await requestV2<{ data: ThreadRes }>(`/threads/${id}`)
  const t = (out as any).data
  return { id: t._id, title: t.subject, boardId: t.board, replyCount: t.replies }
}

export async function patchThread(id: string, body: { title?: string }): Promise<Thread> {
  const out = await request<ApiPayload<ThreadRes>>(`/threads/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  })
  const t = (out as any).payload
  return { id: t._id, title: t.subject, boardId: t.board, replyCount: t.replies }
}

export async function fetchComments(threadId: string): Promise<Comment[]> {
  const out = await request<{ data: CommentItem[] }>(`/threads/${threadId}/comments`)
  return (out as any).data.map((c: CommentItem) => ({
    id: c._id,
    body: c.content,
    authorId: c.userId,
    createdAt: new Date(c.created).toISOString(),
    threadId: c.thread,
  }))
}

// Accepts body or content depending on
export async function postComment(threadId: string, body: { body?: string; content?: string }): Promise<Comment> {
  const res = await request<{ data: CommentItem }>(`/threads/${threadId}/comments`, {
    method: 'POST',
    body: JSON.stringify(body.body != null ? { body } : { content: body.content }),
  })
  const c = (res as any).data
  return {
    id: c._id,
    body: c.content,
    authorId: c.userId,
    createdAt: new Date(c.created).toISOString(),
    threadId: c.thread,
  }
}
