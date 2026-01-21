import { UserCard } from './UserCard'
import { CommentForm } from './CommentForm'
import type { Comment } from '../api/types'
import { addReply } from '../services/threadService'

// Renders replies and the form; also updates reply count in parent when
interface CommentThreadProps {
  threadId: string
  comments: Comment[]
  onReplyAdded?: (c: Comment) => void
}

export function CommentThread({ threadId, comments, onReplyAdded }: CommentThreadProps) {
  const handleSubmit = async (text: string) => {
    const c = await addReply(threadId, text)
    onReplyAdded?.(c)
    return c
  }

  return (
    <div className="comment-thread">
      <ul>
        {comments.map((c) => (
          <li key={c.id}>
            <UserCard userId={c.authorId} />
            <span>{c.body}</span>
          </li>
        ))}
      </ul>
      <CommentForm threadId={threadId} onSubmit={handleSubmit} />
    </div>
  )
}
