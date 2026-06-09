import type { Message } from '@/lib/types'

interface MessageBubbleProps {
  message: Message
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user'

  // Split content to inject citation markers inline
  // Citations appear as [1][2] etc. already embedded in the content string
  const hasCitations = message.citations && message.citations.length > 0

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-4`}>
      {!isUser && (
        <div
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center mr-2.5 mt-0.5"
          style={{
            background: 'rgba(78,205,196,0.12)',
            border: '1px solid rgba(78,205,196,0.25)',
          }}
        >
          <span className="font-display font-semibold text-cog-teal" style={{ fontSize: '14px', lineHeight: 1 }}>C</span>
        </div>
      )}

      <div
        className={`max-w-[76%] ${isUser ? 'rounded-2xl rounded-br-sm' : 'rounded-2xl rounded-bl-sm'} px-4 py-3`}
        style={
          isUser
            ? {
                background: 'rgba(212,146,42,0.22)',
                border: '1px solid rgba(212,146,42,0.35)',
                boxShadow: '0 2px 12px rgba(212,146,42,0.10)',
              }
            : {
                background: '#1A1E2C',
                border: '1px solid rgba(255,255,255,0.05)',
                boxShadow: '0 2px 12px rgba(0,0,0,0.3)',
              }
        }
      >
        <p
          className="text-sm leading-relaxed font-body whitespace-pre-wrap"
          style={{ color: isUser ? '#F5C77E' : 'rgba(232,233,237,0.9)' }}
        >
          {message.content}
        </p>

        {/* Citation markers — non-interactive in Phase 1 */}
        {/* TODO Phase 3: make citation markers interactive — clicking opens citation panel with source viewer */}
        {hasCitations && (
          <div className="flex flex-wrap gap-1.5 mt-2.5">
            {message.citations!.map((cit, idx) => (
              <span
                key={cit.id}
                className="inline-flex items-center gap-1 font-mono-jetbrains text-xs px-1.5 py-0.5 rounded"
                style={{
                  background: 'rgba(78,205,196,0.1)',
                  border: '1px solid rgba(78,205,196,0.2)',
                  color: '#4ECDC4',
                }}
                title={`p.${cit.pageNumber} · relevance ${Math.round(cit.score * 100)}%`}
              >
                [{idx + 1}]
                <span className="text-white/25">p.{cit.pageNumber}</span>
              </span>
            ))}
          </div>
        )}

        <p
          className="mt-2 font-mono-jetbrains text-xs"
          style={{ color: 'rgba(232,233,237,0.35)' }}
        >
          {new Date(message.timestamp).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
          })}
        </p>
      </div>
    </div>
  )
}
