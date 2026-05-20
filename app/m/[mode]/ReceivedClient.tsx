'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { MODES, type ModeKey } from '@/lib/modes'
import { EditIcon, ArrowIcon } from '@/components/Icons'

const REPLY_CHIPS = ['merci 💛', 'oui !', 'plus tard', 'à très vite', '🙏 ça me touche', 'bisous']

export default function ReceivedClient({
  mode, to, from, msg,
}: {
  mode: ModeKey; to: string; from: string; msg: string
}) {
  const m = MODES[mode]
  const router = useRouter()
  const [sheetOpen, setSheetOpen] = useState(false)
  const [reply, setReply] = useState<string | null>(null)

  const onReply = (text: string) => {
    setReply(text)
    setSheetOpen(false)
    setTimeout(() => setReply(null), 2200)
  }

  return (
    <div className="stage">
      <div className={`phone mode-${mode}`}>
        <div className="statusbar">
          <span>9:41</span>
          <span className="right">
            <span className="dot"/><span className="dot"/><span className="dot"/>
            <span className="batt"/>
          </span>
        </div>

        <div className={`screen soft page-in`}>
          <div className="topbar">
            <div className="crumb">tu as reçu un petit mot</div>
            <button className="iconbtn" onClick={() => router.push('/')} aria-label="envoyer un mot">
              <EditIcon />
            </button>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 24px', textAlign: 'center' }}>
            <div className="floaty" style={{ fontSize: 140, lineHeight: 1, marginBottom: 18, filter: 'drop-shadow(0 12px 22px rgba(0,0,0,.12))' }}>
              {m.emoji}
            </div>
            <div style={{ fontFamily: 'var(--script)', fontWeight: 700, fontSize: 54, lineHeight: 1, color: 'var(--accent-deep)' }}>
              {to || 'toi'},
            </div>
            {msg && (
              <div style={{ fontFamily: 'var(--script)', fontWeight: 500, fontSize: 24, lineHeight: 1.35, color: 'var(--ink)', marginTop: 12, textWrap: 'pretty', maxWidth: 320 }}>
                {msg}
              </div>
            )}
            {from && (
              <div style={{ fontFamily: 'var(--script)', fontWeight: 500, fontSize: 22, color: 'var(--ink-2)', marginTop: 18 }}>
                — {from}
              </div>
            )}
          </div>

          <div style={{ padding: '0 22px 22px', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-ghost" style={{ flex: 1 }} onClick={() => router.push('/')}>
                envoyer un mot
              </button>
              <button className="btn btn-accent" style={{ flex: 1 }} onClick={() => setSheetOpen(true)}>
                répondre <ArrowIcon width={15} height={15}/>
              </button>
            </div>
            <div style={{ textAlign: 'center', fontFamily: 'var(--script)', color: 'var(--ink-2)', fontSize: 16 }}>
              {reply ? <>réponse envoyée — «&nbsp;{reply}&nbsp;»</> : <>aucun compte, juste le lien. ☼</>}
            </div>
          </div>

          {/* Bottom sheet backdrop */}
          <div
            className={`sheet-back${sheetOpen ? ' open' : ''}`}
            onClick={() => setSheetOpen(false)}
          />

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
        </div>
      </div>
    </div>
  )
}
