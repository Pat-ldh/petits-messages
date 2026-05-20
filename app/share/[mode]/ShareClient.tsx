'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { MODES, type ModeKey } from '@/lib/modes'
import { BackIcon, LinkIcon, CopyIcon, MsgIcon, MailIcon, ShareIcon, WhatsAppIcon, ArrowIcon, CheckIcon } from '@/components/Icons'

function buildUrl(mode: ModeKey, to: string, from: string, msg: string) {
  const base = typeof window !== 'undefined' ? `${window.location.origin}/m/${mode}` : `/m/${mode}`
  const qs = new URLSearchParams()
  if (to)   qs.set('to', to)
  if (from) qs.set('from', from)
  if (msg)  qs.set('msg', msg)
  const q = qs.toString()
  return q ? `${base}?${q}` : base
}

function buildPrettyUrl(mode: ModeKey, to: string, from: string, msg: string) {
  const qs = new URLSearchParams()
  if (to)                    qs.set('to', to)
  if (from)                  qs.set('from', from)
  if (msg && msg.length < 30) qs.set('msg', msg)
  const q = qs.toString()
  return `petits.app/m/${mode}${q ? '?' + q : ''}`
}

export default function ShareClient({
  mode, to, from, msg,
}: {
  mode: ModeKey; to: string; from: string; msg: string
}) {
  const m = MODES[mode]
  const router = useRouter()
  const [toast, setToast] = useState<string | null>(null)

  const url = buildUrl(mode, to, from, msg)
  const prettyUrl = buildPrettyUrl(mode, to, from, msg)

  const showToast = (txt: string) => {
    setToast(txt)
    setTimeout(() => setToast(null), 1700)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      showToast('lien copié ✨')
    } catch {
      showToast('lien : ' + prettyUrl)
    }
  }

  const shareNative = async () => {
    if (navigator.share) {
      try { await navigator.share({ title: 'petits messages', text: `${m.amorce} ${to} — un petit mot pour toi`, url }) }
      catch { /* user cancelled */ }
    } else {
      copy()
    }
  }

  const openWhatsapp = () => {
    const text = encodeURIComponent(`${m.amorce} ${to || ''} ${url}`)
    window.open(`https://wa.me/?text=${text}`, '_blank')
  }

  const openSms = () => {
    const body = encodeURIComponent(`${m.amorce} ${to || ''} ${url}`)
    window.location.href = `sms:?&body=${body}`
  }

  const openMail = () => {
    const subject = encodeURIComponent(`${m.amorce} ${to || ''}`)
    const body = encodeURIComponent(`${msg || ''}\n\n${url}`)
    window.location.href = `mailto:?subject=${subject}&body=${body}`
  }

  return (
    <div className={`mode-${mode} screen soft page-in`}>

      {/* Topbar */}
      <div className="topbar">
        <button className="iconbtn" onClick={() => router.back()} aria-label="retour">
          <BackIcon />
        </button>
        <div className="crumb">Partager</div>
        <div style={{ width: 36 }}/>
      </div>

      {/* Content */}
      <div className="content-wrap">

        {/* Card preview */}
        <div className="card-letter">
          <div className="card-emoji">{m.emoji}</div>
          <div style={{ fontFamily: 'var(--sans)', fontWeight: 700, fontSize: 17, color: 'var(--ink)', marginTop: 18, lineHeight: 1.2 }}>
            {m.amorce}
          </div>
          <div className="card-to">{to || 'toi'}</div>
          {msg && <div className="card-msg">{msg}</div>}
          {from && <div className="card-from">— {from}</div>}
        </div>

        {/* URL bar */}
        <div className="url-bar">
          <LinkIcon width={15} height={15} stroke="var(--ink-2)" />
          <span className="url">{prettyUrl}</span>
          <button className="btn btn-sm" onClick={copy} style={{ padding: '8px 12px' }}>
            <CopyIcon width={14} height={14}/> copier
          </button>
        </div>

        {/* Share buttons */}
        <div>
          <div className="field-label">partage direct</div>
          <div className="share-quick">
            <button onClick={openWhatsapp}>
              <div className="icon-bubble"><WhatsAppIcon /></div>
              <span>WhatsApp</span>
            </button>
            <button onClick={openSms}>
              <div className="icon-bubble"><MsgIcon /></div>
              <span>SMS</span>
            </button>
            <button onClick={openMail}>
              <div className="icon-bubble"><MailIcon /></div>
              <span>Mail</span>
            </button>
            <button onClick={shareNative}>
              <div className="icon-bubble"><ShareIcon /></div>
              <span>autre</span>
            </button>
          </div>
        </div>

        <button
          className="btn btn-ghost"
          onClick={() => router.push(`/m/${mode}?to=${encodeURIComponent(to)}&from=${encodeURIComponent(from)}&msg=${encodeURIComponent(msg)}`)}
        >
          aperçu côté destinataire <ArrowIcon width={15} height={15}/>
        </button>

        <div style={{ textAlign: 'center', fontFamily: 'var(--script)', color: 'var(--ink-2)', fontSize: 18 }}>
          le lien encode tout. quand on l&apos;ouvre, on voit la carte.
        </div>

      </div>

      {toast && (
        <div className="toast">
          <CheckIcon width={14} height={14}/> {toast}
        </div>
      )}
    </div>
  )
}
