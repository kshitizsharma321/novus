'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft, ArrowRight, Bell, BookOpen, Check, ChevronRight, Clock3,
  Compass, HelpCircle, Home, Layers3, ListFilter, Menu, MoreHorizontal,
  Play, PlayCircle, Search, ShieldAlert, Target, TrendingUp, X,
} from 'lucide-react'

type PreviewState = 'usual' | 'goal-met' | 'assessment' | 'retake' | 'new'
type Course = { title: string; department: string; status: 'In progress' | 'Not started' | 'Completed' | 'Assessment unlocked' | 'Retake needed' | 'Overdue'; progress?: number; detail: string; due?: string; color: string; icon: string }

const courseData: Course[] = [
  { title: 'Lockout/Tagout Essentials', department: 'Safety', status: 'In progress', progress: 62, detail: 'Video 5 of 6 · Verifying zero energy', due: 'Due in 3 days', color: 'mint', icon: 'LO' },
  { title: 'Machine Guarding Basics', department: 'Safety', status: 'Overdue', progress: 24, detail: 'Video 2 of 7 · Safe operating zones', due: 'Overdue · 20 Nov', color: 'orange', icon: 'MG' },
  { title: 'Root Cause Analysis with 5 Whys', department: 'Quality', status: 'In progress', progress: 38, detail: 'Video 3 of 8 · Finding the real cause', due: 'Due 12 Dec', color: 'lavender', icon: '5W' },
  { title: 'Reading SPC Charts', department: 'Quality', status: 'Assessment unlocked', progress: 100, detail: 'All videos complete · Assessment ready', color: 'sky', icon: 'SP' },
  { title: 'Fire Safety and Evacuation', department: 'Safety', status: 'Retake needed', progress: 100, detail: 'Assessment 55% · Pass mark 70%', color: 'rose', icon: 'FS' },
  { title: 'Leading a Shift Handover', department: 'Management', status: 'Not started', detail: '6 videos · 42 min total', due: 'Due 18 Dec', color: 'blue', icon: 'SH' },
  { title: '5S on the Shop Floor', department: 'Best practices', status: 'Completed', progress: 100, detail: 'Assessment passed · 86%', color: 'sage', icon: '5S' },
]
const weekly = [
  { date: '14 Sep', minutes: 50 }, { date: '21 Sep', minutes: 45 }, { date: '28 Sep', minutes: 30 }, { date: '5 Oct', minutes: 55 },
  { date: '12 Oct', minutes: 60 }, { date: '19 Oct', minutes: 0 }, { date: '26 Oct', minutes: 35 }, { date: '2 Nov', minutes: 50 },
  { date: '9 Nov', minutes: 70 }, { date: '16 Nov', minutes: 45 }, { date: '23 Nov', minutes: 40 }, { date: '30 Nov', minutes: 32 },
]
const sessions = [
  { day: 'MON', date: '30', month: 'NOV', fullDate: 'Monday 30 November', iso: '2026-11-30T16:00', title: 'Doubt clinic: Lockout/Tagout', meta: 'Today · 4:00 PM · 45 min', srMeta: 'today, 4:00 PM, 45 minutes' },
  { day: 'TUE', date: '1', month: 'DEC', fullDate: 'Tuesday 1 December', iso: '2026-12-01T11:00', title: 'Reading SPC charts: open Q&A', meta: 'Tomorrow · 11:00 AM · 30 min', srMeta: 'tomorrow, 11:00 AM, 30 minutes' },
  { day: 'FRI', date: '4', month: 'DEC', fullDate: 'Friday 4 December', iso: '2026-12-04T18:00', title: 'Machine guarding: ask a trainer', meta: '6:00 PM · 60 min', srMeta: '6:00 PM, 60 minutes' },
  { day: 'THU', date: '10', month: 'DEC', fullDate: 'Thursday 10 December', iso: '2026-12-10T16:00', title: 'Ask an expert: Cutting changeover time with Suresh Iyer', meta: '4:00 PM · 60 min', srMeta: '4:00 PM, 60 minutes', expert: true },
]

function BrandMark() { return <div className="brand-mark" aria-hidden="true"><i /><i /><i /></div> }

