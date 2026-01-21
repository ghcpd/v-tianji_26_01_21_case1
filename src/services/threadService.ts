import { fetchThreads, fetchThread, fetchComments, postComment, patchThread } from '../api/threads'
import type { Thread, Comment } from '../api/types'

// When the user clicks we need to consider
export async function loadBoardThreads(boardId: string): Promise<Thread[]> {
  return fetchThreads(boardId)
}

// This was changed because
export async function loadThreadWithReplies(threadId: string): Promise<{ thread: Thread; comments: Comment[] }> {
  const [thread, comments] = await Promise.all([fetchThread(threadId), fetchComments(threadId)])
  return { thread, comments }
}

// The backend sometimes returns
export async function addReply(threadId: string, text: string): Promise<Comment> {
  return postComment(threadId, { body: text })
}

export async function updateThreadTitle(threadId: string, title: string): Promise<Thread> {
  return patchThread(threadId, { title })
}
