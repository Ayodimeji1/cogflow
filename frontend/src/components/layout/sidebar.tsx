'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  MessageSquare,
  BookOpen,
  BarChart2,
  CalendarCheck,
  Settings,
  Zap,
} from 'lucide-react'
import { useMockData } from '@/hooks/use-mock-data'
import { Skeleton } from '@/components/ui/skeleton'

const NAV_ITEMS = [
  { label: 'Coach Chat',  href: '/',            icon: MessageSquare },
  { label: 'Library',     href: '/library',     icon: BookOpen      },
  { label: 'Analytics',   href: '/analytics',   icon: BarChart2     },
  { label: 'Study Plan',  href: '/study-plan',  icon: CalendarCheck },
  { label: 'Settings',    href: '/settings',    icon: Settings      },
] as const

export function Sidebar() {
  const pathname = usePathname()
  const { data, loading } = useMockData()

  function isActive(href: string): boolean {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <aside
      className="flex flex-col h-full overflow-hidden"
      style={{
        background: '#0C0E14',
        borderRight: '1px solid rgba(255,255,255,0.05)',
      }}
    >
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-5 py-5">
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
          style={{
            background: 'linear-gradient(135deg, #D4922A 0%, rgba(212,146,42,0.6) 100%)',
            boxShadow: '0 2px 8px rgba(212,146,42,0.3)',
          }}
        >
          <Zap className="w-4 h-4 text-cog-base" fill="currentColor" />
        </div>
        <span
          className="font-display text-lg font-semibold tracking-tight"
          style={{ color: '#E8E9ED', letterSpacing: '-0.02em' }}
        >
          Cogflow
        </span>
      </div>

      {/* Label */}
      <p className="px-5 mb-2 font-mono-jetbrains text-xs text-white/25 uppercase tracking-widest">
        Navigation
      </p>

      {/* Nav */}
      <nav className="flex-1 px-3 overflow-y-auto">
        <ul className="space-y-0.5">
          {NAV_ITEMS.map(({ label, href, icon: Icon }) => {
            const active = isActive(href)
            return (
              <li key={href}>
                <Link
                  href={href}
                  className="group relative flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body"
                  style={{
                    color: active ? '#D4922A' : 'rgba(232,233,237,0.45)',
                    background: active ? 'rgba(212,146,42,0.08)' : 'transparent',
                    borderLeft: active ? '2px solid #D4922A' : '2px solid transparent',
                  }}
                >
                  <Icon
                    className="w-4 h-4 flex-shrink-0"
                    style={{
                      color: active ? '#D4922A' : 'rgba(232,233,237,0.4)',
                    }}
                  />
                  <span>{label}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* User profile chip */}
      <div
        className="mx-3 mb-4 p-3 rounded-xl"
        style={{
          background: '#13161F',
          border: '1px solid rgba(255,255,255,0.05)',
        }}
      >
        {loading ? (
          <div className="flex items-center gap-2.5">
            <Skeleton className="w-9 h-9 rounded-full flex-shrink-0" style={{ background: 'rgba(255,255,255,0.06)' }} />
            <div className="flex-1 space-y-1.5">
              <Skeleton className="h-3 w-20 rounded" style={{ background: 'rgba(255,255,255,0.06)' }} />
              <Skeleton className="h-2.5 w-14 rounded" style={{ background: 'rgba(255,255,255,0.04)' }} />
            </div>
          </div>
        ) : data ? (
          <div className="flex items-center gap-2.5">
            <div className="relative flex-shrink-0">
              <Image
                src={data.user.avatarUrl}
                alt={data.user.name}
                width={36}
                height={36}
                className="rounded-full"
                style={{ border: '1.5px solid rgba(212,146,42,0.3)' }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-body font-medium text-white/85 truncate">
                {data.user.name}
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className="font-mono-jetbrains text-xs px-1.5 py-0.5 rounded"
                  style={{ background: 'rgba(212,146,42,0.12)', color: '#D4922A' }}
                >
                  Lv.{data.user.level}
                </span>
                <span className="text-xs font-body text-white/30">
                  {data.user.streak}d streak
                </span>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </aside>
  )
}
