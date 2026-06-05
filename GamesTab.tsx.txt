import { Screen } from '../App'

export default function GamesTab({ nav }: { nav: (s: Screen) => void }) {
  const games = [
    { id: 'charades-setup', icon: '🎭', name: 'Dumb Charades', desc: 'Act out movies — Classic or Rapid Fire!', color: '#7c3aed', tag: 'FEATURED' },
    { id: 'imposter', icon: '🕵️', name: 'Secret Imposter', desc: 'Everyone gets a word — except the spy!', color: '#ec4899', tag: 'HOT' },
    { id: 'cardchaos', icon: '🃏', name: 'Card Chaos', desc: 'Random variations for Teen Patti & more', color: '#f59e0b', tag: 'NEW' },
    { id: 'truthordare', icon: '🔥', name: 'Truth or Dare', desc: 'Classic questions and wild challenges!', color: '#ef4444', tag: 'FUN' },
    { id: 'neverhaveiever', icon: '🤚', name: 'Never Have I Ever', desc: 'Find out secrets about your friends!', color: '#10b981', tag: 'SOCIAL' },
  ]

  return (
    <div style={{ padding: '50px 20px 20px' }}>
      <h1 style={{ fontSize: 28, marginBottom: 4 }}>Games</h1>
      <p style={{ color: 'var(--muted2)', fontSize: 14, marginBottom: 24 }}>All games ready — no setup needed!</p>

      {games.map((g, i) => (
        <div key={g.id} onClick={() => nav(g.id as Screen)} style={{
          borderRadius: 24, padding: '18px 20px', marginBottom: 12, cursor: 'pointer',
          background: `linear-gradient(135deg, ${g.color}18, ${g.color}08)`,
          border: `1px solid ${g.color}33`,
          display: 'flex', alignItems: 'center', gap: 16,
          animation: `fadeUp 0.4s ease ${i * 0.08}s both`,
          transition: 'transform 0.15s',
        }}
          onTouchStart={e => (e.currentTarget.style.transform = 'scale(0.98)')}
          onTouchEnd={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          <div style={{ width: 56, height: 56, borderRadius: 16, background: `${g.color}22`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, flexShrink: 0 }}>{g.icon}</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ fontWeight: 700, fontSize: 16 }}>{g.name}</span>
              <span style={{ background: g.color, color: 'white', borderRadius: 20, padding: '2px 8px', fontSize: 9, fontWeight: 800, letterSpacing: 1 }}>{g.tag}</span>
            </div>
            <div style={{ fontSize: 13, color: 'var(--muted2)' }}>{g.desc}</div>
          </div>
          <div style={{ color: 'var(--muted)', fontSize: 18 }}>→</div>
        </div>
      ))}
    </div>
  )
}
