import { useState, useEffect } from 'react'
import { loadBoardThreads } from './services/threadService'
import { BoardColumn } from './components/BoardColumn'
import { DiscussionPanel } from './components/DiscussionPanel'
import { Sidebar } from './components/Sidebar'
import type { Thread } from './api/types'

const BOARD_ID = 'b1'

export default function App() {
  const [threads, setThreads] = useState<Thread[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)

  useEffect(() => {
    loadBoardThreads(BOARD_ID).then(setThreads)
  }, [])

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <main style={{ flex: 1, padding: 16 }}>
        <BoardColumn title="Threads" threads={threads} onSelect={setSelectedId} />
        {selectedId && <DiscussionPanel threadId={selectedId} />}
      </main>
      <Sidebar boardId={BOARD_ID} />
    </div>
  )
}
