'use client'

import { useRef, useEffect } from 'react'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Skeleton } from '@/components/ui/skeleton'
import { MessageBubble } from './message-bubble'
import type { Message } from '@/lib/types'

interface ChatThreadProps {
  messages: Message[]
  loading: boolean
  isTyping: boolean
  error: string | null
  onRetry: () => void
}

function SkeletonBubble({ align, width }: { align: 'left' | 'right'; width: string }) {
  return (
    <div className={`flex ${align === 'right' ? 'justify-end' : 'justify-start'} mb-4`}>
      {align === 'left' && (
        <Skeleton className="w-7 h-7 rounded-full mr-2.5 flex-shrink-0" style={{ background: 'rgba(255,255,255,0.06)' }} />
      )}
      <div style={{ width }}>
        <Skeleton
          className="h-16 rounded-2xl"
          style={{
            background: 'rgba(255,255,255,0.05)',
            animation: 'cog-shimmer 1.8s ease-in-out infinite',
          }}
        />
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex justify-start mb-4">
      <div
        className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center mr-2.5 mt-0.5"
        style={{
          background: 'rgba(212,146,42,0.15)',
          border: '1px solid rgba(212,146,42,0.25)',
        }}
      >
        <span className="text-cog-amber font-mono-jetbrains text-xs font-medium">AI</span>
      </div>
      <div
        className="flex items-center gap-1.5 px-4 py-3 rounded-2xl rounded-bl-sm"
        style={{
          background: '#1A1E2C',
          border: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="block w-1.5 h-1.5 rounded-full bg-cog-amber"
            style={{
              animation: 'cog-bounce 1.2s ease-in-out infinite',
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export function ChatThread({ messages, loading, isTyping, error, onRetry }: ChatThreadProps) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div
          className="rounded-xl p-6 text-center max-w-xs"
          style={{ background: '#1A1E2C', border: '1px solid rgba(239,68,68,0.2)' }}
        >
          <p className="text-red-400 text-sm font-body mb-3">Failed to load conversation</p>
          <p className="text-white/30 text-xs font-body mb-4">{error}</p>
          <button
            onClick={onRetry}
            className="px-4 py-2 rounded-lg text-sm font-body text-cog-amber"
            style={{
              background: 'rgba(212,146,42,0.12)',
              border: '1px solid rgba(212,146,42,0.2)',
            }}
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex-1 p-6 overflow-hidden">
        <SkeletonBubble align="left" width="62%" />
        <SkeletonBubble align="right" width="48%" />
        <SkeletonBubble align="left" width="72%" />
      </div>
    )
  }

  if (!loading && messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="text-center">
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: 'rgba(212,146,42,0.08)', border: '1px solid rgba(212,146,42,0.15)' }}
          >
            <span className="text-cog-amber font-mono-jetbrains text-lg">?</span>
          </div>
          <p className="text-white/50 font-body text-sm">No messages yet.</p>
          <p className="text-white/25 font-body text-xs mt-1">Ask the AI tutor anything about your materials.</p>
        </div>
      </div>
    )
  }

  return (
    <ScrollArea className="flex-1">
      <div className="px-6 py-4">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>
    </ScrollArea>
  )
}
