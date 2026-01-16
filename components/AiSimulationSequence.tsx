import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, CheckCircle, Database, Lock, TrendingUp, Activity, PlayCircle, Trophy, Wallet, Zap } from 'lucide-react';
import { Game } from '../types';

interface AiSimulationProps {
  game: Game;
  onComplete: () => void;
}

type Step = 'BOOT' | 'ANALYSIS' | 'VALUE_HUNT' | 'BETTING' | 'LIVE_GAME' | 'VICTORY';

const AiSimulationSequence: React.FC<AiSimulationProps> = ({ game, onComplete }) => {
  const [internalStep, setInternalStep] = useState<Step>('BOOT');
  
  // -- BOOT STATE --
  const [bootLines, setBootLines] = useState<string[]>([]);
  
  // -- ANALYSIS STATE --
  const [analysisProgress, setAnalysisProgress] = useState(0);

  // -- BETTING STATE --
  const [aiBalance, setAiBalance] = useState(250.00);
  const [activeBets, setActiveBets] = useState<any[]>([]);

  // -- GAME STATE --
  const [gameEvents, setGameEvents] = useState<any[]>([]);
  const [gameTime, setGameTime] = useState(0);
  const [gameScore, setGameScore] = useState({ home: 0, away: 0 });

  // -- VICTORY STATE --
  const [finalProfit, setFinalProfit] = useState(0);

  // 1. BOOT SEQUENCE
  useEffect(() => {
    if (internalStep === 'BOOT') {
      const lines = [
        '> Conectando ao SofaScore API...',
        '> Conectando ao FootyStats...',
        '> Carregando banco de dados...',
        '> Inicializando algoritmo preditivo...'
      ];
      
      lines.forEach((line, index) => {
        setTimeout(() => {
          setBootLines(prev => [...prev, line]);
        }, index * 800 + 500);
      });

      setTimeout(() => setInternalStep('ANALYSIS'), 4500);
    }
  }, [internalStep]);

  // 2. ANALYSIS SEQUENCE
  useEffect(() => {
    if (internalStep === 'ANALYSIS') {
      const interval = setInterval(() => {
        setAnalysisProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setInternalStep('VALUE_HUNT'), 1500);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [internalStep]);

  // 3. BETTING SEQUENCE
  useEffect(() => {
    if (internalStep === 'VALUE_HUNT') {
      // Short pause to read value cards then auto bet
      setTimeout(() => setInternalStep('BETTING'), 5000);
    }
  }, [internalStep]);

  useEffect(() => {
    if (internalStep === 'BETTING') {
      const betsToPlace = [
        { name: 'Under 2.5 Gols', odd: 1.95, amount: 75 },
        { name: 'Under 9.5 Escanteios', odd: 1.90, amount: 75 },
        { name: 'Under 4.5 Cartões', odd: 1.75, amount: 50 }
      ];

      betsToPlace.forEach((bet, i) => {
        setTimeout(() => {
          setAiBalance(prev => prev - bet.amount);
          setActiveBets(prev => [...prev, { ...bet, status: 'PENDING' }]);
        }, (i + 1) * 1500);
      });

      setTimeout(() => setInternalStep('LIVE_GAME'), 6000);
    }
  }, [internalStep]);

  // 4. LIVE GAME SEQUENCE
  useEffect(() => {
    if (internalStep === 'LIVE_GAME') {
      const events = [
        { time: 1000, msg: '⚽ APITO INICIAL!', type: 'INFO' },
        { time: 3000, msg: '🤖 IA: Jogo começou truncado.', type: 'AI' },
        { time: 9000, msg: '🚩 1º escanteio - Flamengo (1 de 10)', type: 'INFO' },
        { time: 15000, msg: '🤖 IA: Ritmo lento. Under 2.5 firme.', type: 'AI' },
        { time: 25000, msg: '🌧️ Chuva aumenta! Campo pesado.', type: 'INFO' },
        { time: 35000, msg: '🟨 1º cartão amarelo - Gerson', type: 'INFO' },
        { time: 45000, msg: '⏱️ FIM 1º TEMPO (0-0)', type: 'INFO' },
        { time: 55000, msg: '🤖 IA: Intervalo. Apostas seguras.', type: 'AI' },
        { time: 65000, msg: '🚩 4º escanteio - Palmeiras', type: 'INFO' },
        { time: 72000, msg: '⚽ GOL DO PALMEIRAS (Endrick)!', type: 'GOAL' },
        { time: 80000, msg: '🤖 IA: 72min, 1 gol. Under 2.5 ok.', type: 'AI' },
        { time: 88000, msg: '🚩 7º escanteio - ÚLTIMO!', type: 'INFO' },
        { time: 92000, msg: '🏁 APITO FINAL! 0x1', type: 'END' }
      ];

      let startTime = Date.now();
      const triggeredIndices = new Set<number>(); // Track triggered events to avoid duplication
      
      const gameInterval = setInterval(() => {
        const elapsed = Date.now() - startTime;
        
        // Progress Time
        const totalDuration = 18000; // 18s simulation
        const progress = elapsed / totalDuration;
        setGameTime(Math.min(Math.round(progress * 94), 94));

        // Trigger Events
        events.forEach((ev, index) => {
          // Check if time is reached AND not yet triggered
          if (elapsed >= ev.time && !triggeredIndices.has(index)) {
            triggeredIndices.add(index);
            setGameEvents(prev => [{ id: Date.now(), ...ev }, ...prev]);
            if (ev.type === 'GOAL') setGameScore({ home: 0, away: 1 });
          }
        });

        if (elapsed > 19000) {
          clearInterval(gameInterval);
          setInternalStep('VICTORY');
        }
      }, 100);

      return () => clearInterval(gameInterval);
    }
  }, [internalStep]);

  // 5. VICTORY SEQUENCE
  useEffect(() => {
    if (internalStep === 'VICTORY') {
      // Calculations
      // Bet 1: 75 * 1.95 = 146.25 (Profit 71.25)
      // Bet 2: 75 * 1.90 = 142.50 (Profit 67.50)
      // Bet 3: 50 * 1.75 = 87.50 (Profit 37.50)
      // Total Return: 376.25
      // Remaining Balance: 50.00
      // Final: 426.25
      
      const targetBalance = 426.25;
      const startBalance = 50.00;
      
      let current = startBalance;
      const interval = setInterval(() => {
        current += 5;
        if (current >= targetBalance) {
          current = targetBalance;
          clearInterval(interval);
        }
        setAiBalance(current);
      }, 30);
    }
  }, [internalStep]);

  // --- RENDERERS ---

  if (internalStep === 'BOOT') {
    return (
      <div className="min-h-screen bg-black text-cyan-400 font-mono p-8 flex flex-col justify-center">
        <div className="mx-auto max-w-lg w-full">
          <div className="mb-8 flex justify-center">
            <BrainCircuit className="w-24 h-24 text-cyan-500 animate-pulse" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-6 text-center">SISTEMA OLHEIRO FC</h1>
          <div className="border border-cyan-900 bg-cyan-950/20 p-6 rounded-lg min-h-[200px]">
            {bootLines.map((line, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -10 }} 
                animate={{ opacity: 1, x: 0 }}
                className="mb-2 flex items-center"
              >
                <span>{line}</span>
                <motion.span 
                  initial={{ scale: 0 }} 
                  animate={{ scale: 1 }} 
                  transition={{ delay: 0.5 }}
                  className="ml-2 text-green-500 font-bold"
                >
                  ✓
                </motion.span>
              </motion.div>
            ))}
            <div className="animate-pulse">_</div>
          </div>
        </div>
      </div>
    );
  }

  if (internalStep === 'ANALYSIS') {
    return (
      <div className="min-h-screen bg-slate-900 text-white p-6 font-mono">
        <div className="max-w-md mx-auto">
          {/* Sofascore Badge */}
          <div className="flex justify-center mb-8">
            <div className="bg-gradient-to-r from-blue-900 to-blue-800 px-6 py-2 rounded-full border border-blue-500/50 flex items-center gap-2 shadow-[0_0_20px_rgba(59,130,246,0.3)]">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
              <span className="font-bold text-blue-200">CONECTADO AO SOFASCORE API</span>
            </div>
          </div>

          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Activity className="text-cyan-400" />
            ANALISANDO DADOS...
          </h2>

          <div className="w-full bg-slate-800 h-4 rounded-full overflow-hidden mb-8 border border-slate-700">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-600"
              style={{ width: `${analysisProgress}%` }}
            ></div>
          </div>

          <div className="space-y-4">
            <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="bg-slate-800 p-4 rounded border-l-4 border-cyan-500">
              <h3 className="text-gray-400 text-xs uppercase mb-1">Histórico de Confrontos</h3>
              <p className="font-bold text-lg">Média de 2.1 gols/jogo</p>
              <p className="text-green-400 text-sm">✓ Tendência de Under</p>
            </motion.div>
            
            <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.6 }} className="bg-slate-800 p-4 rounded border-l-4 border-yellow-500">
              <h3 className="text-gray-400 text-xs uppercase mb-1">Condições</h3>
              <p className="font-bold text-lg">🌧️ Chuva Leve no Maracanã</p>
              <p className="text-yellow-400 text-sm">⚠ Jogo truncado previsto</p>
            </motion.div>

            <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1.0 }} className="bg-slate-800 p-4 rounded border-l-4 border-purple-500">
              <h3 className="text-gray-400 text-xs uppercase mb-1">Arbitragem</h3>
              <p className="font-bold text-lg">Rodrigo D'Alonso</p>
              <p className="text-purple-400 text-sm">⚠ Rigoroso (Muitas faltas, poucos cartões diretos)</p>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  if (internalStep === 'VALUE_HUNT') {
    return (
      <div className="min-h-screen bg-slate-900 text-white p-6">
        <div className="max-w-md mx-auto">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-center mb-8"
          >
            <div className="inline-block p-4 rounded-full bg-green-500/10 border border-green-500 mb-4">
              <CheckCircle className="w-12 h-12 text-green-500" />
            </div>
            <h1 className="text-2xl font-bold text-white">3 OPORTUNIDADES ENCONTRADAS!</h1>
            <p className="text-gray-400 text-sm mt-2">A IA rejeitou o mercado de Gols e encontrou valor real nestas opções:</p>
          </motion.div>

          <div className="space-y-4">
             {/* Value Bet Cards */}
             {[
               { title: "Under 2.5 Gols", odd: 1.95, prob: "58%" },
               { title: "Under 9.5 Escanteios", odd: 1.90, prob: "61%" },
               { title: "Under 4.5 Cartões", odd: 1.75, prob: "54%" }
             ].map((bet, i) => (
               <motion.div 
                key={i}
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: i * 0.3 }}
                className="bg-gradient-to-r from-indigo-900 to-slate-800 border border-cyan-500/30 p-4 rounded-xl relative overflow-hidden"
               >
                 <div className="absolute top-0 right-0 bg-green-500 text-black text-xs font-bold px-2 py-1 rounded-bl">
                   VALUE BET
                 </div>
                 <h3 className="text-xl font-black text-yellow-400 mb-1">{bet.title}</h3>
                 <div className="flex justify-between text-sm">
                   <span className="text-gray-300">Odd: <span className="text-white font-bold">{bet.odd}</span></span>
                   <span className="text-cyan-400 font-bold">Prob. IA: {bet.prob}</span>
                 </div>
               </motion.div>
             ))}
          </div>
        </div>
      </div>
    );
  }

  if (internalStep === 'BETTING') {
    return (
      <div className="min-h-screen bg-slate-900 text-white p-6 flex flex-col items-center pt-20">
        <div className="w-full max-w-md">
           <div className="text-center mb-8">
             <BrainCircuit className="w-16 h-16 text-cyan-400 mx-auto mb-4 animate-pulse" />
             <h2 className="text-2xl font-bold">EXECUTANDO APOSTAS...</h2>
           </div>

           <div className="bg-slate-800 rounded-xl p-6 border border-slate-700 mb-8">
             <p className="text-gray-400 text-sm mb-1 uppercase tracking-wider">Saldo da IA</p>
             <p className="text-4xl font-mono font-bold text-cyan-400">R$ {aiBalance.toFixed(2)}</p>
           </div>

           <div className="space-y-3">
             <AnimatePresence>
               {activeBets.map((bet, i) => (
                 <motion.div 
                   key={i}
                   initial={{ height: 0, opacity: 0 }}
                   animate={{ height: 'auto', opacity: 1 }}
                   className="bg-cyan-900/20 border-l-4 border-cyan-500 p-4 rounded overflow-hidden"
                 >
                   <div className="flex justify-between items-center">
                     <span className="font-bold text-white">{bet.name}</span>
                     <span className="text-xs bg-yellow-500/20 text-yellow-500 px-2 py-1 rounded">AGUARDANDO</span>
                   </div>
                   <div className="text-sm text-gray-400 mt-1">
                     R$ {bet.amount.toFixed(2)} @ {bet.odd}
                   </div>
                 </motion.div>
               ))}
             </AnimatePresence>
           </div>
        </div>
      </div>
    );
  }

  if (internalStep === 'LIVE_GAME') {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col font-sans text-white">
        {/* Header */}
        <div className="bg-slate-800 p-4 shadow-lg border-b border-slate-700 z-10">
          <div className="flex justify-between items-center mb-2">
            <span className="flex items-center gap-2 text-xs font-bold text-red-500 animate-pulse">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div> AO VIVO
            </span>
            <span className="font-mono font-bold text-cyan-400">SALDO IA: R$ {aiBalance.toFixed(2)}</span>
          </div>
          <div className="flex justify-between items-center bg-slate-900 p-3 rounded-lg border border-slate-700">
             <span className="font-black text-xl">FLA</span>
             <div className="flex flex-col items-center">
               <span className="text-2xl font-bold text-yellow-400">{gameScore.home} - {gameScore.away}</span>
               <span className="text-xs text-gray-500 font-mono">{gameTime < 10 ? `0${gameTime}` : gameTime}:00</span>
             </div>
             <span className="font-black text-xl">PAL</span>
          </div>
        </div>

        {/* Bets Status */}
        <div className="bg-slate-800/50 p-2 border-b border-slate-700 flex gap-2 overflow-x-auto no-scrollbar">
           {activeBets.map((bet, i) => (
             <div key={i} className="flex-shrink-0 bg-slate-700 px-3 py-1 rounded text-xs flex items-center gap-1 border border-slate-600">
               <div className="w-1.5 h-1.5 bg-yellow-500 rounded-full animate-pulse"></div>
               {bet.name}
             </div>
           ))}
        </div>

        {/* Feed */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          <AnimatePresence>
            {gameEvents.map((ev) => (
              <motion.div 
                key={ev.id}
                layout
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-3 rounded-lg border text-sm ${
                  ev.type === 'AI' ? 'bg-indigo-900/40 border-indigo-500/50 text-cyan-200' :
                  ev.type === 'GOAL' ? 'bg-green-900/40 border-green-500 text-white font-bold' :
                  'bg-slate-800 border-slate-700 text-gray-300'
                }`}
              >
                <div className="flex gap-2">
                  <span className="text-xs font-mono opacity-50">{Math.floor((ev.id % 100000)/1000)}'</span>
                  <span>{ev.msg}</span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          <div className="h-4"></div>
        </div>
      </div>
    );
  }

  if (internalStep === 'VICTORY') {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 text-white relative overflow-hidden">
        {/* Confetti (Simple CSS representation) */}
        {Array.from({ length: 50 }).map((_, i) => (
          <div 
            key={i} 
            className="absolute text-xl animate-[fall_3s_infinite_linear]"
            style={{ 
              left: `${Math.random() * 100}%`, 
              top: `-${Math.random() * 20}%`,
              animationDelay: `${Math.random() * 2}s`
            }}
          >
            {['💰', '💎', '⭐', '🏆'][Math.floor(Math.random() * 4)]}
          </div>
        ))}

        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }} 
          animate={{ scale: 1, opacity: 1 }}
          className="z-10 text-center w-full max-w-md"
        >
          <Trophy className="w-32 h-32 text-yellow-400 mx-auto mb-6 drop-shadow-[0_0_30px_rgba(255,215,0,0.6)] animate-bounce" />
          
          <h1 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-2">
            100% DE ACERTO!
          </h1>
          <p className="text-gray-300 mb-8 font-medium">Todas as apostas da IA foram vencedoras.</p>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 border border-yellow-500/50 p-6 rounded-2xl shadow-2xl mb-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-yellow-500/5"></div>
            <p className="text-gray-400 text-sm uppercase tracking-widest font-bold mb-2">Saldo Final da IA</p>
            <p className="text-5xl font-black text-green-400 font-mono tracking-tighter drop-shadow-lg">
              R$ {aiBalance.toFixed(2)}
            </p>
          </div>

          <div className="space-y-3 mb-8 text-left">
            <div className="flex items-center justify-between p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
              <span className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-green-500"/> Under 2.5 Gols</span>
              <span className="font-bold text-green-400">+ R$ 146,25</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
              <span className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-green-500"/> Under 9.5 Escanteios</span>
              <span className="font-bold text-green-400">+ R$ 142,50</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-900/20 border border-green-500/30 rounded-lg">
              <span className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-green-500"/> Under 4.5 Cartões</span>
              <span className="font-bold text-green-400">+ R$ 87,50</span>
            </div>
          </div>

          <button 
            onClick={onComplete}
            className="w-full bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-400 hover:to-orange-500 text-black font-black py-4 px-6 rounded-xl shadow-[0_0_30px_rgba(255,193,7,0.4)] transition-all transform active:scale-95 text-lg uppercase flex items-center justify-center gap-2"
          >
            <Zap className="w-6 h-6" />
            Quero ter acesso a essa IA
          </button>
        </motion.div>
      </div>
    );
  }

  return null;
};

export default AiSimulationSequence;