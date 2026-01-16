import { QuizQuestion, Game } from './types';

// Using high-quality Unsplash IDs directly for reliability instead of random source
export const IMAGES = {
  STADIUM_HERO: "https://i.postimg.cc/kGPdpzm4/Gemini-Generated-Image-hjkg8lhjkg8lhjkg.png", 
  WATCHING_GAME: "https://images.unsplash.com/photo-1518091043644-c1d4457512c6?auto=format&fit=crop&w=800&q=80",
  STRESSED_MAN: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&w=800&q=80", 
  TACTICS: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?auto=format&fit=crop&w=800&q=80",
  WALLET: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&w=800&q=80",
};

export const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Com que frequência você costuma fazer apostas esportivas?",
    image: IMAGES.WATCHING_GAME,
    options: [
      { id: 'daily', text: 'Todos os dias' },
      { id: 'weekend', text: 'Apenas nos fins de semana' },
      { id: 'rarely', text: 'Raramente / Sou iniciante' },
    ],
  },
  {
    id: 2,
    question: "Quando você segue esses canais de Tips, qual é o maior problema que você encontra?",
    image: "https://i.postimg.cc/js9Y3wvC/Gemini-Generated-Image-gv8l2ygv8l2ygv8l.png", 
    options: [
      { id: 'late', text: '⏰ Tips chegam atrasadas' },
      { id: 'complicated', text: '🧠 Muita análise complicada' },
      { id: 'wrong', text: '❌ Resultado não bate' },
      { id: 'none', text: '🙅‍♂️ Não uso canais' },
    ],
  },
  {
    id: 3,
    question: "Em qual mercado você se sente mais confiante?",
    image: "https://i.postimg.cc/3NkDtyYb/Gemini-Generated-Image-47t3aa47t3aa47t3.png",
    options: [
      { id: '1x2', text: 'Vencedor da Partida (1x2)' },
      { id: 'goals', text: 'Gols (Over/Under)' },
      { id: 'corners', text: 'Escanteios e Cartões' },
    ],
  },
  {
    id: 4,
    question: "Você costuma apostar em jogos de quais ligas?",
    image: "https://i.postimg.cc/sgLfJnvf/Gemini-Generated-Image-m0tr96m0tr96m0tr.png",
    options: [
      { id: 'br', text: 'Brasileirão' },
      { id: 'euro', text: 'Premier/La Liga/Série A' },
      { id: 'ucl', text: 'Champions/Libertadores' },
      { id: 'all', text: 'Todas as Ligas' },
    ],
  },
];

