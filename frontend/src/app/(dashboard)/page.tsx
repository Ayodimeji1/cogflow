'use client'

import { useState, useEffect } from 'react'
import { Flame } from 'lucide-react'
import { useMockData } from '@/hooks/use-mock-data'
import { ChatThread } from '@/components/dashboard/chat-thread'
import { ChatComposer } from '@/components/dashboard/chat-composer'
import type { Message } from '@/lib/types'

const CANNED_RESPONSES: Array<{ content: string; hasCitations: boolean }> = [
  {
    content:
      'Based on your uploaded materials, this concept is explored in detail in Chapter 3. The key insight is that understanding the foundational principles first makes the advanced applications much clearer [1].',
    hasCitations: true,
  },
  {
    content:
      "That's a nuanced point many learners find challenging. Let me break it down step by step so the reasoning is clear before we look at the formal definition.",
    hasCitations: false,
  },
  {
    content:
      'Your notes cover this topic thoroughly. The mathematical formulation gives us a precise way to think about it — rather than relying on intuition alone, we can derive the result analytically [1][2].',
    hasCitations: true,
  },
  {
    content:
      'Great question. This is one of those areas where the theory and practice diverge in interesting ways. From your Deep Learning Fundamentals notes, the standard treatment assumes stationarity — but real data often violates this.',
    hasCitations: false,
  },
]

export default function DashboardPage() {
  const { data, loading, error, refetch } = useMockData()
  const [messages, setMessages] = useState<Message[]>([])
  const [isTyping, setIsTyping] = useState(false)
  const [seeded, setSeeded] = useState(false)

  useEffect(() => {
    if (data && !seeded) {
      setMessages(data.chatSessions[0]?.messages ?? [])
      setSeeded(true)
    }
  }, [data, seeded])

  function handleSend(content: string) {
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, userMsg])
    setIsTyping(true)

    const delay = 1200 + Math.random() * 600
    setTimeout(() => {
      const pick = CANNED_RESPONSES[messages.length % CANNED_RESPONSES.length]
      const docId = data?.documents.find((d) => d.status === 'ready')?.id ?? 'doc-1'

      const aiMsg: Message = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: pick.content,
        timestamp: new Date().toISOString(),
        citations: pick.hasCitations
          ? [
              {
                id: `rc-${Date.now()}`,
                documentId: docId,
                pageNumber: 23 + Math.floor(Math.random() * 100),
                snippet:
                  'The foundational principle establishes that any sufficiently complex system can be decomposed into tractable sub-problems, each amenable to well-understood analytical methods.',
                score: 0.85 + Math.random() * 0.1,
              },
            ]
          : undefined,
      }
      setMessages((prev) => [...prev, aiMsg])
      setIsTyping(false)
    }, delay)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Chat header */}
      <div
        className="flex-shrink-0 flex items-center justify-between px-6 py-6"
        style={{
          background: '#13161F',
          borderBottom: '1px solid rgba(212,146,42,0.25)',
        }}
      >
        <div className="min-w-0">
          <h1
            className="font-display text-3xl font-semibold leading-tight truncate"
            style={{ color: '#E8E9ED', letterSpacing: '-0.03em' }}
          >
            {data?.chatSessions[0]?.title ?? 'Backpropagation Walkthrough'}
          </h1>
          <p className="text-xs font-mono-jetbrains mt-1" style={{ color: 'rgba(232,233,237,0.38)' }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
            {' · '}Cogflow AI Coach
          </p>
        </div>
        <div
          className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full ml-4"
          style={{
            background: 'rgba(212,146,42,0.12)',
            border: '1px solid rgba(212,146,42,0.25)',
          }}
        >
          <Flame className="w-3.5 h-3.5 text-cog-amber" />
          <span className="font-mono-jetbrains text-xs text-cog-amber font-medium">
            {data?.user.streak ?? 7} day streak
          </span>
        </div>
      </div>

      {/* Thread */}
      <ChatThread
        messages={messages}
        loading={loading}
        isTyping={isTyping}
        error={error}
        onRetry={refetch}
      />

      {/* Composer */}
      <ChatComposer onSend={handleSend} disabled={isTyping || loading} />
    </div>
  )
}
