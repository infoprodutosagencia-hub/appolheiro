export type AppStep = 'WELCOME' | 'QUIZ' | 'LOADING' | 'OFFER' | 'SIMULATOR' | 'SIMULATION' | 'AI_SEQUENCE' | 'SALES';

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  image: string;
  options: QuizOption[];
}

export interface UserAnswers {
  [questionId: number]: string;
}

// Simulator Types
export interface MarketOption {
  id: string;
  label: string;
  odd: number;
}

export interface Market {
  id: string;
  name: string;
  category: 'POPULARES' | 'GOLS' | 'ESCANTEIOS' | 'CARTOES' | 'CHUTES';
  options: MarketOption[];
  layout?: 'row' | 'column'; // To control grid vs list display
}

export interface Game {
  id: string;
  league: string;
  homeTeam: string;
  awayTeam: string;
  time: string;
  stadium: string;
  formHome: string[]; // ['V', 'E', 'V']
  formAway: string[];
  odds1x2: { home: number; draw: number; away: number };
  markets: Market[];
}

export interface SelectedBet {
  marketId: string;
  marketName: string;
  selectionId: string;
  selectionLabel: string;
  odd: number;
}