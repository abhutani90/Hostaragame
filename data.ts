// MOVIES DATABASE
export const MOVIES = {
  bollywood: [
    'Sholay','Dilwale Dulhania Le Jayenge','Kabhi Khushi Kabhie Gham','3 Idiots','PK',
    'Dangal','Bajrangi Bhaijaan','Padmaavat','Gully Boy','Stree','Andhadhun','Bala',
    'Uri','Article 15','Ludo','Shershaah','Pathaan','Jawan','Animal','Bhool Bhulaiyaa 2',
    'Sonu Ke Titu Ki Sweety','Mohenjo Daro','Rocky Aur Rani Ki Prem Kahani','Brahmastra',
    'Tiger Zinda Hai','War','Sultan','Lagaan','Devdas','Mughal-E-Azam','Dil Chahta Hai',
    'Taare Zameen Par','Badhaai Ho','Good Newwz','Sooryavanshi','Bell Bottom','Radhe',
    'Laxmii','Shakuntala Devi','Gunjan Saxena','Mumbai Saga','Jersey','Phone Bhoot',
    'Bhediya','Cirkus','Tu Jhoothi Main Makkaar','Adipurush','Gadar 2','OMG 2',
    'Zara Hatke Zara Bachke','Dunki','Tiger 3','Sam Bahadur','12th Fail','Fighter',
    'Article 370','Shaitaan','Maidaan','Stree 2','Bhool Bhulaiyaa 3','Singham Again',
    'Pushpa 2','Kalki 2898 AD','Mr and Mrs Mahi','Vicky Vidya Ka Woh Wala Video',
    'Do Aur Do Pyaar','Srikanth','Chamkila','Bade Miyan Chote Miyan','Yodha',
    'Crew','Merry Christmas','Razakar','Swatantrya Veer Savarkar','Crakk',
    'Teri Baaton Mein Aisa Uljha Jiya','Sadu','Loveyapa','Sky Force','Emergency',
    'Deva','Azaad','Baby John','Varun','Sikandar','Mission Raniganj',
    'Fukrey 3','Dream Girl 2','OMG Oh My God','Kisi Ka Bhai Kisi Ki Jaan',
    'Selfiee','Shehzada','Bholaa','Kuttey','Gaslight','Mission Majnu','Faraaz',
    'Dhoom','Dhoom 2','Dhoom 3','Don','Don 2','Ra.One','Enthiran',
    'Krrish','Krrish 3','Bang Bang','Heropanti','Student Of The Year',
    'Ae Dil Hai Mushkil','Raazi','Tumhari Sulu','Piku','Queen','Highway',
    'Lootera','Barfi','Kahaani','Kahaani 2','Pink','Rustom','Airlift',
    'Baby','Special 26','A Wednesday','Gangs of Wasseypur','Gangs of Wasseypur 2',
    'Talaash','Haider','Bangistan','Dil Dhadakne Do','Tamasha','Fitoor',
    'Kapoor And Sons','Neerja','M.S. Dhoni','Toilet Ek Prem Katha','Saaho',
    'Kabir Singh','De De Pyaar De','Chhichhore','Batla House','Judgementall Hai Kya',
    'Dream Girl','Housefull 4','Dabangg 3','Good Newwz','Tanhaji',
  ],
  hollywood: [
    'Avengers Endgame','The Dark Knight','Inception','Interstellar','Titanic','Avatar',
    'Jurassic Park','The Lion King','Forrest Gump','Home Alone','Die Hard','The Matrix',
    'Fight Club','Gladiator','Shrek','Finding Nemo','The Incredibles','WALL-E','Up',
    'Toy Story','Frozen','Moana','Coco','Encanto','Doctor Strange','Black Panther',
    'Spider-Man No Way Home','Thor Ragnarok','Iron Man','Guardians of the Galaxy',
    'Top Gun Maverick','Oppenheimer','Barbie','The Batman','Fast X','Sonic',
    'Everything Everywhere All at Once','Mission Impossible Dead Reckoning',
    'Indiana Jones Dial of Destiny','Aquaman','Wonka','Avatar Way of Water',
    'Doctor Strange Multiverse of Madness','Thor Love and Thunder','Ant-Man Quantumania',
    'Guardians of the Galaxy Vol 3','The Flash','Indiana Jones','Transformers',
    'Jurassic World Dominion','Minions Rise of Gru','Bullet Train','Elvis',
    'The Northman','Nope','Glass Onion','The Menu','Prey','Smile','Halloween Ends',
    'Black Adam','Amsterdam','Ambulance','The Lost City','Uncharted','Morbius',
    'Venom Let There Be Carnage','Free Guy','The Suicide Squad','Jungle Cruise',
    'Raya and the Last Dragon','Soul','Onward','Tenet','Wonder Woman 1984',
    'Birds of Prey','Bad Boys for Life','Sonic 2','Sonic 3','Deadpool Wolverine',
    'Inside Out 2','Despicable Me 4','Kingdom of the Planet of the Apes','Alien Romulus',
    'Transformers One','Moana 2','Mufasa','Gladiator 2','Wicked','Red One',
  ],
  southindian: [
    'Bahubali The Beginning','Bahubali The Conclusion','KGF Chapter 1','KGF Chapter 2',
    'Pushpa The Rise','RRR','Vikram','Beast','Varisu','Thunivu','PS-1','PS-2',
    'Kantara','777 Charlie','Sarkaru Vaari Paata','Major','Bheemla Nayak',
    'Radhe Shyam','Dasara','Veera Simha Reddy','Waltair Veerayya','HanuMan',
    'Guntur Kaaram','Leo','Jailer','Master','Mersal','Sarkar','Bigil',
    'Vikram Vedha','Liger','Karthikeya 2','Sita Ramam','Bimbisara',
    'Skanda','Eagle','Devara','Singham Returns Tamil','Lubber Pandhu',
    'Meiyazhagan','Amaran','Vettaiyan','Kanguva','Pushpa 2 Tamil','RRR Telugu',
    'Salaar','Bhairathi Ranagal','UI','KA','Game Changer','Sankranthiki Vasthunam',
    'Daaku Maharaaj','Ustaad Bhagat Singh','Robinhood','Dragon','Retro',
    'Thalapathy 69','Coolie','Lucky Baskhar','Saripodhaa Sanivaaram',
    'Raayan','Indian 2','Kalki 2898 AD Telugu','Tillu Square','Gangs of Godavari',
  ],
}

