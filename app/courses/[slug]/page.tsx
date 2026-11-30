import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { courseData } from '@/lib/courses'
import { CoursePlaceholder } from '@/components/courses-page'

export const metadata: Metadata = { title: 'Course | EmpowerOne' }

export default async function Page({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ step?: string }> }) {
  const [{ slug }, { step }] = await Promise.all([params, searchParams])
  const course = courseData.find(item => item.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') === slug)
  if (!course) notFound()
  return <CoursePlaceholder title={course.title} department={course.department} step={step} />
}
