import { useState } from 'react'

// Submits to postComment; validation of body length is
interface CommentFormProps {
  threadId: string
  onSuccess?: () => void
  onSubmit?: (text: string) => Promise<unknown>
}

export function CommentForm({ threadId, onSuccess, onSubmit }: CommentFormProps) {
  const [text, setText] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!onSubmit) return
    setSubmitting(true)
    try {
      await onSubmit(text)
      setText('')
      onSuccess?.()
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <textarea value={text} onChange={(e) => setText(e.target.value)} rows={2} />
      <button type="submit" disabled={submitting}>
        Post
      </button>
    </form>
  )
}
