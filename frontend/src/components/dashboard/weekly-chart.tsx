import type { DayHours } from '@/lib/types'

interface WeeklyChartProps {
  data: DayHours[]
}

const TODAY_INDEX = new Date().getDay() === 0 ? 6 : new Date().getDay() - 1

export function WeeklyChart({ data }: WeeklyChartProps) {
  if (data.length === 0) return null

  const maxHours = Math.max(...data.map((d) => d.hours), 0.1)
  const chartH = 60
  const labelH = 16
  const totalH = chartH + labelH + 4
  const barW = 24
  const gap = 16
  const totalW = data.length * barW + (data.length - 1) * gap

  return (
    <div className="w-full">
      <svg
        viewBox={`0 0 ${totalW} ${totalH}`}
        width="100%"
        preserveAspectRatio="xMidYMid meet"
        aria-label="Weekly study hours"
      >
        {data.map((d, i) => {
          const barH = Math.max((d.hours / maxHours) * chartH, 2)
          const x = i * (barW + gap)
          const y = chartH - barH
          const isToday = i === TODAY_INDEX
          const fill = isToday ? '#D4922A' : 'rgba(78,205,196,0.38)'
          const textFill = isToday ? '#D4922A' : 'rgba(232,233,237,0.35)'

          return (
            <g key={d.day}>
              <rect
                x={x}
                y={y}
                width={barW}
                height={barH}
                rx={4}
                ry={4}
                fill={fill}
              />
              <text
                x={x + barW / 2}
                y={totalH - 2}
                textAnchor="middle"
                fontSize={9}
                fill={textFill}
                fontFamily="var(--font-jetbrains), 'JetBrains Mono', Menlo, monospace"
              >
                {d.day}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
