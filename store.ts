import { create } from 'zustand'
import { Player } from './data'

interface PartyState {
  partyName: string
  players: Player[]
  currentGame: string
  setPartyName: (n: string) => void
  setPlayers: (p: Player[]) => void
  addPlayer: (name: string, team: 'A' | 'B') => void
  removePlayer: (id: string) => void
  autoGenerateTeams: () => void
  setCurrentGame: (g: string) => void
  reset: () => void
}

export const usePartyStore = create<PartyState>((set, get) => ({
  partyName: 'Welcome to the Party!',
  players: [],
  currentGame: '',

  setPartyName: (partyName) => set({ partyName }),

  setPlayers: (players) => set({ players }),

  addPlayer: (name, team) => set(s => ({
    players: [...s.players, { id: Date.now().toString(), name, team }]
  })),

  removePlayer: (id) => set(s => ({
    players: s.players.filter(p => p.id !== id)
  })),

  autoGenerateTeams: () => {
    const players = [...get().players]
    const shuffled = players.sort(() => Math.random() - 0.5)
    const updated = shuffled.map((p, i) => ({ ...p, team: (i % 2 === 0 ? 'A' : 'B') as 'A' | 'B' }))
    set({ players: updated })
  },

  setCurrentGame: (currentGame) => set({ currentGame }),

  reset: () => set({ partyName: 'Welcome to the Party!', players: [], currentGame: '' }),
}))

// Charades game state
interface CharadesState {
  category: string
  mode: 'classic' | 'rapid'
  timer: number
  rounds: number
  currentRound: number
  currentTeam: 'A' | 'B'
  scoreA: number
  scoreB: number
  actorIndexA: number
  actorIndexB: number
  skipUsed: boolean
  currentMovie: string
  usedMovies: string[]
  turnHistory: Array<{movie: string, result: 'correct'|'fail'|'skip'}>
  timeLeft: number
  paused: boolean

  setCategory: (c: string) => void
  setMode: (m: 'classic' | 'rapid') => void
  setTimer: (t: number) => void
  setRounds: (r: number) => void
  setCurrentMovie: (m: string) => void
  addUsedMovie: (m: string) => void
  setTimeLeft: (t: number) => void
  setPaused: (p: boolean) => void
  setSkipUsed: (s: boolean) => void
  addHistory: (item: {movie: string, result: 'correct'|'fail'|'skip'}) => void
  nextTurn: (teamAPlayers: Player[], teamBPlayers: Player[]) => void
  addScore: (team: 'A' | 'B', pts: number) => void
  resetGame: () => void
  getTurnHistory: () => Array<{movie: string, result: 'correct'|'fail'|'skip'}>
}

export const useCharadesStore = create<CharadesState>((set, get) => ({
  category: 'bollywood',
  mode: 'classic',
  timer: 60,
  rounds: 3,
  currentRound: 1,
  currentTeam: 'A',
  scoreA: 0,
  scoreB: 0,
  actorIndexA: 0,
  actorIndexB: 0,
  skipUsed: false,
  currentMovie: '',
  usedMovies: [],
  turnHistory: [],
  timeLeft: 60,
  paused: false,

  setCategory: (category) => set({ category }),
  setMode: (mode) => set({ mode }),
  setTimer: (timer) => set({ timer }),
  setRounds: (rounds) => set({ rounds }),
  setCurrentMovie: (currentMovie) => set({ currentMovie }),
  addUsedMovie: (m) => set(s => ({ usedMovies: [...s.usedMovies, m] })),
  setTimeLeft: (timeLeft) => set({ timeLeft }),
  setPaused: (paused) => set({ paused }),
  setSkipUsed: (skipUsed) => set({ skipUsed }),
  addHistory: (item) => set(s => ({ turnHistory: [...s.turnHistory, item] })),
  getTurnHistory: () => get().turnHistory,
  addScore: (team, pts) => set(s => team === 'A' ? { scoreA: s.scoreA + pts } : { scoreB: s.scoreB + pts }),

  nextTurn: (teamAPlayers, teamBPlayers) => {
    const s = get()
    if (s.currentTeam === 'A') {
      set({ currentTeam: 'B', skipUsed: false, turnHistory: [], actorIndexB: (s.actorIndexB + 1) % Math.max(1, teamBPlayers.length) })
    } else {
      set({
        currentTeam: 'A',
        currentRound: s.currentRound + 1,
        skipUsed: false,
        turnHistory: [],
        actorIndexA: (s.actorIndexA + 1) % Math.max(1, teamAPlayers.length),
      })
    }
  },

  resetGame: () => set({
    currentRound: 1, currentTeam: 'A', scoreA: 0, scoreB: 0,
    actorIndexA: 0, actorIndexB: 0, skipUsed: false,
    currentMovie: '', usedMovies: [], turnHistory: [], timeLeft: 60, paused: false,
  }),
}))
