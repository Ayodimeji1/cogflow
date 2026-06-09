import { Sidebar } from '@/components/layout/sidebar'
import { ActivityRail } from '@/components/layout/activity-rail'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        display: 'grid',
        gridTemplateColumns: '240px 1fr 320px',
        zIndex: 1,
        overflow: 'hidden',
      }}
    >
      <Sidebar />
      <main className="overflow-y-auto min-w-0 flex flex-col" style={{ background: '#13161F' }}>
        {children}
      </main>
      <ActivityRail />
    </div>
  )
}