export const ALL_MOVIES = [...MOVIES.bollywood, ...MOVIES.hollywood, ...MOVIES.southindian]

// CARD CHAOS VARIATIONS
export const VARIATIONS: Record<string, Record<string, Array<{icon:string,rule:string,desc:string}>>> = {
  teenpatti: {
    mild: [
      {icon:'♥️',rule:'All Hearts are Jokers',desc:'Any heart card acts as any card you want this round!'},
      {icon:'👑',rule:'Aces are Wild',desc:'All Aces become jokers for this round'},
      {icon:'2️⃣',rule:'2s and 5s are Jokers',desc:'All twos and fives are wild cards this round'},
      {icon:'🔄',rule:'Lowest Hand Wins',desc:'Worst hand takes the pot this round!'},
      {icon:'👁️',rule:'All Players Play Seen',desc:'No blind play allowed this round'},
      {icon:'♠️',rule:'Spades Double Points',desc:'Pure spade sequence scores double'},
    ],
    spicy: [
      {icon:'💣',rule:'King of Spades is Bomb',desc:'Whoever holds K♠ must fold immediately!'},
      {icon:'🔀',rule:'Swap One Card',desc:'After seeing cards, swap 1 card with the deck'},
      {icon:'🎭',rule:'Color Beats Sequence',desc:'Flush beats Pure Sequence this round only'},
      {icon:'⬆️',rule:'Blind Bets are Double',desc:'All blind bets count as double this round'},
      {icon:'🃏',rule:'Joker Changes Each Turn',desc:'Host picks a new joker card each betting round'},
      {icon:'👥',rule:'Team Play Round',desc:'Left and right neighbors share a hand!'},
    ],
    wild: [
      {icon:'🌈',rule:'All Cards are Jokers!',desc:'Every card can act as any value — pure chaos!'},
      {icon:'🔃',rule:'Hand Rankings Reversed',desc:'High Card is best, Trail is worst this round!'},
      {icon:'🎲',rule:'Extra Card Round',desc:'Everyone gets 4 cards, discard 1 before showdown'},
      {icon:'🃏',rule:'Muflis Teen Patti',desc:'Completely reversed rankings! Worst hand wins!'},
      {icon:'💥',rule:'Last Card Flip',desc:'Everyone flips their last card face up for all!'},
      {icon:'🤫',rule:'Silent Auction Round',desc:'No verbal betting — write bets on paper only!'},
    ],
  },
  rummy: {
    mild: [
      {icon:'🃏',rule:'Extra Joker Round',desc:'Two jokers per deck active this round'},
      {icon:'⏱️',rule:'Speed Rummy',desc:'Each player has only 30 seconds per turn!'},
      {icon:'♥️',rule:'Hearts Half Points',desc:'Heart cards count as half points if stuck'},
      {icon:'🔄',rule:'Open Deck Round',desc:'Everyone plays with cards face-up!'},
    ],
    spicy: [
      {icon:'❌',rule:'No Jokers Allowed',desc:'Pure skill round — no wild cards!'},
      {icon:'👀',rule:'Peek a Card',desc:'Once this round peek at one opponent\'s card'},
      {icon:'🔀',rule:'Forced Swap',desc:'At 5th turn swap your worst card with left neighbor'},
    ],
    wild: [
      {icon:'🌪️',rule:'Hurricane Round',desc:'After every 3 turns discard piles shuffle back in!'},
      {icon:'🃏',rule:'Wild Card Rummy',desc:'First card drawn by each player is their joker!'},
    ],
  },
  bluff: {
    mild: [
      {icon:'🃏',rule:'Double Bluff Allowed',desc:'Place 2 different ranks in one turn this round'},
      {icon:'👁️',rule:'One Free Peek',desc:'Peek at top of pile once without challenging'},
      {icon:'🤝',rule:'Alliance Round',desc:'Secretly show cards to one ally this round'},
    ],
    spicy: [
      {icon:'💥',rule:'Power Bluff',desc:'If not caught bluffing, challenger takes extra 5 cards!'},
      {icon:'🎭',rule:'Mandatory Bluff',desc:'Everyone MUST bluff at least once — no honest plays!'},
    ],
    wild: [
      {icon:'🤪',rule:'Ultimate Chaos',desc:'Claim ANY rank regardless of what you\'re placing!'},
      {icon:'🃏',rule:'Double or Nothing',desc:'If caught bluffing, take double the pile!'},
    ],
  },
  andarbahar: {
    mild: [
      {icon:'♥️',rule:'Red Cards Pay Double',desc:'If joker is red, Andar winnings double!'},
      {icon:'🎯',rule:'Middle Option',desc:'Bet on "Middle" — joker appears in exactly 13 cards'},
    ],
    spicy: [
      {icon:'🔀',rule:'Switch Round',desc:'After joker revealed, 10 seconds to switch your bet!'},
      {icon:'💰',rule:'Side Bet Round',desc:'Guess joker suit for 3x payout'},
    ],
    wild: [
      {icon:'🃏',rule:'Two Joker Round',desc:'Both jokers must land same side to win!'},
      {icon:'🎲',rule:'Blind Bet Round',desc:'Bets placed BEFORE joker is revealed!'},
    ],
  },
}

