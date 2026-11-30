'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { AlertCircle, ArrowRight, BookOpen, Check, Clock3, Grid2X2, List, Search, SlidersHorizontal } from 'lucide-react'
import { courseData, type Course } from '@/lib/courses'

type StatusFilter = 'All' | 'In progress' | 'Not started' | 'Completed'
type SortOption = 'Due date' | 'Recently watched' | 'A–Z'

const statusFilters: StatusFilter[] = ['All', 'In progress', 'Not started', 'Completed']
const slugFor = (course: Course) => course.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
const isActive = (course: Course) => course.status === 'In progress' || course.status === 'Assessment ready' || course.status === 'Retake needed'

function deadlineFor(course: Course) {
  if (course.status === 'Completed' || !course.dueDate) return null
  const due = new Date(`${course.dueDate}T12:00:00Z`)
  const today = new Date('2026-11-30T12:00:00Z')
  const days = Math.round((due.getTime() - today.getTime()) / 86400000)
  if (days < 0) return { label: 'Overdue', overdue: true, icon: true }
  if (days <= 7) {
    const date = new Intl.DateTimeFormat('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(due)
    return { label: `Due in ${days} ${days === 1 ? 'day' : 'days'} · ${date}`, overdue: false, icon: false }
  }
  const date = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(due)
  return { label: `Due ${date}`, overdue: false, icon: false }
}

function actionFor(course: Course) {
  if (course.status === 'Assessment ready') return 'Start assessment'
  if (course.status === 'Retake needed') return 'Retake assessment'
  if (course.status === 'Completed') return 'Review'
  if (course.status === 'Not started') return 'Start course'
  return 'Continue'
}

function CourseCard({ course, list = false }: { course: Course; list?: boolean }) {
  const slug = slugFor(course)
  const deadline = deadlineFor(course)
  const action = actionFor(course)
  const nextStep = course.status === 'Assessment ready' || course.status === 'Retake needed' ? 'assessment' : course.status === 'Completed' ? 'review' : 'video'
  return <article className={`library-card ${list ? 'library-card-list' : ''}`}>
    <Link className={`library-art art-${course.color}`} href={`/courses/${slug}`} aria-label={`Open ${course.title}`}>
      <span className="library-art-dept">{course.department}</span><span className="library-art-mark">{course.icon}</span><span className="library-art-lines" aria-hidden="true"><i /><i /><i /></span>
    </Link>
    <div className="library-card-content">
      <span className="library-department">{course.department}</span>
      <Link className="library-title" href={`/courses/${slug}`}><h3>{course.title}</h3></Link>
      <p className="library-detail">{course.detail}</p>
      {course.progress !== undefined && <div className="library-progress" role="progressbar" aria-label={`${course.title} progress`} aria-valuenow={course.progress} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${course.progress}%` }} /></div>}
      <div className="library-facts">
        <span className={`library-status status-${course.status.toLowerCase().replaceAll(' ', '-')}`}><i aria-hidden="true" />{course.status}</span>
        {deadline && <span className={`library-deadline ${deadline.overdue ? 'is-overdue' : ''}`}>{deadline.icon && <AlertCircle size={14} aria-hidden="true" />}{deadline.label}</span>}
        {course.status !== 'Completed' && course.minutesLeft !== undefined && <span className="library-time"><Clock3 size={14} aria-hidden="true" />{course.minutesLeft} min left</span>}
      </div>
      <Link className="library-action" href={`/courses/${slug}?step=${nextStep}`}>{action}<ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  </article>
}

function ContinueCourse({ course }: { course: Course }) {
  return <article className="continue-course">
    <div className={`continue-course-mark art-${course.color}`} aria-hidden="true">{course.icon}</div>
    <div className="continue-course-info">
      <span className="library-department">{course.department}</span>
      <h3>{course.title}</h3>
      <p>{course.nextVideo ?? course.detail}</p>
      <div className="continue-course-progress"><span><i style={{ width: `${course.progress ?? 0}%` }} /></span><strong>{course.progress ?? 0}%</strong><em>{course.minutesLeft ?? 0} min left</em></div>
    </div>
    <Link className="continue-course-action" href={`/courses/${slugFor(course)}?step=video`}>Continue<ArrowRight size={16} /></Link>
  </article>
}

export function CoursesPage() {
  const [status, setStatus] = useState<StatusFilter>('All')
  const [query, setQuery] = useState('')
  const [department, setDepartment] = useState('All departments')
  const [sort, setSort] = useState<SortOption>('Due date')
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const departments = useMemo(() => ['All departments', ...Array.from(new Set(courseData.map(course => course.department)))], [])
  const counts = useMemo(() => ({
    All: courseData.length,
    'In progress': courseData.filter(isActive).length,
    'Not started': courseData.filter(course => course.status === 'Not started').length,
    Completed: courseData.filter(course => course.status === 'Completed').length,
  }), [])
  const startedRecently = useMemo(() => courseData.filter(course => course.status === 'In progress' && course.lastWatched).sort((a, b) => (b.lastWatched ?? '').localeCompare(a.lastWatched ?? '')).slice(0, 2), [])
  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const matches = courseData.filter(course => {
      const statusMatch = status === 'All' || status === 'In progress' && isActive(course) || status === 'Not started' && course.status === 'Not started' || status === 'Completed' && course.status === 'Completed'
      const departmentMatch = department === 'All departments' || course.department === department
      const textMatch = !term || `${course.title} ${course.department} ${course.detail} ${course.nextVideo ?? ''}`.toLowerCase().includes(term)
      return statusMatch && departmentMatch && textMatch
    })
    return matches.sort((a, b) => {
      if (sort === 'Recently watched') return (b.lastWatched ?? '').localeCompare(a.lastWatched ?? '')
      if (sort === 'A–Z') return a.title.localeCompare(b.title)
      const completedOrder = Number(a.status === 'Completed') - Number(b.status === 'Completed')
      if (completedOrder) return completedOrder
      return (a.dueDate ?? '9999-12-31').localeCompare(b.dueDate ?? '9999-12-31')
    })
  }, [status, department, query, sort])

  return <div className="courses-page">
    <section className="continue-learning" aria-labelledby="continue-heading">
      <div className="courses-page-title"><h1 id="continue-heading">Continue learning</h1></div>
      {startedRecently.length ? <div className="continue-course-grid">{startedRecently.map(course => <ContinueCourse key={course.title} course={course} />)}</div> : <p className="courses-inline-empty">No courses in progress right now.</p>}
    </section>
    <section className="all-courses" aria-labelledby="all-courses-heading">
      <div className="all-courses-heading"><h2 id="all-courses-heading">All courses <span>{courseData.length}</span></h2><span className="courses-subtitle">Your assigned learning</span></div>
      <div className="course-toolbar">
        <div className="status-tabs" role="tablist" aria-label="Filter courses by status">{statusFilters.map(item => <button key={item} type="button" role="tab" aria-selected={status === item} className={status === item ? 'is-selected' : ''} onClick={() => setStatus(item)}>{item}<span>{counts[item]}</span></button>)}</div>
        <div className="course-controls">
          <label className="course-search"><Search size={17} aria-hidden="true" /><span className="sr-only">Search courses and video titles</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search courses or videos" /></label>
          <button type="button" className="mobile-filter-toggle" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(open => !open)}><SlidersHorizontal size={17} />Filter and sort</button>
          <div className={`select-filters ${filtersOpen ? 'filters-open' : ''}`}>
            <label>Department<select aria-label="Filter by department" value={department} onChange={event => setDepartment(event.target.value)}>{departments.map(item => <option key={item}>{item}</option>)}</select></label>
            <label>Sort<select aria-label="Sort courses" value={sort} onChange={event => setSort(event.target.value as SortOption)}><option>Due date</option><option>Recently watched</option><option>A–Z</option></select></label>
          </div>
          <div className="view-toggle" role="group" aria-label="Course layout">
            <button type="button" aria-label="Grid view" aria-pressed={view === 'grid'} onClick={() => setView('grid')}><Grid2X2 size={18} /></button>
            <button type="button" aria-label="List view" aria-pressed={view === 'list'} onClick={() => setView('list')}><List size={18} /></button>
          </div>
        </div>
      </div>
      {courseData.length === 0 ? <div className="courses-empty"><BookOpen size={24} /><h3>No courses assigned yet</h3><p>Browse departments to find learning for your role.</p><Link href="/departments">Browse departments<ArrowRight size={16} /></Link></div> : filtered.length === 0 ? <div className="courses-empty"><Search size={24} /><h3>{status === 'Completed' && !query && department === 'All departments' ? 'No completed courses yet' : 'Nothing matches your search or filters'}</h3><p>{status === 'Completed' && !query && department === 'All departments' ? 'Your completed courses will appear here.' : 'Try a different search or clear your filters.'}</p><button type="button" onClick={() => { setStatus('All'); setQuery(''); setDepartment('All departments'); setSort('Due date') }}>Clear filters</button></div> : <div className={`library-grid ${view === 'list' ? 'library-list' : ''}`}>{filtered.map(course => <CourseCard key={course.title} course={course} list={view === 'list'} />)}</div>}
    </section>
  </div>
}

export function CoursePlaceholder({ title, department, step }: { title: string; department: string; step?: string }) {
  const isAssessment = step === 'assessment'
  const isReview = step === 'review'
  return <div className="course-placeholder"><Link href="/courses" className="course-back">←&nbsp; My courses</Link><span className="eyebrow">{department}</span><h1>{title}</h1><p>{isAssessment ? 'Your course videos are complete. This is where your assessment will begin.' : isReview ? 'Review the course material and your completed learning.' : 'Your next course video will appear here.'}</p><section className="placeholder-lesson"><div className="placeholder-play"><Check size={24} /></div><div><strong>{isAssessment ? 'Assessment ready' : isReview ? 'Course review' : 'Next lesson'}</strong><span>{isAssessment ? 'Assessment · 12 min' : isReview ? 'Completed course material' : 'Video lesson · Continue where you left off'}</span></div><button type="button">{isAssessment ? 'Begin assessment' : isReview ? 'Review course' : 'Play video'}<ArrowRight size={16} /></button></section></div>
}
