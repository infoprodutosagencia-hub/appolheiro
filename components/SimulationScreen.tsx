import React, { useState, useEffect } from 'react';
import { Game, SelectedBet } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, XCircle, ArrowRight, BrainCircuit } from 'lucide-react';

interface SimulationScreenProps {
  game: Game;
  slip: SelectedBet[];
  betAmount: number;
  initialBalance: number;
  onNext: () => void;
}

// --- TYPES FOR SIMULATION ENGINE ---
type MatchStatus = 'IDLE' | 'PLAYING' | 'GOAL_ANIMATION' | 'FINISHED';

interface GameEvent {
  id: number;
  time: string;
  text: string;
  type: 'INFO' | 'DANGER' | 'GOAL' | 'END';
  team?: 'HOME' | 'AWAY';
}

const SimulationScreen: React.FC<SimulationScreenProps> = ({ game, slip, betAmount, initialBalance, onNext }) => {
  const [status, setStatus] = useState<MatchStatus>('IDLE');
  const [matchTime, setMatchTime] = useState(0);
  const [score, setScore] = useState({ home: 0, away: 0 });
  const [events, setEvents] = useState<GameEvent[]>([]);
  
  // Result Screen States
  const [displayBalance, setDisplayBalance] = useState(initialBalance);
  const [isRebooting, setIsRebooting] = useState(false);

  // --- RIGGED LOGIC SETUP ---
  const isUserBettingHome = slip.some(s => s.selectionLabel === game.homeTeam);
  const isUserBettingAway = slip.some(s => s.selectionLabel === game.awayTeam);
  
  const winnerTeam = isUserBettingAway ? 'HOME' : 'AWAY'; 
  const loserTeam = isUserBettingAway ? 'AWAY' : 'HOME';
  
  const winnerName = winnerTeam === 'HOME' ? game.homeTeam : game.awayTeam;
  const loserName = winnerTeam === 'HOME' ? game.awayTeam : game.homeTeam;

  // --- TIMELINE SCRIPT ---
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    let timer = 0;

    setStatus('PLAYING');

    interval = setInterval(() => {
      timer += 1;
      
      let displayMinute = 0;
      if (timer < 13) {
        displayMinute = Math.round((timer / 13) * 75); 
      } else {
        displayMinute = 75 + Math.round(((timer - 13) / 5) * 15); 
      }
      setMatchTime(Math.min(displayMinute, 90));

      if (timer === 1) addEvent({ id: 1, time: "00'", text: "Apito Inicial! A bola está rolando!", type: 'INFO' });
      if (timer === 4) addEvent({ id: 2, time: "15'", text: `${loserName} pressiona! Grande defesa do goleiro!`, type: 'INFO', team: loserTeam });
      if (timer === 8) addEvent({ id: 3, time: "35'", text: "Jogo tenso e truncado no meio de campo...", type: 'INFO' });
      
      if (timer === 13) {
        setStatus('GOAL_ANIMATION');
        addEvent({ id: 4, time: "78'", text: `GOOOOOOOL DO ${winnerName.toUpperCase()}! QUE ZEBRA!`, type: 'GOAL', team: winnerTeam });
        setTimeout(() => {
          setScore(prev => winnerTeam === 'HOME' ? { ...prev, home: 1 } : { ...prev, away: 1 });
          setStatus('PLAYING');
        }, 3000);
      }

      if (timer === 18) {
        addEvent({ id: 5, time: "90+4'", text: "Fim de jogo! O árbitro apita.", type: 'END' });
        setStatus('FINISHED');
        clearInterval(interval);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [game, winnerName, loserName, winnerTeam, loserTeam]);

  // --- RESULT SCREEN ANIMATION ---
  useEffect(() => {
    if (status === 'FINISHED') {
      const targetBalance = initialBalance - betAmount;
      const duration = 2000;
      const steps = 50;
      const decrement = (initialBalance - targetBalance) / steps;
      let current = initialBalance;
      let stepCount = 0;

      const balanceInterval = setInterval(() => {
        current -= decrement;
        stepCount++;
        setDisplayBalance(current);
        
        if (stepCount >= steps) {
          setDisplayBalance(targetBalance);
          clearInterval(balanceInterval);
        }
      }, duration / steps);

      return () => clearInterval(balanceInterval);
    }
  }, [status, initialBalance, betAmount]);

  const addEvent = (event: GameEvent) => {
    setEvents(prev => [event, ...prev]);
  };

  const handleStartAI = () => {
    setIsRebooting(true);
    // Sound effect trigger would go here
    setTimeout(() => {
      onNext();
    }, 1500);
  };

  // --- RENDERERS ---

  if (isRebooting) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-white animate-[ping_0.2s_ease-out_1]"></div>
        <div className="text-green-500 font-mono text-xs md:text-sm p-4 opacity-80">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="whitespace-nowrap overflow-hidden animate-pulse">
              {`> SYSTEM_REBOOT_INIT --FORCE_OVERRIDE --ID=${Math.random().toString(36).substring(7)}`}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (status === 'FINISHED') {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center p-6 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-red-900/50 to-slate-900 pointer-events-none" />
        
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative z-10 w-full max-w-md flex flex-col items-center mt-10"
        >
          <div className="mb-6 relative">
             <div className="absolute inset-0 bg-red-500 blur-2xl opacity-20 rounded-full"></div>
             <XCircle className="w-24 h-24 text-red-500 relative z-10 animate-bounce" />
          </div>

          <h1 className="text-3xl font-black text-red-500 uppercase tracking-widest mb-2 text-center">
            NÃO FOI DESSA VEZ...
          </h1>
          <p className="text-gray-400 font-medium mb-8 text-center uppercase tracking-wide text-xs">
            Resultado Final: {score.home} - {score.away}
          </p>

          <div className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-2xl mb-8">
            <div className="flex justify-between items-center mb-4 text-sm text-gray-400">
              <span>Saldo Inicial</span>
              <span>R$ {initialBalance.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center mb-4 text-xl font-bold text-red-500">
              <span>Resultado</span>
              <span>- R$ {betAmount.toFixed(2)}</span>
            </div>
            <div className="h-px bg-slate-700 w-full mb-4"></div>
            <div className="flex justify-between items-center">
              <span className="text-gray-300 font-bold">Saldo Atual</span>
              <span className={`text-2xl font-black font-mono tracking-tight text-red-400`}>
                R$ {displayBalance.toFixed(2)}
              </span>
            </div>
          </div>

          {/* AI UPSELL CARD */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 border border-indigo-500/30 rounded-xl p-6 w-full mb-6 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <BrainCircuit className="w-24 h-24 text-cyan-400" />
            </div>
            
            <p className="text-cyan-300 text-xs font-bold uppercase tracking-wider mb-2">
              🤔 E se não fosse "sorte"?
            </p>
            <p className="text-white text-sm leading-relaxed mb-4">
              E se você pudesse remover o <span className="text-red-400 font-bold">ERRO HUMANO</span> da equação e apostar com dados reais?
            </p>

            <button 
              onClick={handleStartAI}
              className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold py-4 px-6 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all transform active:scale-95 flex items-center justify-center gap-3 border border-cyan-400/30 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
              <BrainCircuit className="w-5 h-5" />
              <span>VER APOSTA DA IA</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // --- LIVE MATCH UI ---
  return (
    <div className="min-h-screen bg-slate-900 flex flex-col relative overflow-hidden font-sans">
      <AnimatePresence>
        {status === 'GOAL_ANIMATION' && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.2 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 bg-green-900/90 backdrop-blur-sm flex flex-col items-center justify-center"
          >
            <motion.div 
              initial={{ y: 50 }}
              animate={{ y: 0 }}
              className="text-6xl font-black text-white italic tracking-tighter drop-shadow-[0_5px_5px_rgba(0,0,0,0.5)]"
            >
              GOOOOOOL!
            </motion.div>
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="mt-4 text-2xl font-bold text-yellow-400 uppercase"
            >
              {winnerName}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* TOP BAR: SCOREBOARD */}
      <div className="bg-slate-800 border-b border-slate-700 p-4 pt-6 shadow-lg z-20">
        <div className="flex justify-between items-center max-w-md mx-auto">
          <div className="flex flex-col items-center w-24">
            <span className="text-xl font-black text-white">{game.homeTeam.substring(0,3).toUpperCase()}</span>
            <span className="text-[10px] text-gray-400">CASA</span>
          </div>

          <div className="flex flex-col items-center">
            <div className="bg-slate-900 px-4 py-2 rounded-lg border border-slate-700 flex items-center gap-3 shadow-inner">
               <span className="text-2xl font-black text-yellow-400">{score.home}</span>
               <span className="text-gray-500 font-light text-xl">-</span>
               <span className="text-2xl font-black text-yellow-400">{score.away}</span>
            </div>
            <div className="mt-2 flex items-center gap-1.5">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-mono font-bold text-red-500">{matchTime < 10 ? `0${matchTime}` : matchTime}:00</span>
            </div>
          </div>

          <div className="flex flex-col items-center w-24">
            <span className="text-xl font-black text-white">{game.awayTeam.substring(0,3).toUpperCase()}</span>
            <span className="text-[10px] text-gray-400">FORA</span>
          </div>
        </div>
      </div>

      {/* MAIN: EVENT FEED */}
      <div className="flex-1 overflow-y-auto p-4 max-w-md mx-auto w-full space-y-3 mask-image-b">
         <AnimatePresence>
            {events.map((event) => (
              <motion.div 
                key={event.id}
                layout
                initial={{ opacity: 0, y: -20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={`p-4 rounded-xl border shadow-md relative overflow-hidden ${
                  event.type === 'GOAL' ? 'bg-green-900/40 border-green-500/50' : 
                  event.type === 'DANGER' ? 'bg-orange-900/30 border-orange-500/30' : 
                  'bg-slate-800 border-slate-700'
                }`}
              >
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-10 flex flex-col items-center">
                    <span className="text-xs font-mono font-bold text-gray-400">{event.time}</span>
                    <div className={`h-full w-0.5 mt-1 ${
                      event.type === 'GOAL' ? 'bg-green-500' : 'bg-slate-600'
                    }`}></div>
                  </div>
                  <div>
                    {event.type === 'GOAL' && (
                      <div className="text-xs font-bold text-green-400 uppercase mb-1 flex items-center gap-1">
                        <Activity className="w-3 h-3" /> GOL
                      </div>
                    )}
                    <p className={`text-sm font-medium ${event.type === 'GOAL' ? 'text-white' : 'text-gray-300'}`}>
                      {event.text}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
         </AnimatePresence>
         
         <div className="h-20"></div>
      </div>

      {/* BOTTOM: ACTIVE BET */}
      <div className="fixed bottom-0 left-0 right-0 p-4 z-30 bg-slate-900/90 backdrop-blur border-t border-slate-700">
        <div className="max-w-md mx-auto bg-slate-800 rounded-lg p-3 flex items-center justify-between border border-primary/30 shadow-[0_0_15px_rgba(255,87,34,0.1)]">
          <div>
            <p className="text-[10px] text-gray-400 uppercase font-bold mb-0.5">Sua Aposta Ativa</p>
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-sm truncate max-w-[150px]">
                {slip.length > 1 ? `Múltipla (${slip.length} seleções)` : slip[0]?.selectionLabel}
              </span>
              <span className="text-xs text-primary font-bold bg-primary/10 px-1.5 py-0.5 rounded">
                Potencial: R$ {(betAmount * slip.reduce((acc,s) => acc * s.odd, 1)).toFixed(2)}
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end">
             <div className="flex items-center gap-1.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                </span>
                <span className="text-[10px] font-bold text-green-500 uppercase">Em Jogo</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SimulationScreen;