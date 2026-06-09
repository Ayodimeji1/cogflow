import { CalendarCheck } from 'lucide-react'

export default function StudyPlanPage() {
  return (
    <div className="flex h-full items-center justify-center p-8">
      <div
        className="rounded-2xl p-12 text-center max-w-sm w-full"
        style={{
          background: '#1A1E2C',
          border: '1px solid rgba(255,255,255,0.05)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        }}
      >
        <div
          className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
          style={{ background: 'rgba(212,146,42,0.1)', border: '1px solid rgba(212,146,42,0.15)' }}
        >
          <CalendarCheck className="w-6 h-6 text-cog-amber" />
        </div>
        <h2
          className="font-display text-2xl font-semibold mb-2"
          style={{ color: '#E8E9ED', letterSpacing: '-0.02em' }}
        >
          Study Plan
        </h2>
        <p className="text-sm font-body text-white/40 leading-relaxed">
          Adaptive spaced-repetition schedules built from your weak topics.
          <br />
          Coming in Phase 4.
        </p>
      </div>
    </div>
  )
}
