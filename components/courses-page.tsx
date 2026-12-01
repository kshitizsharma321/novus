'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { AlertCircle, ArrowRight, BookOpen, Clock3, Search, SlidersHorizontal, X } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import { courseData, type Course } from '@/lib/courses'

type StatusFilter = 'All' | 'In progress' | 'Not started' | 'Completed'
type SortOption = 'Due date' | 'Recently watched'
const statusFilters: StatusFilter[] = ['All', 'In progress', 'Not started', 'Completed']
const areas = ['All areas', 'Safety', 'Quality', 'Manufacturing', 'Best practices', 'Management']
const slugFor = (course: Course) => course.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')
const isActive = (course: Course) => course.status === 'In progress' || course.status === 'Assessment ready' || course.status === 'Retake needed'
const dueDate = (course: Course) => course.status === 'Completed' || !course.dueDate ? null : new Date(`${course.dueDate}T12:00:00Z`)
const overdue = (course: Course) => { const due = dueDate(course); return !!due && due.getTime() < new Date('2026-11-30T12:00:00Z').getTime() }
const dateLabel = (course: Course) => { const due = dueDate(course); return due ? `Due ${new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(due)}` : null }
const actionFor = (course: Course) => course.status === 'Completed' ? 'Review' : course.status === 'Not started' ? 'Start course' : 'Continue'