export const GAMES_DATA: Game[] = [
  {
    id: 'fla-pal',
    league: '🇧🇷 CAMPEONATO BRASILEIRO - Série A',
    homeTeam: 'Flamengo',
    awayTeam: 'Palmeiras',
    time: 'Hoje, 16:00',
    stadium: 'Maracanã',
    formHome: ['V', 'E', 'V', 'E', 'E'],
    formAway: ['V', 'V', 'E', 'V', 'E'],
    odds1x2: { home: 2.20, draw: 3.30, away: 3.10 },
    markets: [
      {
        id: 'm1', name: 'RESULTADO FINAL', category: 'POPULARES', layout: 'row',
        options: [{ id: '1', label: 'Flamengo', odd: 2.20 }, { id: 'x', label: 'Empate', odd: 3.30 }, { id: '2', label: 'Palmeiras', odd: 3.10 }]
      },
      {
        id: 'm2', name: 'TOTAL DE GOLS', category: 'POPULARES', layout: 'row',
        options: [
          { id: 'o25', label: 'Over 2.5', odd: 1.85 }, { id: 'u25', label: 'Under 2.5', odd: 1.95 },
          { id: 'o15', label: 'Over 1.5', odd: 1.35 }, { id: 'u15', label: 'Under 1.5', odd: 3.20 },
          { id: 'o35', label: 'Over 3.5', odd: 3.10 }, { id: 'u35', label: 'Under 3.5', odd: 1.38 }
        ]
      },
      {
        id: 'm3', name: 'AMBAS MARCAM', category: 'POPULARES', layout: 'row',
        options: [{ id: 'bts_y', label: 'Sim', odd: 1.72 }, { id: 'bts_n', label: 'Não', odd: 2.10 }]
      },
      {
        id: 'm4', name: 'TOTAL DE ESCANTEIOS', category: 'ESCANTEIOS', layout: 'row',
        options: [
          { id: 'co95', label: 'Over 9.5', odd: 1.90 }, { id: 'cu95', label: 'Under 9.5', odd: 1.90 },
          { id: 'co105', label: 'Over 10.5', odd: 2.15 }, { id: 'cu105', label: 'Under 10.5', odd: 1.68 }
        ]
      },
      {
        id: 'm5', name: 'TOTAL DE CARTÕES', category: 'CARTOES', layout: 'row',
        options: [
          { id: 'cao45', label: 'Over 4.5', odd: 2.05 }, { id: 'cau45', label: 'Under 4.5', odd: 1.75 },
          { id: 'cao55', label: 'Over 5.5', odd: 2.70 }, { id: 'cau55', label: 'Under 5.5', odd: 1.45 }
        ]
      },
       {
        id: 'm6', name: 'TOTAL DE CHUTES AO GOL', category: 'CHUTES', layout: 'row',
        options: [
          { id: 'cho105', label: 'Over 10.5', odd: 1.82 }, { id: 'chu105', label: 'Under 10.5', odd: 1.98 },
          { id: 'cho125', label: 'Over 12.5', odd: 2.20 }, { id: 'chu125', label: 'Under 12.5', odd: 1.65 }
        ]
      }
    ]
  },
  {
    id: 'liv-mci',
    league: '🏴󠁧󠁢󠁥󠁮󠁧󠁿 PREMIER LEAGUE',
    homeTeam: 'Liverpool',
    awayTeam: 'Man City',
    time: 'Hoje, 14:30',
    stadium: 'Anfield',
    formHome: ['V', 'V', 'E', 'D', 'E'],
    formAway: ['V', 'V', 'V', 'E', 'E'],
    odds1x2: { home: 2.35, draw: 3.20, away: 2.90 },
    markets: [
       {
        id: 'm1', name: 'RESULTADO FINAL', category: 'POPULARES', layout: 'row',
        options: [{ id: '1', label: 'Liverpool', odd: 2.35 }, { id: 'x', label: 'Empate', odd: 3.20 }, { id: '2', label: 'Man City', odd: 2.90 }]
      },
      {
        id: 'm2', name: 'TOTAL DE GOLS', category: 'GOLS', layout: 'row',
        options: [
          { id: 'o25', label: 'Over 2.5', odd: 1.65 }, { id: 'u25', label: 'Under 2.5', odd: 2.20 }
        ]
      }
    ]
  },
  {
    id: 'rma-bar',
    league: '🇪🇸 LA LIGA',
    homeTeam: 'Real Madrid',
    awayTeam: 'Barcelona',
    time: 'Hoje, 17:00',
    stadium: 'Santiago Bernabéu',
    formHome: ['V', 'V', 'V', 'D', 'E'],
    formAway: ['E', 'V', 'V', 'E', 'E'],
    odds1x2: { home: 2.45, draw: 3.10, away: 3.00 },
    markets: [
       {
        id: 'm1', name: 'RESULTADO FINAL', category: 'POPULARES', layout: 'row',
        options: [{ id: '1', label: 'Real Madrid', odd: 2.45 }, { id: 'x', label: 'Empate', odd: 3.10 }, { id: '2', label: 'Barcelona', odd: 3.00 }]
      },
      {
        id: 'm2', name: 'TOTAL DE GOLS', category: 'GOLS', layout: 'row',
        options: [
          { id: 'o25', label: 'Over 2.5', odd: 1.70 }, { id: 'u25', label: 'Under 2.5', odd: 2.10 }
        ]
      }
    ]
  }
];