// PLAYBOOK DATA
export const PLAYBOOK = [
  {
    id: 'charades', emoji: '🎭', name: 'Dumb Charades',
    players: '4-20 players', materials: 'Just this app!',
    rules: [
      'Divide into 2 teams',
      'One player gets a secret movie name on phone',
      'They act it out silently — no speaking or mouthing words',
      'Team must guess the movie within the time limit',
      'Correct guess = +1 point for the team',
    ],
    tip: 'Show number of words with fingers first! Then syllables.',
  },
  {
    id: 'teenpatti', emoji: '🃏', name: 'Teen Patti',
    players: '3-6 players', materials: 'One deck of cards, chips/coins',
    rules: [
      'Each player gets 3 cards face down',
      'Players bet in turns — play blind or seen',
      'Hand rankings: Trail > Pure Sequence > Sequence > Color > Pair > High Card',
      'Best hand at showdown wins the pot',
      'Use Card Chaos for exciting variations each round!',
    ],
    tip: 'Blind players bet half of what seen players bet.',
  },
  {
    id: 'rummy', emoji: '🀄', name: 'Rummy',
    players: '2-6 players', materials: 'One or two decks of cards',
    rules: [
      'Each player gets 13 cards',
      'Draw and discard cards each turn',
      'Form valid sets (same rank) and sequences (consecutive same suit)',
      'Must have at least 2 sequences — one must be pure (no joker)',
      'First to complete valid combinations wins!',
    ],
    tip: 'Always aim for a pure sequence first — it\'s mandatory!',
  },
  {
    id: 'bluff', emoji: '🎭', name: 'Bluff',
    players: '3-8 players', materials: 'One deck of cards',
    rules: [
      'All cards are dealt to players',
      'Players place cards face-down claiming a specific rank',
      'Anyone can call "Bluff!" and check the cards',
      'If bluffing: bluffer takes all cards. If honest: challenger takes all!',
      'First to empty their hand wins!',
    ],
    tip: 'Watch body language! Confidence is key whether you\'re honest or bluffing.',
  },
  {
    id: 'musicalchairs', emoji: '🪑', name: 'Musical Chairs',
    players: '5-20 players', materials: 'Chairs, music speaker',
    rules: [
      'Set up one fewer chair than number of players',
      'Play music and players walk around chairs',
      'When music stops everyone races to sit!',
      'Player without a chair is eliminated',
      'Remove one chair each round until one winner remains',
    ],
    tip: 'Stay close to chairs near the end of the music!',
  },
  {
    id: 'passingparcel', emoji: '🎁', name: 'Passing The Parcel',
    players: '5-15 players', materials: 'Wrapped gift, music',
    rules: [
      'Wrap a gift in multiple layers — one per player',
      'Sit in a circle and pass the parcel when music plays',
      'When music stops the holder unwraps one layer',
      'Each layer can have a small forfeit or treat inside',
      'Person who unwraps the final layer wins the prize!',
    ],
    tip: 'Add dares or questions in each layer for extra fun!',
  },
  {
    id: 'newspaperdance', emoji: '💃', name: 'Newspaper Dance',
    players: '6-20 players', materials: 'Newspapers, music',
    rules: [
      'Each pair gets a full newspaper sheet to stand on',
      'Dance while music plays — both must stay on paper',
      'When music stops fold the paper in half',
      'Pairs who step off the paper are eliminated',
      'Last pair standing on smallest piece wins!',
    ],
    tip: 'Lift your partner if the paper gets too small — it\'s allowed!',
  },
  {
    id: 'minutetowinit', emoji: '⏱️', name: 'Minute To Win It',
    players: '2-20 players', materials: 'Various household items',
    rules: [
      'Each challenge must be completed in 60 seconds',
      'Players compete one at a time or in teams',
      'Challenges: Stack Oreos on forehead, bounce ping pong into cup, etc.',
      'Point for each completed challenge',
      'Most points after all challenges wins!',
    ],
    tip: 'Great for mixing teams — use Card Chaos timer for 60 seconds!',
  },
]

