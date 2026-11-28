'use client'

import { usePathname } from 'next/navigation'
import { AppShell, PageFooter } from '@/components/empower-dashboard'

export function AppFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isProgressPage = pathname === '/progress'
  return <AppShell currentPage={isProgressPage ? 'progress' : 'home'}><div className={`page-content ${isProgressPage ? 'progress-page' : ''}`}>{children}<PageFooter /></div></AppShell>
}
