'use client'

import { useMemo, useState } from 'react'
import {
  ArrowRight,
  Bell,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Command,
  Compass,
  FileCheck2,
  HelpCircle,
  Home,
  Layers3,
  ListFilter,
  Menu,
  MoreHorizontal,
  Play,
  Search,
  Settings2,
  ShieldAlert,
  Sparkles,
  Target,
  Video,
  X,
} from 'lucide-react'

type Course = {
  title: string
  department: string
  status: 'In progress' | 'Not started' | 'Completed' | 'Assessment unlocked' | 'Retake needed' | 'Overdue'
  progress?: number
  detail: string
  due?: string
  color: string
  icon: string
}

const courseData: Course[] = [
  { title: 'Lockout/Tagout Essentials', department: 'Safety', status: 'In progress', progress: 62, detail: 'Video 5 of 6 · Verifying zero energy', due: 'Due in 3 days', color: 'mint', icon: 'LO' },
  { title: 'Machine Guarding Basics', department: 'Safety', status: 'Overdue', progress: 24, detail: 'Video 2 of 7 · Safe operating zones', due: 'Overdue · 20 Nov', color: 'orange', icon: 'MG' },
  { title: 'Root Cause Analysis with 5 Whys', department: 'Quality', status: 'In progress', progress: 38, detail: 'Video 3 of 8 · Finding the real cause', due: 'Due 12 Dec', color: 'lavender', icon: '5W' },
  { title: 'Reading SPC Charts', department: 'Quality', status: 'Assessment unlocked', progress: 100, detail: 'All videos complete · Assessment ready', color: 'sky', icon: 'SP' },
  { title: 'Fire Safety and Evacuation', department: 'Safety', status: 'Retake needed', progress: 100, detail: 'Assessment 55% · Pass mark 70%', color: 'rose', icon: 'FS' },
  { title: 'Leading a Shift Handover', department: 'Management', status: 'Not started', detail: '6 videos · 42 min total', due: 'Due 18 Dec', color: 'blue', icon: 'SH' },
  { title: '5S on the Shop Floor', department: 'Best practices', status: 'Completed', progress: 100, detail: 'Assessment passed · 86%', color: 'sage', icon: '5S' },
]

const navItems = [
  { label: 'Home', icon: Home },
  { label: 'My courses', icon: BookOpen },
  { label: 'Departments', icon: Layers3 },
  { label: 'Progress', icon: Target },
]

function BrandMark() {
  return <div className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></div>
}

function Sidebar({ mobileOpen, onClose }: { mobileOpen: boolean; onClose: () => void }) {
  const [active, setActive] = useState('Home')
  return <>
    {mobileOpen && <button className="mobile-scrim" onClick={onClose} aria-label="Close navigation" />}
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand"><BrandMark /><span className="brand-name">empower<span>one</span></span><button className="mobile-close" onClick={onClose} aria-label="Close navigation"><X size={19} /></button></div>
      <div className="workspace-chip"><span className="plant-dot" /><span>Pune plant</span><ChevronDown size={14} /></div>
      <div className="sidebar-label">LEARN</div>
      <nav className="side-nav" aria-label="Main navigation">
        {navItems.map(({ label, icon: Icon }) => <button key={label} className={`nav-link ${active === label ? 'selected' : ''}`} onClick={() => { setActive(label); onClose() }} aria-current={active === label ? 'page' : undefined} title={label}>
          <Icon size={19} strokeWidth={1.8} /><span>{label}</span>{label === 'My courses' && <span className="nav-count">7</span>}
        </button>)}
      </nav>
      <div className="sidebar-lower">
        <button className="nav-link"><HelpCircle size={19} strokeWidth={1.8} /><span>Help & support</span></button>
        <div className="profile-row"><div className="avatar">RS</div><div className="profile-copy"><strong>Riya Sharma</strong><span>Shift supervisor</span></div><MoreHorizontal size={18} className="profile-more" /></div>
      </div>
    </aside>
  </>
}

function StatusPill({ status }: { status: Course['status'] }) {
  const map: Record<Course['status'], string> = {
    'In progress': 'status-progress', 'Not started': 'status-neutral', Completed: 'status-done',
    'Assessment unlocked': 'status-ready', 'Retake needed': 'status-retake', Overdue: 'status-overdue',
  }
  return <span className={`status-pill ${map[status]}`}><span className="status-dot" />{status}</span>
}

