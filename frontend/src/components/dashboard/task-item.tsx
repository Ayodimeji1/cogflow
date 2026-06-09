import type { StudyTask, Priority } from '@/lib/types'

interface TaskItemProps {
  task: StudyTask
  onToggle?: (id: string) => void
}

const priorityStyles: Record<Priority, { pill: string; dot: string }> = {
  high:   { pill: 'bg-cog-amber/10 text-cog-amber border border-cog-amber/20',  dot: 'bg-cog-amber' },
  medium: { pill: 'bg-cog-teal/10 text-cog-teal border border-cog-teal/20',     dot: 'bg-cog-teal' },
  low:    { pill: 'bg-white/5 text-white/40 border border-white/10',             dot: 'bg-white/20' },
}

function formatDueDate(dateStr: string): string {
  const due = new Date(dateStr)
  const now = new Date()
  const diffMs = due.getTime() - now.getTime()
  const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays < 0) return 'Overdue'
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Tomorrow'
  if (diffDays <= 7) return `In ${diffDays} days`
  return due.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function TaskItem({ task, onToggle }: TaskItemProps) {
  const { pill, dot } = priorityStyles[task.priority]
  const isOverdue = new Date(task.dueDate) < new Date() && !task.completed

  return (
    <div
      className={`flex items-start gap-3 py-2.5 ${task.completed ? 'opacity-45' : ''}`}
    >
      {/* Completion toggle */}
      <button
        onClick={() => onToggle?.(task.id)}
        className="mt-0.5 flex-shrink-0 w-4 h-4 rounded-full border flex items-center justify-center"
        style={{
          borderColor: task.completed ? '#D4922A' : 'rgba(255,255,255,0.15)',
          background: task.completed ? 'rgba(212,146,42,0.15)' : 'transparent',
          cursor: onToggle ? 'pointer' : 'default',
        }}
        aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
      >
        {task.completed && (
          <div className="w-1.5 h-1.5 rounded-full bg-cog-amber" />
        )}
      </button>

      <div className="flex-1 min-w-0">
        <p
          className={`text-sm leading-snug font-body ${task.completed ? 'line-through text-white/30' : 'text-white/85'}`}
        >
          {task.title}
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span className={`inline-flex items-center gap-1 text-xs px-1.5 py-0.5 rounded-full font-body ${pill}`}>
            <span className={`w-1 h-1 rounded-full ${dot}`} />
            {task.priority}
          </span>
          <span
            className={`text-xs font-mono-jetbrains ${isOverdue ? 'text-red-400' : 'text-white/30'}`}
          >
            {formatDueDate(task.dueDate)}
          </span>
        </div>
      </div>
    </div>
  )
}
