'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { MODES, type ModeKey } from '@/lib/modes'
import { BackIcon, ArrowIcon } from '@/components/Icons'

export default function EditorClient({ mode }: { mode: ModeKey }) {
  const m = MODES[mode]
  const router = useRouter()
  const [to, setTo] = useState('')
  const [msg, setMsg] = useState('')
  const [from, setFrom] = useState('')

  const canContinue = to.trim().length > 0

  const onContinue = () => {
    const qs = new URLSearchParams()
    if (to)   qs.set('to', to)
    if (from) qs.set('from', from)
    if (msg)  qs.set('msg', msg)
    router.push(`/share/${mode}?${qs.toString()}`)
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
            <button className="iconbtn" onClick={() => router.back()} aria-label="retour">
              <BackIcon />
            </button>
            <div className="crumb">{m.label}</div>
            <span className="live-pill"><span className="d pulse-dot"/>aperçu live</span>
          </div>

          {/* Live preview */}
          <div style={{ padding: '4px 22px 0' }}>
            <div className="card-letter" style={{ padding: '24px 22px 22px' }}>
              <div className="card-emoji" style={{ fontSize: 54 }}>{m.emoji}</div>
              <div style={{ fontFamily: 'var(--sans)', fontWeight: 700, fontSize: 16, color: 'var(--ink)', marginTop: 14, lineHeight: 1.2 }}>
                {m.amorce}
              </div>
              <div className="card-to" style={{ fontSize: 36, marginTop: 6 }}>
                {to ? to : <span style={{ color: 'var(--muted)' }}>prénom…</span>}
              </div>
              {msg && <div className="card-msg" style={{ fontSize: 20, marginTop: 8 }}>{msg}</div>}
              {from && <div className="card-from">— {from}</div>}
              {!msg && !from && (
                <div style={{ fontFamily: 'var(--script)', color: 'var(--muted)', fontSize: 18, marginTop: 10 }}>
                  tes mots apparaîtront ici ↓
                </div>
              )}
            </div>
          </div>

          {/* Form */}
          <div className="scroll" style={{ padding: '18px 22px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <div className="field-label">à</div>
              <input
                className="field field-script"
                placeholder="Léa"
                value={to}
                onChange={e => setTo(e.target.value)}
                autoFocus
                maxLength={30}
              />
            </div>
            <div>
              <div className="field-label">mot (optionnel)</div>
              <textarea
                className="field"
                placeholder={m.placeholder}
                value={msg}
                onChange={e => setMsg(e.target.value)}
                rows={3}
                maxLength={240}
              />
              <div style={{ textAlign: 'right', fontFamily: 'var(--sans)', fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>
                {msg.length}/240
              </div>
            </div>
            <div>
              <div className="field-label">de</div>
              <input
                className="field"
                placeholder="ton prénom (optionnel)"
                value={from}
                onChange={e => setFrom(e.target.value)}
                maxLength={30}
              />
            </div>

            <button className="btn" disabled={!canContinue} onClick={onContinue} style={{ marginTop: 6 }}>
              Continuer <ArrowIcon width={16} height={16}/>
            </button>
            <div style={{ textAlign: 'center', fontFamily: 'var(--script)', color: 'var(--ink-2)', fontSize: 17, marginTop: -2 }}>
              (ça génère un petit lien, juste à toi)
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
