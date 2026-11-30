'use client'

import { usePathname } from 'next/navigation'
import { AppShell, PageFooter } from '@/components/empower-dashboard'

export function AppFrame({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const isProgressPage = pathname === '/progress'
  const isCoursesPage = pathname === '/courses' || pathname.startsWith('/courses/')
  const currentPage = isProgressPage ? 'progress' : isCoursesPage ? 'courses' : 'home'
  return <AppShell currentPage={currentPage}><div className={`page-content ${isProgressPage ? 'progress-page' : ''}`}>{children}<PageFooter /></div></AppShell>
}
