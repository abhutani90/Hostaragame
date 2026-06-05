import { useState } from 'react'
import { PLAYBOOK } from '../lib/data'

export default function PlaybookTab() {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <div style={{ padding: '50px 20px 20px' }}>
      <h1 style={{ fontSize: 28, marginBottom: 6 }}>📖 Playbook</h1>
      <p style={{ color: 'var(--muted2)', fontSize: 14, marginBottom: 24 }}>Rules for every game at your party</p>

      {PLAYBOOK.map((game, i) => (
        <div key={game.id} style={{ marginBottom: 10, animation: `fadeUp 0.4s ease ${i * 0.06}s both` }}>
          <div
            onClick={() => setOpen(open === game.id ? null : game.id)}
            style={{
              background: 'var(--card)', borderRadius: open === game.id ? '16px 16px 0 0' : 16,
              padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 14,
              cursor: 'pointer', border: '1px solid var(--border2)',
              borderBottom: open === game.id ? 'none' : undefined,
            }}
          >
            <span style={{ fontSize: 28 }}>{game.emoji}</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{game.name}</div>
              <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>{game.players} · {game.materials}</div>
            </div>
            <span style={{ color: 'var(--muted)', fontSize: 18, transition: 'transform 0.3s', transform: open === game.id ? 'rotate(180deg)' : 'none' }}>▼</span>
          </div>

          {open === game.id && (
            <div style={{
              background: 'var(--card)', borderRadius: '0 0 16px 16px',
              padding: '0 18px 18px', border: '1px solid var(--border2)', borderTop: 'none',
            }}>
              <div style={{ height: 1, background: 'var(--border)', marginBottom: 14 }} />
              {game.rules.map((rule, j) => (
                <div key={j} style={{ display: 'flex', gap: 12, marginBottom: 10 }}>
                  <div style={{
                    width: 24, height: 24, borderRadius: '50%', flexShrink: 0,
                    background: 'rgba(124,58,237,0.2)', color: 'var(--purple-light)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 12, fontWeight: 700, marginTop: 1,
                  }}>{j + 1}</div>
                  <p style={{ fontSize: 14, color: 'var(--muted2)', lineHeight: 1.6 }}>{rule}</p>
                </div>
              ))}
              <div style={{
                background: 'rgba(245,158,11,0.1)', borderLeft: '3px solid var(--gold)',
                borderRadius: '0 8px 8px 0', padding: '10px 12px',
                fontSize: 13, color: 'var(--gold)', marginTop: 8,
              }}>
                💡 {game.tip}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
