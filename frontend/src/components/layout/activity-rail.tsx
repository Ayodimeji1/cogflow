'use client'

import { Clock, Brain, Target, Flame } from 'lucide-react'
import { useMockData } from '@/hooks/use-mock-data'
import { Skeleton } from '@/components/ui/skeleton'
import { StatsCard } from '@/components/dashboard/stats-card'
import { WeeklyChart } from '@/components/dashboard/weekly-chart'
import { TaskItem } from '@/components/dashboard/task-item'
import type { Trend } from '@/lib/types'

export function ActivityRail() {
  const { data, loading, error } = useMockData()

  if (error) {
    return (
      <aside
        className="flex items-center justify-center h-screen p-4"
        style={{ background: '#0C0E14', borderLeft: '1px solid rgba(255,255,255,0.05)' }}
      >
        <p className="text-xs text-white/30 font-body text-center">{error}</p>
      </aside>
    )
  }

  return (
    <aside
      className="flex flex-col h-screen overflow-y-auto"
      style={{
        background: '#0C0E14',
        borderLeft: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      {/* Today's focus */}
      <div className="px-4 pt-5 pb-4">
        <div className="flex items-center mb-3">
          <p className="font-mono-jetbrains text-xs text-white/25 uppercase tracking-widest">
            Today&rsquo;s Focus
          </p>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 gap-2">
            {[0, 1, 2, 3].map((i) => (
              <Skeleton
                key={i}
                className="h-20 rounded-xl"
                style={{ background: 'rgba(255,255,255,0.04)', animation: 'cog-shimmer 1.8s ease-in-out infinite', animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
        ) : data ? (
          <div className="grid grid-cols-2 gap-2">
            <StatsCard
              icon={Clock}
              label="Focus time"
              value={Math.round(data.analytics.todayStats.focusMinutes)}
              unit="min"
            />
            <StatsCard
              icon={Brain}
              label="Sessions"
              value={data.analytics.todayStats.sessionsCompleted}
            />
            <StatsCard
              icon={Target}
              label="Recall"
              value={data.analytics.todayStats.recallScore}
              unit="%"
              trend={'up' as Trend}
            />
            <StatsCard
              icon={Flame}
              label="Streak"
              value={data.analytics.todayStats.streak}
              unit="days"
              trend={'up' as Trend}
            />
          </div>
        ) : null}
      </div>

      {/* Separator */}
      <div className="mx-4 h-px" style={{ background: 'rgba(255,255,255,0.04)' }} />

      {/* Weekly hours chart */}
      <div className="px-4 py-4">
        <p className="font-mono-jetbrains text-xs text-white/25 uppercase tracking-widest mb-3">
          Weekly Hours
        </p>
        {loading ? (
          <Skeleton
            className="h-20 rounded-xl w-full"
            style={{ background: 'rgba(255,255,255,0.04)', animation: 'cog-shimmer 1.8s ease-in-out infinite' }}
          />
        ) : data ? (
          <WeeklyChart data={data.analytics.weeklyHours} />
        ) : null}
      </div>

      {/* Separator */}
      <div className="mx-4 h-px" style={{ background: 'rgba(255,255,255,0.04)' }} />

      {/* Study tasks */}
      <div className="px-4 py-4 flex-1">
        <p className="font-mono-jetbrains text-xs text-white/25 uppercase tracking-widest mb-1">
          Upcoming Tasks
        </p>

        {loading ? (
          <div className="space-y-3 mt-2">
            {[0, 1, 2].map((i) => (
              <Skeleton
                key={i}
                className="h-12 rounded-lg"
                style={{ background: 'rgba(255,255,255,0.04)', animation: 'cog-shimmer 1.8s ease-in-out infinite', animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        ) : data ? (
          data.studyTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <p className="text-xs text-white/25 font-body">No pending tasks.</p>
            </div>
          ) : (
            <div className="divide-y" style={{ borderColor: 'rgba(255,255,255,0.04)' }}>
              {data.studyTasks.map((task) => (
                <TaskItem key={task.id} task={task} />
              ))}
            </div>
          )
        ) : null}
      </div>
    </aside>
  )
}