function CourseArtwork({ course }: { course: Course }) {
  return <div className={`course-art art-${course.color}`} aria-hidden="true">
    <span className="art-dept">{course.department}</span>
    <span className="art-symbol">{course.icon}</span>
    <span className="art-lines"><i /><i /><i /></span>
    <span className="art-orbit" />
  </div>
}

function CourseCard({ course }: { course: Course }) {
  const action = course.status === 'Assessment unlocked' ? 'Start assessment' : course.status === 'Retake needed' ? 'Retake assessment' : course.status === 'Completed' ? 'Review course' : course.status === 'Not started' ? 'Start course' : 'Continue course'
  return <article className="course-card">
    <CourseArtwork course={course} />
    <div className="course-card-body">
      <div className="course-card-top"><span className="dept-label">{course.department}</span><button className="icon-button course-more" aria-label={`More options for ${course.title}`}><MoreHorizontal size={18} /></button></div>
      <h3>{course.title}</h3>
      <div className="course-detail">{course.detail}</div>
      {course.progress !== undefined && <div className="course-progress-track" aria-label={`${course.progress}% complete`}><span style={{ width: `${course.progress}%` }} /></div>}
      <div className="course-card-foot"><StatusPill status={course.status} />{course.due && <span className={`course-due ${course.status === 'Overdue' ? 'due-over' : ''}`}>{course.due}</span>}</div>
      <button className="course-action" aria-label={`${action}: ${course.title}`}>{action}<ArrowRight size={15} /></button>
    </div>
  </article>
}

function WeeklyCheckin({ goalMet, newLearner }: { goalMet: boolean; newLearner: boolean }) {
  const minutes = newLearner ? 0 : goalMet ? 52 : 32
  const goal = 45
  const pct = Math.min(100, (minutes / goal) * 100)
  return <section className="panel weekly-panel">
    <div className="panel-heading"><div><span className="eyebrow">YOUR WEEK</span><h2>A steady pace, Riya.</h2></div><button className="text-link" aria-label="See all progress">Progress <ArrowRight size={15} /></button></div>
    <div className="weekly-content">
      <div className="weekly-ring" style={{ '--progress': `${pct}%` } as React.CSSProperties} aria-label={`${minutes} of ${goal} minutes this week`}>
        <div className="ring-center"><strong>{minutes}<small>min</small></strong><span>of {goal} min</span></div>
      </div>
      <div className="weekly-stats">
        <div className="week-stat"><div className="stat-icon streak-icon"><Sparkles size={17} /></div><div><strong>{newLearner ? '—' : '4 weeks'}</strong><span>Learning streak</span></div></div>
        <div className="stat-divider" />
        <div className="week-stat"><div className="stat-icon finish-icon"><Check size={17} /></div><div><strong>{newLearner ? 'Start your first' : '6 courses · 6 assessments'}</strong><span>Completed so far</span></div></div>
      </div>
    </div>
    <div className={`weekly-note ${goalMet ? 'note-met' : ''}`}><span className="note-mark">{goalMet ? <Check size={14} /> : <span />}</span>{newLearner ? 'Your first learning session will start your weekly progress.' : goalMet ? 'Weekly goal met. You made time to keep learning.' : 'Just 13 more minutes to reach your weekly goal.'}</div>
  </section>
}

