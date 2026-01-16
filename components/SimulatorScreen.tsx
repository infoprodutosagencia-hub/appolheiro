import React, { useState } from 'react';
import { GAMES_DATA } from '../constants';
import { Game, Market, MarketOption, SelectedBet } from '../types';
import { ChevronLeft, Calendar, MapPin, Tv, Ticket, Plus, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- PROPS INTERFACE ---
interface SimulatorScreenProps {
  onPlaceBet: (game: Game, slip: SelectedBet[], amount: number) => void;
}

// --- SUB-COMPONENTS ---

// 1. HEADER (Fixed)
const Header = ({ balance }: { balance: number }) => (
  <div className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center bg-gradient-to-r from-slate-900 to-slate-800 border-b border-primary/30 p-4 shadow-lg">
    <div className="flex items-center gap-2">
      <h1 className="text-lg font-black italic tracking-wide text-white">
        OLHEIRO <span className="text-primary">FC</span>
      </h1>
    </div>
    <div className="flex items-center gap-2 bg-gradient-to-br from-yellow-100 to-yellow-300 text-green-800 px-3 py-1.5 rounded-lg border-2 border-primary shadow-sm">
      <span className="text-lg">💰</span>
      <span className="font-mono font-bold text-lg tracking-tight">R$ {balance.toFixed(2)}</span>
    </div>
  </div>
);

// 2. WELCOME BANNER
const WelcomeBanner = () => (
  <div className="bg-white rounded-2xl p-6 border-2 border-dashed border-yellow-400 mb-8 mt-2 shadow-lg relative overflow-hidden">
    <div className="absolute top-0 right-0 p-4 opacity-10">
      <Ticket className="w-24 h-24 text-black" />
    </div>
    <div className="relative z-10 flex flex-col items-center text-center">
      <span className="text-5xl mb-4 animate-bounce">🎉</span>
      <h2 className="text-2xl font-bold text-primary mb-2">BEM-VINDO AO SIMULADOR!</h2>
      <p className="text-gray-700 leading-relaxed text-sm mb-4">
        Você recebeu <strong className="text-yellow-600 bg-yellow-100 px-1 rounded">R$ 250,00</strong> de banca virtual para testar suas habilidades.
      </p>
      <p className="text-xs text-gray-400 italic">
        (Sem risco real - é apenas uma simulação)
      </p>
    </div>
  </div>
);

// 3. GAME CARD (Lobby)
const GameCard: React.FC<{ game: Game; onSelect: (g: Game) => void }> = ({ game, onSelect }) => {
  const getFormColor = (result: string) => {
    if (result === 'V') return 'bg-green-500';
    if (result === 'E') return 'bg-yellow-400';
    return 'bg-red-500';
  };

  return (
    <motion.div 
      whileHover={{ y: -4 }}
      onClick={() => onSelect(game)}
      className="bg-white rounded-xl overflow-hidden border-2 border-yellow-400 mb-6 shadow-md cursor-pointer hover:border-primary transition-colors"
    >
      {/* League Header */}
      <div className="bg-gradient-to-r from-yellow-400 to-yellow-500 p-2 px-4 flex items-center justify-between">
        <span className="text-xs font-bold text-black uppercase tracking-wider">{game.league}</span>
        <span className="text-[10px] font-bold text-yellow-900 bg-yellow-300 px-1.5 py-0.5 rounded">AO VIVO EM BREVE</span>
      </div>

      {/* Matchup */}
      <div className="p-5 flex flex-col items-center">
        <div className="flex items-center justify-between w-full mb-6">
          <div className="flex-1 text-center">
            <h3 className="text-lg font-black text-gray-800 leading-tight">{game.homeTeam}</h3>
          </div>
          <div className="mx-4 text-2xl">🆚</div>
          <div className="flex-1 text-center">
            <h3 className="text-lg font-black text-gray-800 leading-tight">{game.awayTeam}</h3>
          </div>
        </div>

        {/* 1x2 Display */}
        <div className="flex justify-center gap-6 mb-6 w-full px-2">
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold text-yellow-600">{game.odds1x2.home.toFixed(2)}</span>
            <span className="text-[10px] text-gray-400 italic">Casa</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold text-yellow-600">{game.odds1x2.draw.toFixed(2)}</span>
            <span className="text-[10px] text-gray-400 italic">Empate</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xl font-bold text-yellow-600">{game.odds1x2.away.toFixed(2)}</span>
            <span className="text-[10px] text-gray-400 italic">Fora</span>
          </div>
        </div>

        {/* Metadata */}
        <div className="flex flex-col gap-2 w-full text-xs text-gray-500 border-t border-gray-100 pt-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-primary" />
              {game.time}
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-primary" />
              {game.stadium}
            </div>
          </div>
          
          <div className="flex justify-between items-center mt-1">
            <div className="flex gap-0.5">
              <span className="mr-1 font-bold text-gray-700">FORMA:</span>
              {game.formHome.map((r, i) => (
                <div key={i} className={`w-4 h-4 rounded text-[8px] flex items-center justify-center text-white font-bold ${getFormColor(r)}`}>{r}</div>
              ))}
            </div>
             <div className="flex gap-0.5">
              {game.formAway.map((r, i) => (
                <div key={i} className={`w-4 h-4 rounded text-[8px] flex items-center justify-center text-white font-bold ${getFormColor(r)}`}>{r}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Button */}
        <button className="w-full mt-4 bg-gradient-to-r from-primary to-orange-600 text-white font-bold py-3 rounded-lg shadow-lg hover:shadow-orange-500/30 transition-all active:scale-[0.98]">
          📊 VER TODOS OS MERCADOS
        </button>
      </div>
    </motion.div>
  );
};

// 4. BET MODAL (ACCUMULATOR STYLE)
interface BetModalProps {
  isOpen: boolean;
  onClose: () => void;
  slip: SelectedBet[];
  gameTitle: string;
  balance: number;
  onConfirm: (amount: number) => void;
  onRemoveItem: (index: number) => void;
}

const BetModal = ({ isOpen, onClose, slip, gameTitle, balance, onConfirm, onRemoveItem }: BetModalProps) => {
  const [amount, setAmount] = useState<string>('');
  
  if (!isOpen) return null;

  const totalOdd = slip.reduce((acc, curr) => acc * curr.odd, 1);
  const numAmount = parseFloat(amount) || 0;
  const potentialReturn = numAmount * totalOdd;
  const profit = potentialReturn - numAmount;
  const isInvalid = numAmount > balance;

  const handleQuickBet = (val: number | 'ALL') => {
    if (val === 'ALL') setAmount(balance.toString());
    else setAmount(val.toString());
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <motion.div 
        initial={{ y: 50, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        className="bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="bg-gray-100 p-4 border-b flex items-center justify-center relative flex-shrink-0">
          <h3 className="font-bold text-lg flex items-center gap-2">
            🎫 BILHETE DE APOSTA
          </h3>
          <button onClick={onClose} className="absolute right-4 text-gray-400 hover:text-gray-600">✕</button>
        </div>

        <div className="p-6 overflow-y-auto">
          {/* Game Info */}
          <div className="text-center mb-6">
            <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">{gameTitle}</p>
            
            {/* Selections List */}
            <div className="flex flex-col gap-2">
              {slip.map((bet, index) => (
                <div key={`${bet.marketId}-${bet.selectionId}`} className="flex justify-between items-center bg-slate-50 p-3 rounded-lg border border-slate-200">
                  <div className="text-left">
                     <p className="text-xs font-bold text-gray-500 uppercase">{bet.marketName}</p>
                     <p className="text-sm font-black text-gray-800">{bet.selectionLabel}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-primary">@{bet.odd.toFixed(2)}</span>
                    <button 
                      onClick={() => onRemoveItem(index)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total Odd Badge */}
            <div className="mt-4 flex justify-between items-center bg-yellow-50 px-4 py-2 rounded-lg border border-yellow-200">
               <span className="text-sm font-bold text-yellow-900">ODD TOTAL</span>
               <span className="text-2xl font-black text-primary">{totalOdd.toFixed(2)}</span>
            </div>
          </div>

          <div className="border-t border-dashed border-gray-300 my-4"></div>

          {/* Input */}
          <div className="mb-4">
            <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Valor da Aposta (R$)</label>
            <input 
              type="number" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full text-center text-3xl font-mono font-bold py-3 border-2 border-yellow-400 rounded-lg focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all text-gray-800 placeholder-gray-300"
            />
             {isInvalid && <p className="text-red-500 text-xs mt-1 font-bold text-center">Saldo insuficiente!</p>}
          </div>

          {/* Quick Buttons */}
          <div className="flex gap-2 justify-between mb-6">
            {[25, 50, 100].map(val => (
              <button 
                key={val}
                onClick={() => handleQuickBet(val)}
                className="flex-1 py-2 border border-gray-300 rounded hover:border-primary hover:bg-orange-50 text-sm font-medium text-gray-600 transition-colors"
              >
                R$ {val}
              </button>
            ))}
            <button 
              onClick={() => handleQuickBet('ALL')}
              className="flex-1 py-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-black font-bold text-sm rounded hover:shadow-md transition-all"
            >
              TUDO
            </button>
          </div>

          {/* Return Info */}
          <div className="bg-slate-50 rounded-lg p-4 border border-slate-100 mb-6">
             <div className="flex justify-between text-sm text-gray-500 mb-1">
               <span>Retorno Total:</span>
               <span className="font-bold text-gray-800">R$ {potentialReturn.toFixed(2)}</span>
             </div>
             <div className="flex justify-between text-sm text-green-600">
               <span>Lucro Líquido:</span>
               <span className="font-bold">+ R$ {profit.toFixed(2)}</span>
             </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button 
              onClick={onClose}
              className="flex-1 py-3 bg-gray-200 text-gray-600 font-bold rounded-lg hover:bg-gray-300 transition-colors"
            >
              FECHAR
            </button>
            <button 
              disabled={numAmount <= 0 || isInvalid}
              onClick={() => onConfirm(numAmount)}
              className="flex-[2] py-3 bg-gradient-to-r from-primary to-orange-600 text-white font-bold rounded-lg shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              CONFIRMAR APOSTA
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};


// --- MAIN SIMULATOR COMPONENT ---

const SimulatorScreen: React.FC<SimulatorScreenProps> = ({ onPlaceBet }) => {
  const [view, setView] = useState<'LOBBY' | 'GAME_DETAILS'>('LOBBY');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('POPULARES');
  const [balance, setBalance] = useState(250.00);
  
  // New State for Accumulator
  const [slip, setSlip] = useState<SelectedBet[]>([]);
  const [betModalOpen, setBetModalOpen] = useState(false);

  const handleGameSelect = (game: Game) => {
    setSelectedGame(game);
    setView('GAME_DETAILS');
    window.scrollTo(0, 0);
  };

  const handleGoBack = () => {
    if (slip.length > 0) {
      if (window.confirm("Sair agora limpará seu bilhete de aposta atual. Deseja continuar?")) {
        setSlip([]);
        setView('LOBBY');
        setSelectedGame(null);
      }
    } else {
      setView('LOBBY');
      setSelectedGame(null);
    }
  };

  const toggleSelection = (market: Market, option: MarketOption) => {
    setSlip(prevSlip => {
      const existingInMarketIndex = prevSlip.findIndex(bet => bet.marketId === market.id);
      
      // If already has selection in this market
      if (existingInMarketIndex >= 0) {
        const existingBet = prevSlip[existingInMarketIndex];
        
        // If clicking exact same option -> remove it (deselect)
        if (existingBet.selectionId === option.id) {
          return prevSlip.filter((_, i) => i !== existingInMarketIndex);
        }
        
        // If clicking different option in same market -> replace it
        const newSlip = [...prevSlip];
        newSlip[existingInMarketIndex] = {
          marketId: market.id,
          marketName: market.name,
          selectionId: option.id,
          selectionLabel: option.label,
          odd: option.odd
        };
        return newSlip;
      }

      // If no selection in this market -> add new
      return [...prevSlip, {
        marketId: market.id,
        marketName: market.name,
        selectionId: option.id,
        selectionLabel: option.label,
        odd: option.odd
      }];
    });
  };

  const isSelected = (marketId: string, optionId: string) => {
    return slip.some(bet => bet.marketId === marketId && bet.selectionId === optionId);
  };

  const handleRemoveItem = (index: number) => {
    setSlip(prev => prev.filter((_, i) => i !== index));
    if (slip.length <= 1) setBetModalOpen(false); // Close if removing last item
  };

  const handleConfirmBet = (amount: number) => {
    setBalance(prev => prev - amount);
    setBetModalOpen(false);
    // Trigger callback to App
    if (selectedGame) {
      onPlaceBet(selectedGame, slip, amount);
    }
  };

  const totalSlipOdd = slip.reduce((acc, curr) => acc * curr.odd, 1);

  return (
    <div className="min-h-screen bg-slate-100 pb-24 font-sans text-gray-900">
      <Header balance={balance} />

      {/* Main Content Container */}
      <div className="pt-24 px-4 max-w-md mx-auto">
        
        {view === 'LOBBY' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <WelcomeBanner />
            
            <div className="mb-6">
              <h3 className="font-black text-xl text-gray-800 mb-1">📅 JOGOS DISPONÍVEIS</h3>
              <p className="text-gray-500 text-sm">Escolha o jogo e prove que você entende de apostas:</p>
            </div>

            {GAMES_DATA.map((game) => (
              <GameCard key={game.id} game={game} onSelect={handleGameSelect} />
            ))}
          </motion.div>
        )}

        {view === 'GAME_DETAILS' && selectedGame && (
           <motion.div initial={{ x: 20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
             {/* Navigation */}
             <button 
               onClick={handleGoBack}
               className="flex items-center text-sm font-bold text-gray-500 hover:text-primary mb-4"
             >
               <ChevronLeft className="w-4 h-4 mr-1" />
               VOLTAR PARA JOGOS
             </button>

             {/* Game Header Info */}
             <div className="bg-white rounded-lg p-4 border-b-4 border-yellow-400 shadow-sm mb-4">
               <div className="flex justify-between items-center mb-2">
                 <span className="text-[10px] font-bold text-gray-400 uppercase">{selectedGame.league}</span>
                 <div className="flex items-center gap-1 text-[10px] font-bold text-red-600 animate-pulse">
                   <div className="w-1.5 h-1.5 rounded-full bg-red-600"></div>
                   AO VIVO
                 </div>
               </div>
               <div className="flex justify-between items-center text-xl font-black text-gray-800 mb-2">
                 <span>{selectedGame.homeTeam}</span>
                 <span className="text-sm font-medium text-gray-400 px-2">vs</span>
                 <span>{selectedGame.awayTeam}</span>
               </div>
               <div className="flex items-center gap-4 text-xs text-gray-500">
                 <span className="flex items-center gap-1"><Calendar className="w-3 h-3"/> {selectedGame.time}</span>
                 <span className="flex items-center gap-1"><Tv className="w-3 h-3"/> Premiere</span>
               </div>
             </div>

             {/* Tabs */}
             <div className="flex overflow-x-auto no-scrollbar gap-1 mb-4 pb-2">
                {['POPULARES', 'GOLS', 'ESCANTEIOS', 'CARTOES', 'CHUTES'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`whitespace-nowrap px-4 py-2 rounded-t-lg text-sm font-bold border-t-2 border-x-2 transition-all ${
                      activeCategory === cat 
                      ? 'bg-gradient-to-b from-yellow-300 to-yellow-400 border-yellow-500 text-black shadow-sm' 
                      : 'bg-white border-transparent text-gray-500 hover:text-gray-800'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
             </div>

             {/* Markets */}
             <div className="space-y-4">
               {selectedGame.markets
                 .filter(m => m.category === activeCategory)
                 .map((market) => (
                 <div key={market.id} className="bg-white border-2 border-gray-200 rounded-lg p-4 shadow-sm">
                   <h4 className="font-bold text-gray-800 mb-3 pb-2 border-b border-yellow-400 inline-block pr-8">
                     {market.name}
                   </h4>
                   
                   <div className="flex flex-wrap gap-2">
                     {market.options.map((option, idx) => {
                       const active = isSelected(market.id, option.id);
                       return (
                         <button
                           key={option.id}
                           onClick={() => toggleSelection(market, option)}
                           className={`flex-1 min-w-[45%] flex flex-col items-center justify-center p-3 rounded border transition-all active:scale-[0.98] ${
                             active 
                              ? 'bg-orange-100 border-primary shadow-inner' 
                              : 'bg-slate-50 border-slate-200 hover:bg-yellow-50 hover:border-yellow-400 hover:shadow-md'
                           }`}
                         >
                           <span className={`text-sm font-medium mb-1 ${active ? 'text-primary font-bold' : 'text-gray-600'}`}>{option.label}</span>
                           <span className={`text-lg font-bold ${active ? 'text-primary' : 'text-yellow-600'}`}>{option.odd.toFixed(2)}</span>
                         </button>
                       );
                     })}
                   </div>
                 </div>
               ))}
               
               {selectedGame.markets.filter(m => m.category === activeCategory).length === 0 && (
                 <div className="text-center py-10 text-gray-400 italic bg-white rounded-lg">
                   Nenhum mercado disponível nesta categoria no momento.
                 </div>
               )}
             </div>

           </motion.div>
        )}
      </div>

      {/* Floating Bet Slip Bar */}
      <AnimatePresence>
        {view === 'GAME_DETAILS' && slip.length > 0 && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-primary p-4 shadow-[0_-5px_20px_rgba(0,0,0,0.2)] z-40 flex items-center justify-between"
          >
             <div className="flex flex-col">
               <div className="flex items-center gap-2">
                 <span className="bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">{slip.length}</span>
                 <span className="text-sm font-bold text-gray-500 uppercase">Seleções</span>
               </div>
               <span className="text-2xl font-black text-gray-800">ODD {totalSlipOdd.toFixed(2)}</span>
             </div>
             <button 
               onClick={() => setBetModalOpen(true)}
               className="bg-primary hover:bg-orange-600 text-white font-bold py-3 px-8 rounded-lg shadow-lg flex items-center gap-2 animate-pulse-fast"
             >
               <Ticket className="w-5 h-5" />
               APOSTAR
             </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bet Modal Instance */}
      {selectedGame && (
        <BetModal 
          isOpen={betModalOpen}
          onClose={() => setBetModalOpen(false)}
          slip={slip}
          gameTitle={`${selectedGame.homeTeam} x ${selectedGame.awayTeam}`}
          balance={balance}
          onConfirm={handleConfirmBet}
          onRemoveItem={handleRemoveItem}
        />
      )}
    </div>
  );
};

export default SimulatorScreen;