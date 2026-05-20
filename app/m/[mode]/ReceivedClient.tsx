'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { MODES, type ModeKey } from '@/lib/modes'
import { EditIcon, ArrowIcon, CheckIcon } from '@/components/Icons'

const REPLY_CHIPS = ['merci 💛', 'oui !', 'plus tard', 'à très vite', '🙏 ça me touche', 'bisous']

function buildReplyUrl(mode: ModeKey, to: string, from: string, msg: string) {
  const base = `${window.location.origin}/m/${mode}`
  const qs = new URLSearchParams()
  if (to)  qs.set('to', to)
  if (from) qs.set('from', from)
  if (msg) qs.set('msg', msg)
  return `${base}?${qs.toString()}`
}

export default function ReceivedClient({
  mode, to, from, msg,
}: {
  mode: ModeKey; to: string; from: string; msg: string
}) {
  const m = MODES[mode]
  const router = useRouter()
  const [sheetOpen, setSheetOpen] = useState(false)
  const [toast, setToast] = useState<string | null>(null)

  const showToast = (txt: string) => {
    setToast(txt)
    setTimeout(() => setToast(null), 1700)
  }

  const onReply = async (text: string) => {
    setSheetOpen(false)
    const replyUrl = buildReplyUrl(mode, from, to, text)
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'petits messages',
          text: `${m.amorce} ${from || ''} — un petit mot pour toi`,
          url: replyUrl,
        })
      } catch { /* annulé par l'utilisateur */ }
    } else {
      try {
        await navigator.clipboard.writeText(replyUrl)
        showToast('lien copié ✨')
      } catch {
        showToast('lien : ' + replyUrl)
      }
    }
  }

  return (
    <div className={`mode-${mode} screen soft page-in`}>

      {/* Topbar */}
      <div className="topbar">
        <div className="crumb">tu as reçu un petit mot</div>
        <button className="iconbtn" onClick={() => router.push('/')} aria-label="envoyer un mot">
          <EditIcon />
        </button>
      </div>

      {/* Centered emoji + message */}
      <div className="received-center">
        <div className="floaty" style={{ fontSize: 120, lineHeight: 1, marginBottom: 20, filter: 'drop-shadow(0 12px 22px rgba(0,0,0,.12))' }}>
          {m.emoji}
        </div>
        <div style={{ fontFamily: 'var(--script)', fontWeight: 700, fontSize: 56, lineHeight: 1, color: 'var(--accent-deep)' }}>
          {to || 'toi'},
        </div>
        {msg && (
          <div style={{ fontFamily: 'var(--script)', fontWeight: 500, fontSize: 26, lineHeight: 1.35, color: 'var(--ink)', marginTop: 14, maxWidth: 480 }}>
            {msg}
          </div>
        )}
        {from && (
          <div style={{ fontFamily: 'var(--script)', fontWeight: 500, fontSize: 22, color: 'var(--ink-2)', marginTop: 20 }}>
            — {from}
          </div>
        )}
      </div>

      {/* Actions */}
      <div style={{ padding: '0 20px 32px', maxWidth: 560, margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => router.push('/')}>
            envoyer un mot
          </button>
          <button className="btn btn-accent" style={{ flex: 1 }} onClick={() => setSheetOpen(true)}>
            répondre <ArrowIcon width={15} height={15}/>
          </button>
        </div>
        <div style={{ textAlign: 'center', fontFamily: 'var(--script)', color: 'var(--ink-2)', fontSize: 16 }}>
          aucun compte, juste le lien. ☼
        </div>
      </div>

      {/* Bottom sheet backdrop */}
      <div className={`sheet-back${sheetOpen ? ' open' : ''}`} onClick={() => setSheetOpen(false)} />

      {/* Bottom sheet */}
      <div className={`sheet${sheetOpen ? ' open' : ''}`}>
        <div className="grab" />
        <h3>répondre à {from || 'lui'}</h3>
        <div className="reply-chips">
          {REPLY_CHIPS.map(t => (
            <button key={t} className="reply-chip" onClick={() => onReply(t)}>{t}</button>
          ))}
        </div>
        <button className="btn btn-ghost btn-sm" style={{ marginTop: 14, width: '100%' }} onClick={() => setSheetOpen(false)}>
          fermer
        </button>
      </div>

      {toast && (
        <div className="toast">
          <CheckIcon width={14} height={14}/> {toast}
        </div>
      )}

    </div>
  )
}