export function AppShell({ children, currentPage }: { children: React.ReactNode; currentPage: 'home' | 'progress' }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const nav = [
    { label: 'Home', icon: Home, href: '/' },
    { label: 'My courses', icon: BookOpen },
    { label: 'Departments', icon: Layers3 },
    { label: 'Progress', icon: Target, href: '/progress' },
  ]
  return <div className="app-shell">
    {mobileOpen && <button className="mobile-scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation" />}
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand" aria-label="EmpowerOne"><BrandMark /><span className="brand-name">EmpowerOne</span><button className="mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={19} /></button></div>
      <div className="sidebar-divider" />
      <div className="sidebar-label">LEARN</div>
      <nav className="side-nav" aria-label="Main navigation">{nav.map(({ label, icon: Icon, href }) => {
        const active = label === 'Home' ? currentPage === 'home' : label === 'Progress' ? currentPage === 'progress' : false
        const content = <><Icon size={19} strokeWidth={1.8} /><span>{label}</span>{label === 'My courses' && <span className="nav-count">7</span>}</>
        return href ? <Link key={label} href={href} className={`nav-link ${active ? 'selected' : ''}`} onClick={() => setMobileOpen(false)} aria-current={active ? 'page' : undefined} title={label}>{content}</Link> : <button key={label} className="nav-link" title={label}>{content}</button>
      })}</nav>
      <div className="sidebar-lower"><button className="nav-link"><HelpCircle size={19} strokeWidth={1.8} /><span>Help &amp; support</span></button><div className="profile-row"><div className="avatar">RS</div><div className="profile-copy"><strong>Riya Sharma</strong><span>Shift supervisor</span></div><MoreHorizontal size={18} className="profile-more" /></div></div>
    </aside>
    <main className="main-area">
      <header className="topbar"><div className="topbar-left"><button className="mobile-menu icon-button" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={21} /></button><span className="breadcrumb">Learning space</span><ChevronRight size={14} className="breadcrumb-chevron" /><span className="breadcrumb-current">{currentPage === 'home' ? 'Home' : 'Progress'}</span></div><div className="topbar-actions"><button className="icon-button search-button" aria-label="Search courses" onClick={() => setSearchOpen(!searchOpen)}><Search size={19} /></button><button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><i /></button></div></header>
      {searchOpen && <div className="search-strip"><Search size={17} /><input autoFocus placeholder="Search courses and videos" aria-label="Search courses and videos" /><button onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={17} /></button></div>}
      {children}
    </main>
  </div>
}

