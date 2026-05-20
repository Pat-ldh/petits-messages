import Link from 'next/link'
import { MODES, MODE_ORDER } from '@/lib/modes'

const SAMPLES = [
  { mode: 'bday'   as const, to: 'Léa',   from: 'Antoine', msg: 'Joyeux anniv ma belle 🎂' },
  { mode: 'flower' as const, to: 'Marie',  from: 'Antoine', msg: 'Une petite fleur pour ton lundi.' },
  { mode: 'bravo'  as const, to: 'Sam',    from: 'Léo',     msg: "Bravo pour la soutenance — j'suis fier de toi." },
]

export default function PickerPage() {
  return (
    <div className="screen page-in">

      {/* Header */}
      <div className="topbar topbar-divider">
        <div>
          <div style={{ fontFamily: 'var(--sans)', fontWeight: 800, fontSize: 20, letterSpacing: '-0.02em' }}>
            petits messages
          </div>
          <div style={{ fontFamily: 'var(--script)', fontWeight: 600, color: 'var(--accent-deep)', fontSize: 22, lineHeight: 1, marginTop: 2 }}>
            envoie un petit mot.
          </div>
        </div>
        <span className="live-pill"><span className="d pulse-dot"/>v.1</span>
      </div>

      {/* Body */}
      <div style={{ flex: 1, paddingTop: 4 }}>
        <div className="wrap-wide">

          <p style={{ color: 'var(--ink-2)', fontSize: 14, lineHeight: 1.5, margin: '16px 0 20px' }}>
            Pour quoi tu veux écrire aujourd&apos;hui&nbsp;? Choisis une ambiance — on bricole un lien, tu l&apos;envoies, c&apos;est tout.
          </p>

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

          {/* Examples */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '28px 0 14px' }}>
            <div style={{ flex: 1, height: 1, background: 'var(--line)' }}/>
            <div style={{ fontFamily: 'var(--script)', fontSize: 18, color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>ou ouvre un exemple</div>
            <div style={{ flex: 1, height: 1, background: 'var(--line)' }}/>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', paddingBottom: 32 }}>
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
                    padding: '8px 14px 8px 8px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    fontFamily: 'var(--sans)',
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                >
                  <span style={{
                    width: 26, height: 26, borderRadius: '50%',
                    background: '#fff', display: 'inline-grid', placeItems: 'center', fontSize: 15,
                  }}>{m.emoji}</span>
                  ouvrir pour {s.to}
                </Link>
              )
            })}
          </div>

        </div>
      </div>

      {/* Footer */}
      <div className="watermark">
        100% dans l&apos;URL · pas de compte · <a href="#">comment ça marche&nbsp;?</a>
      </div>

    </div>
  )
}