function CourseCard({ course }: { course: Course }) {
  const slug = slugFor(course)
  const status = isActive(course) ? 'In progress' : course.status
  return <article className="library-card">
    <Link className={`library-art art-${course.color}`} href={`/courses/${slug}`} aria-label={`Open ${course.title}`}>
      <span className="library-art-dept">{course.department}</span><span className="library-art-mark">{course.icon}</span><span className="library-art-lines" aria-hidden="true"><i /><i /><i /></span>
    </Link>
    <div className="library-card-content">
      <span className="library-department">{course.department}</span>
      <Link className="library-title" href={`/courses/${slug}`}><h3>{course.title}</h3></Link>
      <div className="library-progress" role="progressbar" aria-label={`${course.title} progress`} aria-valuenow={course.progress ?? 0} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${course.progress ?? 0}%` }} /></div>
      <div className="library-facts">
        <span className={`library-status status-${status.toLowerCase().replaceAll(' ', '-')}`}><i aria-hidden="true" />{status}</span>
        {overdue(course) ? <span className="library-deadline is-overdue"><AlertCircle size={14} aria-hidden="true" />Overdue</span> : dateLabel(course) && <span className="library-deadline">{dateLabel(course)}</span>}
      </div>
      <Link className="library-action" href={`/courses/${slug}?step=${course.status === 'Completed' ? 'review' : course.status === 'Assessment ready' || course.status === 'Retake needed' ? 'assessment' : 'video'}`}>{actionFor(course)}<ArrowRight size={16} aria-hidden="true" /></Link>
    </div>
  </article>
}

function overdueCopy(course: Course) {
  if (course.status === 'Assessment ready') return 'Assessment ready'
  if (course.status === 'Retake needed') return 'Assessment retake'
  if (course.status === 'Not started') return `${course.department} • ${course.title === 'Electrical Safety for Operators' ? '5 videos to watch' : course.minutesLeft ? `${Math.max(1, Math.ceil(course.minutesLeft / 7))} videos to watch` : 'Course not started'}`
  const videosLeft = course.title === 'Lockout/Tagout Essentials' ? 1 : 5
  return `${course.department} • ${videosLeft} ${videosLeft === 1 ? 'video' : 'videos'} left`
}

export function CoursesPage() {
  const params = useSearchParams()
  const preview = params.get('overdue')
  const data = useMemo(() => courseData.map(course => {
    if (preview === 'none' && course.title === 'Machine Guarding Basics') return { ...course, dueDate: '2026-12-01' }
    if (preview === 'three' && course.title === 'Lockout/Tagout Essentials') return { ...course, dueDate: '2026-11-27' }
    if (preview === 'three' && course.title === 'Electrical Safety for Operators') return { ...course, dueDate: '2026-11-25' }
    return course
  }), [preview])
  const [status, setStatus] = useState<StatusFilter>('All')
  const [query, setQuery] = useState('')
  const [area, setArea] = useState('All areas')
  const [sort, setSort] = useState<SortOption>('Due date')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const bannerButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const overdueCourses = useMemo(() => data.filter(course => course.status !== 'Completed' && overdue(course)).sort((a, b) => (a.dueDate ?? '').localeCompare(b.dueDate ?? '')), [data])
  useEffect(() => {
    if (!dialogOpen) return
    closeButtonRef.current?.focus()
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setDialogOpen(false) }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [dialogOpen])
  useEffect(() => { if (!dialogOpen) bannerButtonRef.current?.focus() }, [dialogOpen])
  const filtered = useMemo(() => data.filter(course => {
    const visibleStatus = isActive(course) ? 'In progress' : course.status
    return (status === 'All' || status === visibleStatus) && (area === 'All areas' || course.department === area) && (!query.trim() || `${course.title} ${course.department}`.toLowerCase().includes(query.trim().toLowerCase()))
  }).sort((a, b) => {
    if (sort === 'Recently watched') return (b.lastWatched ?? '').localeCompare(a.lastWatched ?? '')
    return Number(a.status === 'Completed') - Number(b.status === 'Completed') || (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999')
  }), [data, status, area, query, sort])
  const firstOverdue = overdueCourses[0]
  const oneOverdueHref = firstOverdue ? `/courses/${slugFor(firstOverdue)}` : '/courses'

  return <div className="courses-page">
    {overdueCourses.length > 0 && <section className="overdue-banner" aria-label="Overdue courses"><AlertCircle size={19} aria-hidden="true" /><p>{overdueCourses.length === 1 ? <><strong>{firstOverdue.title}</strong> is overdue. It was due {new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }).format(dueDate(firstOverdue)!) }.</> : <><strong>{overdueCourses.length} courses</strong> are overdue. Finish them first.</>}</p>{overdueCourses.length > 1 ? <button ref={bannerButtonRef} type="button" onClick={() => setDialogOpen(true)}>View overdue courses <ArrowRight size={16} /></button> : <Link href={oneOverdueHref}>Continue <ArrowRight size={16} /></Link>}</section>}
    <section className="all-courses" aria-labelledby="all-courses-heading">
      <div className="all-courses-heading"><h1 id="all-courses-heading">All courses <span>{data.length}</span></h1></div>
      <div className="course-toolbar">
        <div className="status-tabs" role="tablist" aria-label="Filter courses by status">{statusFilters.map(item => <button key={item} type="button" role="tab" aria-selected={status === item} className={status === item ? 'is-selected' : ''} onClick={() => setStatus(item)}>{item}</button>)}</div>
        <div className="course-controls">
          <label className="course-search"><Search size={16} aria-hidden="true" /><span className="sr-only">Search courses</span><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search courses" /></label>
          <button type="button" className="mobile-filter-toggle" aria-expanded={filtersOpen} onClick={() => setFiltersOpen(open => !open)}><SlidersHorizontal size={17} />Area and sort</button>
          <div className={`select-filters ${filtersOpen ? 'filters-open' : ''}`}>
            <label><span>Area:</span><select aria-label="Filter by area" value={area} onChange={event => setArea(event.target.value)}>{areas.map(item => <option key={item}>{item}</option>)}</select></label>
            <label><span>Sort:</span><select aria-label="Sort courses" value={sort} onChange={event => setSort(event.target.value as SortOption)}><option>Due date</option><option>Recently watched</option></select></label>
          </div>
        </div>
      </div>
      {filtered.length === 0 ? <div className="courses-empty"><BookOpen size={24} /><h2>Nothing matches your search or filters</h2><p>Try a different search or clear your filters.</p><button type="button" onClick={() => { setStatus('All'); setQuery(''); setArea('All areas'); setSort('Due date') }}>Clear filters</button></div> : <div className="library-grid">{filtered.map(course => <CourseCard key={course.title} course={course} />)}</div>}
    </section>
    {dialogOpen && <div className="overdue-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setDialogOpen(false) }}>
      <section className="overdue-dialog" role="dialog" aria-modal="true" aria-labelledby="overdue-title" aria-describedby="overdue-description">
        <button ref={closeButtonRef} className="overdue-close" type="button" aria-label="Close overdue courses" onClick={() => setDialogOpen(false)}><X size={22} /></button>
        <div className="overdue-dialog-heading"><h2 id="overdue-title">You&apos;re falling behind!</h2><p id="overdue-description">{overdueCourses.length} courses are overdue. Click on a course to continue your learning journey.</p><div className="trophy-art" aria-hidden="true"><Image src="/trophy-celebration.png" alt="" width={227} height={170} priority /></div></div>
        <div className="overdue-list">{overdueCourses.map(course => <Link className="overdue-row" key={course.title} href={`/courses/${slugFor(course)}`}>
          <span className={`overdue-mark art-${course.color}`}>{course.icon}</span><span className="overdue-course-info"><strong>{course.title}</strong><small>{overdueCopy(course)}</small></span><span className="overdue-row-bottom"><span className="overdue-date"><Clock3 size={14} />{dateLabel(course)}</span><span className="overdue-cta">{course.status === 'Not started' ? 'Start course' : 'Continue'} <ArrowRight size={16} /></span></span>
        </Link>)}</div>
      </section>
    </div>}
  </div>
}

export function CoursePlaceholder({ title, department, step }: { title: string; department: string; step?: string }) {
  const isAssessment = step === 'assessment'
  const isReview = step === 'review'
  return <div className="course-placeholder"><Link href="/courses" className="course-back">←&nbsp; My courses</Link><span className="eyebrow">{department}</span><h1>{title}</h1><p>{isAssessment ? 'Your course videos are complete. This is where your assessment will begin.' : isReview ? 'Review the course material and your completed learning.' : 'Your next course video will appear here.'}</p><section className="placeholder-lesson"><div className="placeholder-play"><BookOpen size={24} /></div><div><strong>{isAssessment ? 'Assessment ready' : isReview ? 'Course review' : 'Next lesson'}</strong><span>{isAssessment ? 'Assessment · 12 min' : isReview ? 'Completed course material' : 'Video lesson · Continue where you left off'}</span></div><button type="button">{isAssessment ? 'Begin assessment' : isReview ? 'Review course' : 'Play video'}<ArrowRight size={16} /></button></section></div>
}
