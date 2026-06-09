'use client'

import { useState, useRef } from 'react'
import { SendHorizonal } from 'lucide-react'

interface ChatComposerProps {
  onSend: (content: string) => void
  disabled?: boolean
}

export function ChatComposer({ onSend, disabled = false }: ChatComposerProps) {
  const [value, setValue] = useState('')
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function handleSend() {
    const trimmed = value.trim()
    if (!trimmed || disabled) return
    onSend(trimmed)
    setValue('')
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setValue(e.target.value)
    const el = e.target
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const canSend = value.trim().length > 0 && !disabled

  return (
    <div
      className="flex-shrink-0 p-4"
      style={{
        background: '#13161F',
        borderTop: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      <div
        className="flex items-end gap-3 rounded-xl px-4 py-3"
        style={{
          background: '#1A1E2C',
          border: `1px solid ${disabled ? 'rgba(255,255,255,0.04)' : 'rgba(212,146,42,0.18)'}`,
          boxShadow: disabled ? 'none' : '0 0 0 1px rgba(212,146,42,0.06), 0 4px 16px rgba(0,0,0,0.3)',
          opacity: disabled ? 0.7 : 1,
        }}
      >
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          disabled={disabled}
          placeholder="Ask about your materials…"
          className="flex-1 resize-none bg-transparent text-sm font-body leading-relaxed text-white/85 placeholder:text-white/25 focus:outline-none disabled:cursor-not-allowed"
          style={{ maxHeight: '160px', overflowY: 'auto' }}
          aria-label="Message input"
        />
        <button
          onClick={handleSend}
          disabled={!canSend}
          className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center"
          style={{
            background: '#D4922A',
            opacity: canSend ? 1 : 0.35,
            cursor: canSend ? 'pointer' : 'not-allowed',
            boxShadow: canSend ? '0 2px 12px rgba(212,146,42,0.35)' : 'none',
            transition: 'opacity 150ms ease, box-shadow 150ms ease',
          }}
          aria-label="Send message"
        >
          <SendHorizonal className="w-3.5 h-3.5" style={{ color: '#0C0E14' }} />
        </button>
      </div>
      <p className="mt-2 text-center font-mono-jetbrains text-xs text-white/30">
        Enter to send · Shift+Enter for new line
      </p>
    </div>
  )
}
