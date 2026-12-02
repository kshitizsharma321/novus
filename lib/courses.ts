export type Course = { title: string; department: string; status: 'In progress' | 'Not started' | 'Completed' | 'Assessment ready' | 'Retake needed'; progress?: number; detail: string; due?: string; dueDate?: string; minutesLeft?: number; videosLeft?: number; assessmentScore?: number; durationMinutes: number; lastWatched?: string; nextVideo?: string; color: string; icon: string }

export const courseData: Course[] = [
  { title: 'Lockout/Tagout Essentials', department: 'Safety', status: 'In progress', progress: 62, detail: 'Video 5 of 6 · Verifying zero energy', due: 'Due in 3 days · Thu 3 Dec', dueDate: '2026-12-03', minutesLeft: 7, videosLeft: 1, durationMinutes: 38, lastWatched: '2026-11-30T09:20:00', nextVideo: 'Verifying zero energy', color: 'mint', icon: 'LO' },
  { title: 'Machine Guarding Basics', department: 'Safety', status: 'In progress', progress: 24, detail: 'Video 2 of 7 · Safe operating zones', due: 'Overdue · Fri 20 Nov', dueDate: '2026-11-20', minutesLeft: 28, videosLeft: 5, durationMinutes: 52, lastWatched: '2026-11-28T14:10:00', nextVideo: 'Safe operating zones', color: 'orange', icon: 'MG' },
  { title: 'Root Cause Analysis with 5 Whys', department: 'Quality', status: 'In progress', progress: 38, detail: 'Video 3 of 8 · Finding the real cause', due: 'Due 12 Dec', dueDate: '2026-12-12', minutesLeft: 35, videosLeft: 6, durationMinutes: 55, lastWatched: '2026-11-26T10:00:00', nextVideo: 'Finding the real cause', color: 'lavender', icon: '5W' },
  { title: 'Reading SPC Charts', department: 'Quality', status: 'Assessment ready', progress: 100, detail: 'All videos complete · Assessment ready', dueDate: '2026-12-08', minutesLeft: 12, durationMinutes: 44, lastWatched: '2026-11-25T12:30:00', color: 'sky', icon: 'SP' },
  { title: 'Fire Safety and Evacuation', department: 'Safety', status: 'Retake needed', progress: 100, detail: 'Assessment 55% · Pass mark 70%', dueDate: '2026-12-05', minutesLeft: 18, assessmentScore: 55, durationMinutes: 34, lastWatched: '2026-11-24T15:30:00', color: 'rose', icon: 'FS' },
  { title: 'Leading a Shift Handover', department: 'Management', status: 'Not started', detail: '6 videos · 42 min total', due: 'Due 18 Dec', dueDate: '2026-12-18', minutesLeft: 42, videosLeft: 6, durationMinutes: 42, color: 'blue', icon: 'SH' },
  { title: '5S on the Shop Floor', department: 'Best practices', status: 'Completed', progress: 100, detail: 'Assessment passed · 86%', durationMinutes: 30, color: 'sage', icon: '5S' },
  { title: 'Electrical Safety for Operators', department: 'Safety', status: 'Not started', detail: '5 videos · 36 min total', due: 'Due 8 Dec', dueDate: '2026-12-08', minutesLeft: 36, videosLeft: 5, durationMinutes: 36, color: 'orange', icon: 'ES' },
  { title: 'Quality Checks at the Line', department: 'Quality', status: 'Not started', detail: '4 videos · 26 min total', due: 'Due 10 Dec', dueDate: '2026-12-10', minutesLeft: 26, videosLeft: 4, durationMinutes: 26, color: 'sky', icon: 'QC' },
  { title: 'Coaching for Better Shifts', department: 'Management', status: 'Not started', detail: '7 videos · 48 min total', due: 'Due 14 Dec', dueDate: '2026-12-14', minutesLeft: 48, videosLeft: 7, durationMinutes: 48, color: 'blue', icon: 'CB' },
  { title: 'Standard Work: The Basics', department: 'Best practices', status: 'Not started', detail: '5 videos · 31 min total', due: 'Due 21 Dec', dueDate: '2026-12-21', minutesLeft: 31, videosLeft: 5, durationMinutes: 31, color: 'sage', icon: 'SW' },
  { title: 'Understanding the Production Flow', department: 'Manufacturing', status: 'In progress', progress: 18, detail: 'Video 2 of 9 · From order to output', due: 'Due 15 Dec', dueDate: '2026-12-15', minutesLeft: 54, videosLeft: 8, durationMinutes: 63, lastWatched: '2026-11-22T08:40:00', nextVideo: 'From order to output', color: 'mint', icon: 'PF' },
]

/** One short line about where a learner is in a course. Used on Home (Deadlines) and in the My courses overdue pop-up. */
export function courseProgressLine(course: Course) {
  if (course.status === 'Assessment ready') return 'Videos complete'
  if (course.status === 'Retake needed') return `Assessment score · ${course.assessmentScore ?? 0}%`
  if (course.status === 'Completed') return 'Completed'
  const left = course.videosLeft ?? 0
  if (course.status === 'Not started') return `${left} ${left === 1 ? 'video' : 'videos'} to watch`
  return `${left} ${left === 1 ? 'video' : 'videos'} left`
}

export const completedCourseCount = courseData.filter(course => course.status === 'Completed').length