function StatusPill({ status }: { status: Course['status'] }) {
  const map: Record<Course['status'], string> = { 'In progress': 'status-progress', 'Not started': 'status-neutral', Completed: 'status-done', 'Assessment unlocked': 'status-ready', 'Retake needed': 'status-retake', Overdue: 'status-overdue' }
  return <span className={`status-pill ${map[status]}`}><span className="status-dot" />{status}</span>
}
function CourseArtwork({ course }: { course: Course }) { return <div className={`course-art art-${course.color}`} aria-hidden="true"><span className="art-dept">{course.department}</span><span className="art-symbol">{course.icon}</span><span className="art-lines"><i /><i /><i /></span><span className="art-orbit" /></div> }
function CourseCard({ course }: { course: Course }) {
  const action = course.status === 'Assessment unlocked' ? 'Start assessment' : course.status === 'Retake needed' ? 'Retake assessment' : course.status === 'Completed' ? 'Review course' : course.status === 'Not started' ? 'Start course' : 'Continue course'
  return <article className="course-card" id={course.title === 'Machine Guarding Basics' ? 'machine-guarding' : undefined}><CourseArtwork course={course} /><div className="course-card-body"><div className="course-card-top"><span className="dept-label">{course.department}</span><button className="icon-button course-more" aria-label={`More options for ${course.title}`}><MoreHorizontal size={18} /></button></div><h3>{course.title}</h3><div className="course-detail">{course.detail}</div>{course.progress !== undefined && <div className="course-progress-track" aria-label={`${course.progress}% complete`}><span style={{ width: `${course.progress}%` }} /></div>}<div className="course-card-foot"><StatusPill status={course.status} />{course.due && <span className={`course-due ${course.status === 'Overdue' ? 'due-over' : ''}`}>{course.due}</span>}</div><button className="course-action" aria-label={`${action}: ${course.title}`}>{action}<ArrowRight size={15} /></button></div></article>
}
function WeeklyCheckin({ state }: { state: PreviewState }) {
  const newLearner = state === 'new'
  const goalMet = state === 'goal-met'
  const minutes = newLearner ? 0 : goalMet ? 52 : 32
  const pct = Math.min(100, minutes / 45 * 100)
  return <section className="panel weekly-panel"><div className="panel-heading"><div><span className="eyebrow">YOUR WEEK</span><h2>A steady pace, Riya.</h2></div><Link className="text-link" href="/progress">View progress <ArrowRight size={15} /></Link></div><div className="weekly-content"><div className="weekly-ring" style={{ '--progress': `${pct}%` } as React.CSSProperties} role="img" aria-label={`${minutes} of 45 minutes this week`}><div className="ring-center"><strong>{minutes}<small>min</small></strong><span>of 45 min</span></div></div><div className="weekly-stats">{!newLearner && <div className="week-stat"><div className="stat-icon next-icon"><PlayCircle size={19} /></div><div><Link href="/#machine-guarding" className="week-stat-link">Machine Guarding Basics · Video 2</Link><span>{goalMet ? 'Up next · 9 min video' : 'Fits in 13 min · 9 min video'}</span></div></div>}<div className="week-stat"><div className="stat-icon finish-icon"><Check size={17} /></div><div><strong>{newLearner ? '—' : '1 course · 1 assessment passed'}</strong><span>Completed so far</span></div></div></div></div><div className={`weekly-note ${goalMet ? 'note-met' : ''}`}><span className="note-mark">{goalMet ? <Check size={14} /> : <span />}</span>{newLearner ? 'Your first learning session will start your weekly progress.' : goalMet ? 'Weekly goal met. You made time to keep learning.' : 'Just 13 more minutes to reach your weekly goal.'}</div></section>
}
function DeadlinesPanel({ newLearner }: { newLearner: boolean }) {
  return <section className="panel deadlines-panel"><div className="panel-heading"><div><span className="eyebrow">ON YOUR RADAR</span><h2>Deadlines</h2></div><button className="icon-button" aria-label="More deadline options"><MoreHorizontal size={19} /></button></div>{newLearner ? <div className="empty-deadlines"><div className="empty-check"><Check size={18} /></div><div><strong>You&apos;re all caught up</strong><span>New due dates will appear here.</span></div></div> : <div className="deadline-list"><div className="deadline-item urgent"><div className="deadline-icon"><ShieldAlert size={17} /></div><div className="deadline-info"><strong>Machine Guarding Basics</strong><span>Safety · 5 videos remaining</span></div><span className="deadline-time overdue-text">20 Nov</span></div><div className="deadline-item"><div className="deadline-icon due-icon"><Clock3 size={17} /></div><div className="deadline-info"><strong>Lockout/Tagout Essentials</strong><span>Safety · 1 video remaining</span></div><span className="deadline-time">In 3 days</span></div><div className="deadline-item"><div className="deadline-icon due-icon"><Clock3 size={17} /></div><div className="deadline-info"><strong>Root Cause Analysis with 5 Whys</strong><span>Quality · 5 videos remaining</span></div><span className="deadline-time">12 Dec</span></div></div>}<button className="panel-bottom-link">View all deadlines <ArrowRight size={15} /></button></section>
}
function LiveSessions({ newLearner }: { newLearner: boolean }) {
  return <section className="panel sessions-panel"><div className="sessions-header"><div><h2>Upcoming live sessions</h2><p>Expert and doubt sessions for your courses</p></div><button className="text-link">See all <ArrowRight size={15} /></button></div>{newLearner ? <p className="sessions-empty">No live sessions yet. Sessions for your courses will show up here.</p> : <ul className="session-list">{sessions.map(session => <li className="session-row" key={session.iso} aria-label={`${session.fullDate}, ${session.srMeta}: ${session.title}`}><time className="session-date-tile" dateTime={session.iso} aria-hidden="true"><span>{session.day}</span><strong>{session.date}</strong><span>{session.month}</span></time><div className="session-copy"><strong>{session.title}</strong><time className="session-meta" dateTime={session.iso}><Clock3 size={14} aria-hidden="true" />{session.meta}</time></div>{session.expert && <span className="expert-tag">Expert session</span>}</li>)}</ul>}</section>
}
function ContinueCard({ state }: { state: PreviewState }) {
  const resumeCourse = state === 'retake' ? courseData[4] : state === 'assessment' ? courseData[3] : courseData[0]
  const isAssessment = state === 'assessment' || state === 'retake'
  return <section className="continue-card"><div className="continue-main"><div className="continue-overline"><span className="continue-pip" />{state === 'new' ? 'A GOOD PLACE TO BEGIN' : isAssessment ? 'READY WHEN YOU ARE' : 'PICK UP WHERE YOU LEFT OFF'}<span className="continue-time"><Clock3 size={14} />{state === 'new' ? '12 min' : isAssessment ? '10 min' : '7 min left'}</span></div><div className="continue-copy"><span className="continue-dept">{state === 'new' ? 'SAFETY · YOUR FIRST COURSE' : resumeCourse.department.toUpperCase()}</span><h2>{state === 'new' ? 'Build confidence around machine safety.' : resumeCourse.title}</h2><p>{state === 'new' ? 'Start with a short video on creating a safer space for everyone.' : state === 'assessment' ? 'Your videos are complete. Take the assessment when you’re ready.' : state === 'retake' ? 'Your last score was 55%. Review the videos, then try again.' : 'Video 5 of 6 · Verifying zero energy'}</p></div><div className="continue-bottom"><div className="continue-progress"><div className="progress-label"><span>{state === 'new' ? 'A short first step' : isAssessment ? state === 'assessment' ? 'Videos complete' : 'Assessment · 55% score' : 'Course progress'}</span><strong>{state === 'new' ? '12 min' : isAssessment ? state === 'assessment' ? 'Ready' : 'Retake' : '62%'}</strong></div><div className="progress-track"><span style={{ width: state === 'new' ? '0%' : isAssessment ? '100%' : '62%' }} /></div></div><button className="primary-action">{state === 'new' ? 'Start first video' : state === 'assessment' ? 'Start assessment' : state === 'retake' ? 'Retake assessment' : 'Resume video'}<Play size={15} fill="currentColor" /></button></div></div><div className={`continue-visual ${isAssessment ? 'visual-assessment' : ''}`} aria-hidden="true"><div className="visual-grid" /><div className="visual-sun" /><div className="visual-arc arc-one" /><div className="visual-arc arc-two" /><div className="visual-tile"><span>{isAssessment ? 'A' : '05'}</span></div><div className="play-orb"><Play size={18} fill="currentColor" /></div><span className="visual-caption">{isAssessment ? 'COURSE COMPLETE' : 'SAFETY PRACTICE'}</span></div></section>
}
function formatTotal(minutes: number) { const hours = Math.floor(minutes / 60); const remainder = minutes % 60; return hours ? `${hours} h${remainder ? ` ${remainder} min` : ''}` : `${remainder} min` }
function LearningProgress({ state }: { state: PreviewState }) {
  const [windowSize, setWindowSize] = useState<4 | 12>(12)
  const [activePoint, setActivePoint] = useState(11)
  const [dismissed, setDismissed] = useState(false)
  const newLearner = state === 'new'
  const goalMet = state === 'goal-met'
  const values = useMemo(() => {
    const source = weekly.map(item => ({ ...item }))
    source[11].minutes = goalMet ? 52 : 32
    const selected = windowSize === 4 ? source.slice(-4) : source
    let total = 0
    return selected.map((item, index) => { total += item.minutes; return { ...item, total, index } })
  }, [windowSize, goalMet])
  const total = newLearner ? 0 : values[values.length - 1].total
  const totalLabel = formatTotal(total)
  const active = Math.min(activePoint, values.length - 1)
  const activeTooltip = (index: number) => index === values.length - 1 && !newLearner ? `This week so far · ${formatTotal(values[index].total)}` : `Week of ${values[index].date} · ${formatTotal(values[index].total)} total · ${values[index].minutes} min that week`
  const tooltipWidth = activeTooltip(active).length * 6.8 + 22
  const pointText = (index: number) => {
    const item = values[index]
    return index === values.length - 1 && !newLearner ? `This week so far · ${formatTotal(item.total)}` : `Week of ${item.date} · ${formatTotal(item.total)} total · ${item.minutes} min that week`
  }
  const width = 920, height = 214, left = 52, right = 24, top = 25, bottom = 34
  const plotH = height - top - bottom, plotW = width - left - right
  const max = windowSize === 4 ? 210 : 600
  const points = values.map((item, index) => ({ x: left + index / Math.max(1, values.length - 1) * plotW, y: top + plotH - item.total / max * plotH, item }))
  const path = points.map((point, index) => `${index ? 'L' : 'M'} ${point.x} ${point.y}`).join(' ')
  const solidPath = points.slice(0, -1).map((point, index) => `${index ? 'L' : 'M'} ${point.x} ${point.y}`).join(' ')
  const area = `${path} L ${points[points.length - 1]?.x ?? left} ${top + plotH} L ${points[0]?.x ?? left} ${top + plotH} Z`
  const tickValues = windowSize === 4 ? [0, 60, 120, 180] : [0, 180, 360, 540]
  const tickLabel = (value: number) => value === 0 ? '0' : `${value / 60} h`
  const chartLabels = values.map((point, index) => ({ point, index })).filter(({ index }) => windowSize === 4 || index % 2 === 0)
  const summary = newLearner ? 'Your learning time will show here after your first week. Your goal is 45 min a week.' : `You've learned ${totalLabel} in the last ${windowSize} weeks and met your 45-minute goal in ${windowSize === 4 ? '2 of the 3 full weeks.' : `7 of the 11 full weeks.${goalMet ? ' This week: 52 min, goal met.' : ''}`}`
  const handleChartKey = (event: React.KeyboardEvent<SVGSVGElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') { event.preventDefault(); setDismissed(false); setActivePoint(value => Math.max(0, Math.min(values.length - 1, value + (event.key === 'ArrowRight' ? 1 : -1)))) }
    if (event.key === 'Escape') setDismissed(true)
  }
  return <section className="panel learning-progress"><div className="progress-card-header"><div><h2>Learning progress</h2><p>Total hours learned, adding up week by week</p><label className="sr-only" htmlFor="progress-window">Time range</label><select id="progress-window" className="progress-range mobile-range" value={windowSize} onChange={event => { const size = Number(event.target.value) as 4 | 12; setWindowSize(size); setActivePoint(size === 4 ? 3 : 11); setDismissed(false) }}><option value={12}>Last 12 weeks</option><option value={4}>Last 4 weeks</option></select></div><select aria-label="Choose learning progress time range" className="progress-range desktop-range" value={windowSize} onChange={event => { const size = Number(event.target.value) as 4 | 12; setWindowSize(size); setActivePoint(size === 4 ? 3 : 11); setDismissed(false) }}><option value={12}>Last 12 weeks</option><option value={4}>Last 4 weeks</option></select></div><div className="progress-total-row"><strong className="progress-total">{newLearner ? '0 min' : totalLabel}</strong>{!newLearner && <span className="progress-week-pill"><TrendingUp size={15} />+{goalMet ? 52 : 32} min this week</span>}</div><figure className={`progress-figure ${newLearner ? 'progress-new' : ''}`} role="group"><figcaption className="progress-summary">{summary}</figcaption>{newLearner ? null : <div className="chart-wrap"><svg className="progress-chart" viewBox={`0 0 ${width} ${height}`} role="application" aria-label={pointText(active)} tabIndex={0} onKeyDown={handleChartKey} onBlur={() => setDismissed(false)}><defs><linearGradient id="progress-area" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#D97706" stopOpacity=".12" /><stop offset="100%" stopColor="#D97706" stopOpacity="0" /></linearGradient></defs>{tickValues.map(value => { const y = top + plotH - value / max * plotH; return <g key={value}><line x1={left} x2={width - right} y1={y} y2={y} stroke="#E6E9F0" strokeWidth="1" /><text className="chart-y-label" x={left - 10} y={y + 4} textAnchor="end">{tickLabel(value)}</text></g>})}<path d={area} fill="url(#progress-area)" /><path d={solidPath} fill="none" stroke="#D97706" strokeWidth="2" />{points.slice(0, -2).map((point, index) => <circle key={index} className="chart-point" cx={point.x} cy={point.y} r="3" fill="#D97706" role="img" aria-label={pointText(index)} onMouseEnter={() => { setActivePoint(index); setDismissed(false) }} onFocus={() => { setActivePoint(index); setDismissed(false) }} onClick={() => { setActivePoint(index); setDismissed(false) }} />)}{points.length > 1 && <line x1={points[points.length - 2].x} y1={points[points.length - 2].y} x2={points[points.length - 1].x} y2={points[points.length - 1].y} stroke="#D97706" strokeWidth="2" strokeDasharray="5 5" />}{points.slice(-2).map((point, offset) => { const index = points.length - 2 + offset; const current = index === points.length - 1; return <circle key={index} className="chart-point" cx={point.x} cy={point.y} r={current ? 6 : 3} fill={current ? '#fff' : '#D97706'} stroke={current ? '#D97706' : 'none'} strokeWidth={current ? 2 : 0} role="img" aria-label={pointText(index)} onMouseEnter={() => { setActivePoint(index); setDismissed(false) }} onFocus={() => { setActivePoint(index); setDismissed(false) }} onClick={() => { setActivePoint(index); setDismissed(false) }} />})}{chartLabels.map(({ point, index }) => <text className={`chart-x-label ${windowSize === 4 ? 'chart-label-four' : index % 4 === 0 ? 'chart-label-mobile' : ''}`} key={point.date} x={points[index].x} y={height - 8} textAnchor="middle">{point.date}</text>)}{!dismissed && points[active] && <g className="chart-tooltip" transform={`translate(${Math.max(left, Math.min(points[active].x - tooltipWidth / 2, width - right - tooltipWidth))} ${Math.max(1, points[active].y - 42)})`}><rect width={tooltipWidth} height="28" rx="6" fill="#022670" /><text x="10" y="18" fill="#fff">{pointText(active)}</text></g>}</svg></div>}</figure></section>
}
function CoursesSection({ state }: { state: PreviewState }) {
  const [filter, setFilter] = useState('All courses')
  const isNew = state === 'new'
  const filtered = useMemo(() => { if (filter === 'All courses') return isNew ? [courseData[0], courseData[1], courseData[2]] : courseData; if (filter === 'In progress') return courseData.filter(course => course.status === 'In progress' || course.status === 'Overdue'); if (filter === 'To start') return courseData.filter(course => course.status === 'Not started'); if (filter === 'Completed') return courseData.filter(course => course.status === 'Completed' || course.status === 'Assessment unlocked' || course.status === 'Retake needed'); return courseData }, [filter, isNew])
  return <section className="courses-section"><div className="courses-heading"><div><span className="eyebrow">YOUR LEARNING</span><h2>My courses <span className="course-total">{isNew ? 3 : 7}</span></h2></div><button className="text-link courses-view">View all courses <ArrowRight size={15} /></button></div><div className="course-filters" role="tablist" aria-label="Filter courses">{['All courses', 'In progress', 'To start', 'Completed'].map(item => <button key={item} role="tab" aria-selected={filter === item} className={filter === item ? 'filter-active' : ''} onClick={() => setFilter(item)}>{item}{item === 'In progress' && <span className="filter-count">2</span>}</button>)}<button className="filter-options" aria-label="More course filters"><ListFilter size={17} /></button></div>{filtered.length ? <div className="course-grid">{filtered.map(course => <CourseCard key={course.title} course={course} />)}</div> : <div className="course-empty"><div className="empty-check"><Check size={18} /></div><strong>No courses in this view yet</strong><span>Choose another filter or explore your departments.</span></div>}</section>
}
export function PageFooter() { return <footer className="page-footer"><span>Learning that fits the shift.</span><span>Need a hand? <button>Contact learning support</button></span></footer> }

export function HomePage({ state }: { state: PreviewState }) {
  const isNew = state === 'new'
  return <><div className="welcome-row"><div><span className="eyebrow">MONDAY, 30 NOVEMBER 2026 <span className="date-dot">·</span> SHIFT SUPERVISOR</span><h1>{isNew ? 'Welcome, Riya.' : 'Good morning, Riya.'}</h1><p>{isNew ? 'Your learning starts with one small step.' : 'A little progress, made regularly, goes a long way.'}</p></div><button className="departments-link"><Compass size={16} />Browse departments<ArrowRight size={14} /></button></div><div className="primary-grid"><ContinueCard state={state} /><WeeklyCheckin state={state} /></div><div className="secondary-grid"><DeadlinesPanel newLearner={isNew} /><LiveSessions newLearner={isNew} /></div><LearningProgress state={state} /><CoursesSection state={state} /></>
}
export function ProgressPage({ state }: { state: PreviewState }) {
  return <><div className="progress-breadcrumb">Learning space <ChevronRight size={14} /> Progress</div><h1>Your progress</h1><p className="progress-intro">Your full learning history, weekly goal settings and past weeks will live here.</p><LearningProgress state={state} /><Link className="back-home" href="/"><ArrowLeft size={15} />Back to Home</Link></>
}
export type { PreviewState }
