import { Suspense } from 'react'
import type { Metadata } from 'next'
import { CoursesPage } from '@/components/courses-page'

export const metadata: Metadata = {
  title: 'My courses | EmpowerOne',
  description: 'Continue your assigned learning, check due dates, and find your next course at EmpowerOne.',
}

export default function Page() {
  return (
    <Suspense fallback={null}>
      <CoursesPage />
    </Suspense>
  )
}