function DeadlinesPanel({ newLearner }: { newLearner: boolean }) {
  return <section className="panel deadlines-panel">
    <div className="panel-heading"><div><span className="eyebrow">ON YOUR RADAR</span><h2>Deadlines</h2></div><button className="icon-button" aria-label="More deadline options"><MoreHorizontal size={19} /></button></div>
    {newLearner ? <div className="empty-deadlines"><div className="empty-check"><Check size={18} /></div><div><strong>You&apos;re all caught up</strong><span>New due dates will appear here.</span></div></div> : <div className="deadline-list">
      <div className="deadline-item urgent"><div className="deadline-icon"><ShieldAlert size={17} /></div><div className="deadline-info"><strong>Machine Guarding Basics</strong><span>Safety · 5 videos remaining</span></div><span className="deadline-time overdue-text">20 Nov</span></div>
      <div className="deadline-item"><div className="deadline-icon due-icon"><Clock3 size={17} /></div><div className="deadline-info"><strong>Lockout/Tagout Essentials</strong><span>Safety · 1 video remaining</span></div><span className="deadline-time">In 3 days</span></div>
      <div className="deadline-item"><div className="deadline-icon due-icon"><Clock3 size={17} /></div><div className="deadline-info"><strong>Root Cause Analysis with 5 Whys</strong><span>Quality · 5 videos remaining</span></div><span className="deadline-time">12 Dec</span></div>
    </div>}
    <button className="panel-bottom-link">View all deadlines <ArrowRight size={15} /></button>
  </section>
}

function LiveSession({ newLearner }: { newLearner: boolean }) {
  return <section className="session-card">
    <div className="session-top"><span className="session-label"><span className="live-pip" />LIVE EXPERT SESSION</span><span className="session-date">THU <b>10</b> DEC</span></div>
    {newLearner ? <><h2>Learn from someone who&apos;s done it.</h2><p>Expert sessions for your courses will show up here.</p><button className="session-cta">Explore courses <ArrowRight size={15} /></button></> : <><h2>Ask an expert: Cutting changeover time</h2><div className="session-host"><div className="host-avatar">SI</div><span><strong>Suresh Iyer</strong><small>Manufacturing improvement lead</small></span></div><div className="session-foot"><span><Clock3 size={15} />4:00 PM · 60 min</span><button className="session-cta">View session <ArrowRight size={15} /></button></div></>}
  </section>
}

function ContinueCard({ state }: { state: 'default' | 'goal' | 'new' | 'assessment' | 'retake' }) {
  const resumeCourse = state === 'retake' ? courseData[4] : state === 'assessment' ? courseData[3] : courseData[0]
  const isAssessment = state === 'assessment' || state === 'retake'
  return <section className="continue-card">
    <div className="continue-main">
      <div className="continue-overline"><span className="continue-pip" />{state === 'new' ? 'A GOOD PLACE TO BEGIN' : isAssessment ? 'READY WHEN YOU ARE' : 'PICK UP WHERE YOU LEFT OFF'}<span className="continue-time"><Clock3 size={14} />{state === 'new' ? '12 min' : isAssessment ? '10 min' : '7 min left'}</span></div>
      <div className="continue-copy"><span className="continue-dept">{state === 'new' ? 'SAFETY · YOUR FIRST COURSE' : resumeCourse.department.toUpperCase()}</span><h2>{state === 'new' ? 'Build confidence around machine safety.' : isAssessment ? resumeCourse.title : resumeCourse.title}</h2><p>{state === 'new' ? 'Start with a short video on creating a safer space for everyone.' : state === 'assessment' ? 'Your videos are complete. Take the assessment when you’re ready.' : state === 'retake' ? 'Your last score was 55%. Review the videos, then try again.' : 'Video 5 of 6 · Verifying zero energy'}</p></div>
      <div className="continue-bottom"><div className="continue-progress"><div className="progress-label"><span>{state === 'new' ? 'A short first step' : isAssessment ? state === 'assessment' ? 'Videos complete' : 'Assessment · 55% score' : 'Course progress'}</span><strong>{state === 'new' ? '12 min' : isAssessment ? state === 'assessment' ? 'Ready' : 'Retake' : '62%'}</strong></div><div className="progress-track"><span style={{ width: state === 'new' ? '0%' : isAssessment ? '100%' : '62%' }} /></div></div><button className="primary-action">{state === 'new' ? 'Start first video' : state === 'assessment' ? 'Start assessment' : state === 'retake' ? 'Retake assessment' : 'Resume video'}<Play size={15} fill="currentColor" /></button></div>
    </div>
    <div className={`continue-visual ${isAssessment ? 'visual-assessment' : ''}`} aria-hidden="true"><div className="visual-grid" /><div className="visual-sun" /><div className="visual-arc arc-one" /><div className="visual-arc arc-two" /><div className="visual-tile"><span>{isAssessment ? 'A' : '05'}</span></div><div className="play-orb"><Play size={18} fill="currentColor" /></div><span className="visual-caption">{isAssessment ? 'COURSE COMPLETE' : 'SAFETY PRACTICE'}</span></div>
  </section>
}