// SECRET IMPOSTER WORDS
export const IMPOSTER_WORDS: Record<string, string[]> = {
  movies: ['Sholay','Avatar','Titanic','The Dark Knight','Dangal','RRR','3 Idiots','Bahubali','KGF','Pushpa','Jawan','Pathaan','Animal','Stree','Oppenheimer','Barbie'],
  food: ['Butter Chicken','Biryani','Paneer Tikka','Samosa','Dosa','Idli','Chole Bhature','Pav Bhaji','Pizza','Burger','Sushi','Pasta','Gulab Jamun','Rasgulla','Kheer','Jalebi'],
  places: ['Goa','Mumbai','Delhi','Jaipur','Kerala','Manali','Shimla','Agra','Varanasi','Udaipur','Ladakh','Coorg','Ooty','Mysore','Rishikesh','Darjeeling'],
  celebrities: ['Shah Rukh Khan','Virat Kohli','Deepika Padukone','Ranveer Singh','Priyanka Chopra','Alia Bhatt','Salman Khan','Amitabh Bachchan','MS Dhoni','Sachin Tendulkar'],
  mixed: [],
}
IMPOSTER_WORDS.mixed = [...IMPOSTER_WORDS.movies, ...IMPOSTER_WORDS.food, ...IMPOSTER_WORDS.places, ...IMPOSTER_WORDS.celebrities]

// STORE TYPES
export interface Player { id: string; name: string; team: 'A' | 'B' }
export interface GameSession {
  id: string
  partyName: string
  date: string
  players: Player[]
  game: string
  scoreA: number
  scoreB: number
  winner: string
}

// Simple localStorage helpers
export const storage = {
  getSessions: (): GameSession[] => {
    try { return JSON.parse(localStorage.getItem('hostara_sessions') || '[]') } catch { return [] }
  },
  saveSession: (s: GameSession) => {
    const sessions = storage.getSessions()
    sessions.unshift(s)
    localStorage.setItem('hostara_sessions', JSON.stringify(sessions.slice(0, 20)))
  },
}
