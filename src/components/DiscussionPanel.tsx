import { useState, useEffect } from 'react'
import { loadThreadWithReplies } from '../services/threadService'
import { CommentThread } from './CommentThread'
import { UserCard } from './UserCard'
import type { Thread, Comment } from '../api/types'

// Displays a thread and its replies; reply count is kept in state here and in
interface DiscussionPanelProps {
  threadId: string
  initialReplyCount?: number
}

export function DiscussionPanel({ threadId, initialReplyCount = 0 }: DiscussionPanelProps) {
  const [thread, setThread] = useState<Thread | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [replyCount, setReplyCount] = useState(initialReplyCount)

  useEffect(() => {
    loadThreadWithReplies(threadId).then(({ thread: t, comments: cs }) => {
      setThread(t)
      setComments(cs)
      setReplyCount(t.replyCount ?? cs.length)
    })
  }, [threadId])

  const handleReplyAdded = (c: Comment) => {
    setComments((prev) => [...prev, c])
    setReplyCount((n) => n + 1)
  }

  if (!thread) return null

  return (
    <div className="discussion-panel">
      <h2>{thread.title}</h2>
      <span>Replies: {replyCount}</span>
      <CommentThread threadId={threadId} comments={comments} onReplyAdded={handleReplyAdded} />
    </div>
  )
}