export default function EmpowerDashboard() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [filter, setFilter] = useState('All courses')
  const [state, setState] = useState<'default' | 'goal' | 'new' | 'assessment' | 'retake'>('default')
  const [searchOpen, setSearchOpen] = useState(false)
  const isNew = state === 'new'
  const filteredCourses = useMemo(() => {
    if (filter === 'All courses') return isNew ? [courseData[0], courseData[1], courseData[2]] : courseData
    if (filter === 'In progress') return courseData.filter(course => course.status === 'In progress' || course.status === 'Overdue')
    if (filter === 'To start') return courseData.filter(course => course.status === 'Not started')
    if (filter === 'Completed') return courseData.filter(course => course.status === 'Completed' || course.status === 'Assessment unlocked' || course.status === 'Retake needed')
    return courseData
  }, [filter, isNew])

  return <div className="app-shell">
    <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    <main className="main-area">
      <header className="topbar"><div className="topbar-left"><button className="mobile-menu icon-button" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={21} /></button><span className="breadcrumb">Learning space</span><ChevronRight size={14} className="breadcrumb-chevron" /><span className="breadcrumb-current">Home</span></div><div className="topbar-actions"><div className="state-control"><span>Preview state</span><select aria-label="Choose dashboard preview state" value={state} onChange={event => setState(event.target.value as typeof state)}><option value="default">Riya · usual week</option><option value="goal">Weekly goal met</option><option value="assessment">Assessment unlocked</option><option value="retake">Retake needed</option><option value="new">New learner</option></select><ChevronDown size={13} /></div><button className="icon-button search-button" aria-label="Search courses" onClick={() => setSearchOpen(!searchOpen)}><Search size={19} /></button><button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><i /></button></div></header>
      {searchOpen && <div className="search-strip"><Search size={17} /><input autoFocus placeholder="Search courses and videos" aria-label="Search courses and videos" /><button onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={17} /></button></div>}
      <div className="page-content">
        <div className="welcome-row"><div><span className="eyebrow">MONDAY, 30 NOVEMBER 2026 <span className="date-dot">·</span> SHIFT SUPERVISOR</span><h1>{isNew ? 'Welcome, Riya.' : 'Good morning, Riya.'}</h1><p>{isNew ? 'Your learning starts with one small step.' : 'A little progress, made regularly, goes a long way.'}</p></div><button className="departments-link"><Compass size={16} />Browse departments<ArrowRight size={14} /></button></div>
        <div className="primary-grid"><ContinueCard state={state} /><WeeklyCheckin goalMet={state === 'goal'} newLearner={isNew} /></div>
        <div className="secondary-grid"><DeadlinesPanel newLearner={isNew} /><LiveSession newLearner={isNew} /></div>
        <section className="courses-section">
          <div className="courses-heading"><div><span className="eyebrow">YOUR LEARNING</span><h2>My courses <span className="course-total">{isNew ? 3 : 7}</span></h2></div><button className="text-link courses-view">View all courses <ArrowRight size={15} /></button></div>
          <div className="course-filters" role="tablist" aria-label="Filter courses">{['All courses', 'In progress', 'To start', 'Completed'].map((item) => <button key={item} role="tab" aria-selected={filter === item} className={filter === item ? 'filter-active' : ''} onClick={() => setFilter(item)}>{item}{item === 'In progress' && <span className="filter-count">2</span>}</button>)}<button className="filter-options" aria-label="More course filters"><ListFilter size={17} /></button></div>
          {filteredCourses.length ? <div className="course-grid">{filteredCourses.map((course) => <CourseCard key={course.title} course={course} />)}</div> : <div className="course-empty"><div className="empty-check"><Check size={18} /></div><strong>No courses in this view yet</strong><span>Choose another filter or explore your departments.</span></div>}
        </section>
        <footer className="page-footer"><span>Learning that fits the shift.</span><span>Need a hand? <button>Contact learning support</button></span></footer>
      </div>
    </main>
  </div>
}
