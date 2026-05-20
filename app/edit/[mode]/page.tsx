import { notFound } from 'next/navigation'
import { isValidMode } from '@/lib/modes'
import EditorClient from './EditorClient'

export default async function EditPage({ params }: { params: Promise<{ mode: string }> }) {
  const { mode } = await params
  if (!isValidMode(mode)) notFound()
  return <EditorClient mode={mode} />
}
