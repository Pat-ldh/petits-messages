import Link from 'next/link'
import { MODES, MODE_ORDER } from '@/lib/modes'

const SAMPLES = [
  { mode: 'bday'   as const, to: 'Léa',   from: 'Antoine', msg: 'Joyeux anniv ma belle 🎂' },
  { mode: 'flower' as const, to: 'Marie',  from: 'Antoine', msg: 'Une petite fleur pour ton lundi.' },
  { mode: 'bravo'  as const, to: 'Sam',    from: 'Léo',     msg: "Bravo pour la soutenance — j'suis fier de toi." },
]

export default function PickerPage() {
  return (
    <div className="stage">
      <div className="phone mode-bday">
        <div className="statusbar">
          <span>9:41</span>
          <span className="right">
            <span className="dot"/><span className="dot"/><span className="dot"/>
            <span className="batt"/>
          </span>
        </div>

        <div className="screen page-in">
          <div className="topbar">
            <div>
              <div style={{ fontFamily: 'var(--sans)', fontWeight: 800, fontSize: 18, letterSpacing: '-0.01em' }}>
                petits messages
              </div>
              <div style={{ fontFamily: 'var(--script)', fontWeight: 600, color: 'var(--accent-deep)', fontSize: 22, lineHeight: 1, marginTop: 2 }}>
                envoie un petit mot.
              </div>
            </div>
            <span className="live-pill"><span className="d pulse-dot"/>v.1</span>
          </div>

          <div style={{ padding: '8px 22px 18px', color: 'var(--ink-2)', fontSize: 13, lineHeight: 1.45 }}>
            Pour quoi tu veux écrire aujourd&apos;hui&nbsp;? Choisis une ambiance — on bricole un lien, tu l&apos;envoies, c&apos;est tout.
          </div>

          <div className="scroll" style={{ paddingBottom: 22 }}>
            <div className="picker-grid">
              {MODE_ORDER.map(k => {
                const m = MODES[k]
                return (
                  <Link key={k} href={`/edit/${k}`} className={`mode-card mode-${k}`}>
                    <div className="swatch" />
                    <div className="emoji">{m.emoji}</div>
                    <div style={{ marginTop: 6 }}>
                      <div className="lbl">{m.label}</div>
                      <div className="sub">{m.tag}</div>
                    </div>
                  </Link>
                )
              })}
            </div>

            <div style={{ padding: '22px 22px 0', display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ flex: 1, height: 1, background: 'var(--line)' }}/>
              <div style={{ fontFamily: 'var(--script)', fontSize: 18, color: 'var(--ink-2)' }}>ou ouvre un exemple</div>
              <div style={{ flex: 1, height: 1, background: 'var(--line)' }}/>
            </div>

            <div style={{ display: 'flex', gap: 8, padding: '14px 22px 0', flexWrap: 'wrap' }}>
              {SAMPLES.map(s => {
                const m = MODES[s.mode]
                const href = `/m/${s.mode}?to=${encodeURIComponent(s.to)}&from=${encodeURIComponent(s.from)}&msg=${encodeURIComponent(s.msg)}`
                return (
                  <Link
                    key={s.mode}
                    href={href}
                    className={`mode-${s.mode}`}
                    style={{
                      textDecoration: 'none',
                      background: 'var(--accent-soft)',
                      color: 'var(--accent-deep)',
                      border: 0,
                      borderRadius: '999px',
                      padding: '8px 12px 8px 8px',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      fontFamily: 'var(--sans)',
                      fontWeight: 600,
                      fontSize: 12,
                    }}
                  >
                    <span style={{
                      width: 24, height: 24, borderRadius: '50%',
                      background: '#fff', display: 'inline-grid', placeItems: 'center', fontSize: 14,
                    }}>{m.emoji}</span>
                    ouvrir pour {s.to}
                  </Link>
                )
              })}
            </div>
          </div>

          <div className="watermark">
            100% dans l&apos;URL · pas de compte · <a href="#">comment ça marche ?</a>
          </div>
        </div>
      </div>
    </div>
  )
}
