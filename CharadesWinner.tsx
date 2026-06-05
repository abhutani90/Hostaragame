import { Screen } from '../../App'
import { useCharadesStore } from '../../lib/store'

export default function CharadesWinner({ nav }: { nav: (s: Screen) => void }) {
  const { scoreA, scoreB, resetGame } = useCharadesStore()
  const winner = scoreA > scoreB ? 'A' : scoreB > scoreA ? 'B' : null

  return (
    <div style={{ padding: '60px 20px 20px', textAlign: 'center' }}>
      <div style={{ fontSize: 80, marginBottom: 20, animation: 'bounce-in 0.6s ease' }}>
        {winner ? '🏆' : '🤝'}
      </div>
      <h1 style={{ fontSize: 36, marginBottom: 8 }}>
        {winner ? `Team ${winner} Wins!` : "It's a Tie!"}
      </h1>
      <p style={{ color: 'var(--muted2)', fontSize: 16, marginBottom: 32 }}>
        {winner ? `With ${Math.max(scoreA,scoreB)} points — Amazing game!` : `Both teams scored ${scoreA} — So close!`}
      </p>

      <div style={{ marginBottom: 32 }}>
        {[{team:'A',score:scoreA,isWinner:scoreA>=scoreB},{team:'B',score:scoreB,isWinner:scoreB>scoreA}].map(({team,score,isWinner}) => (
          <div key={team} style={{
            background: isWinner?'rgba(124,58,237,0.1)':'var(--card)',
            border: `1px solid ${isWinner?'rgba(124,58,237,0.4)':'var(--border2)'}`,
            borderRadius: 16, padding: '16px 20px', display: 'flex', alignItems: 'center', marginBottom: 10,
          }}>
            <div style={{ flex: 1, fontWeight: 700, fontSize: 16 }}>Team {team}</div>
            <div style={{ fontSize: 36, fontFamily: 'Syne', fontWeight: 900, color: isWinner?'var(--purple-light)':'var(--text)' }}>{score}</div>
            {isWinner && <div style={{ marginLeft: 8, fontSize: 20 }}>🏆</div>}
          </div>
        ))}
      </div>

      <button className="btn btn-primary" style={{ marginBottom: 12 }} onClick={() => nav('party')}>
        🏠 Back to Home
      </button>
      <button className="btn btn-secondary" onClick={() => { resetGame(); nav('charades-setup') }}>
        🔄 Play Again
      </button>
    </div>
  )
}
