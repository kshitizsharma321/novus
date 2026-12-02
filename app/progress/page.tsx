import type { Metadata } from 'next'
import { ProgressPage, type PreviewState } from '@/components/empower-dashboard'

export const metadata: Metadata = { title: 'Progress | EmpowerOne' }
const states: PreviewState[] = ['usual', 'goal-met', 'assessment', 'retake', 'no-completed', 'new']

export default async function Page({ searchParams }: { searchParams: Promise<{ state?: string }> }) {
  const { state: requestedState } = await searchParams
  const state = states.includes(requestedState as PreviewState) ? requestedState as PreviewState : 'usual'
  return <ProgressPage state={state} />
}
