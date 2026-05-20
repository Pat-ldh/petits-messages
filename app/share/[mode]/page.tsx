import { notFound } from 'next/navigation'
import { isValidMode } from '@/lib/modes'
import ShareClient from './ShareClient'

export default async function SharePage({
  params,
  searchParams,
}: {
  params: Promise<{ mode: string }>
  searchParams: Promise<{ to?: string; from?: string; msg?: string }>
}) {
  const { mode } = await params
  if (!isValidMode(mode)) notFound()
  const { to = '', from = '', msg = '' } = await searchParams
  return <ShareClient mode={mode} to={to} from={from} msg={msg} />
}
