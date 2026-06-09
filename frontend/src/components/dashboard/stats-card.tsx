import type { Trend } from '@/lib/types'
import { TrendingUp, TrendingDown, Minus } from 'lucide-react'

interface StatsCardProps {
  icon: React.ElementType
  label: string
  value: string | number
  trend?: Trend
  unit?: string
}

const trendConfig: Record<Trend, { icon: React.ElementType; color: string }> = {
  up:     { icon: TrendingUp,   color: 'text-cog-teal' },
  down:   { icon: TrendingDown, color: 'text-cog-amber' },
  stable: { icon: Minus,        color: 'text-white/30' },
}

export function StatsCard({ icon: Icon, label, value, trend, unit }: StatsCardProps) {
  const TrendIcon = trend ? trendConfig[trend].icon : null
  const trendColor = trend ? trendConfig[trend].color : ''

  return (
    <div
      className="relative rounded-xl p-4 overflow-hidden"
      style={{
        background: '#1A1E2C',
        border: '1px solid rgba(255,255,255,0.05)',
        boxShadow: '0 4px 16px rgba(212,146,42,0.06), 0 1px 4px rgba(0,0,0,0.4)',
      }}
    >
      <div className="flex items-start justify-between mb-3">
        <div
          className="flex items-center justify-center w-8 h-8 rounded-lg"
          style={{ background: 'rgba(212,146,42,0.12)' }}
        >
          <Icon className="w-4 h-4 text-cog-amber" />
        </div>
        {TrendIcon && (
          <TrendIcon className={`w-3.5 h-3.5 ${trendColor}`} />
        )}
      </div>

      <div className="flex items-baseline gap-1">
        <span
          className="font-mono-jetbrains text-2xl font-medium leading-none"
          style={{ color: '#E8E9ED' }}
        >
          {value}
        </span>
        {unit && (
          <span className="text-xs text-white/35 font-body">{unit}</span>
        )}
      </div>
      <p className="mt-1.5 text-xs text-white/40 font-body tracking-wide uppercase">
        {label}
      </p>
    </div>
  )
}
