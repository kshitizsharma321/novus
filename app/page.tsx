import { HomePage, type PreviewState } from '@/components/empower-dashboard'

const states: PreviewState[] = ['usual', 'goal-met', 'assessment', 'retake', 'no-completed', 'new']

export default async function Page({ searchParams }: { searchParams: Promise<{ state?: string }> }) {
  const { state: requestedState } = await searchParams
  const state = states.includes(requestedState as PreviewState) ? requestedState as PreviewState : 'usual'
  return <HomePage state={state} />
}
