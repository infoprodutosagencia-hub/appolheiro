import React from 'react';
import { CheckCircle, AlertTriangle, Wallet } from 'lucide-react';
import { motion } from 'framer-motion';

interface OfferScreenProps {
  onAccept: () => void;
}

const OfferScreen: React.FC<OfferScreenProps> = ({ onAccept }) => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-white max-w-md mx-auto p-6 overflow-y-auto">
      
      {/* Success Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center text-center gap-3 mt-4 mb-6"
      >
        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center border border-green-500/30">
          <CheckCircle className="w-8 h-8 text-green-500" />
        </div>
        <h1 className="text-xl font-bold text-green-500 tracking-wide uppercase">
          Perfil Analisado com Sucesso!
        </h1>
      </motion.div>

      {/* Analysis Result Text */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-surface rounded-xl p-5 border border-slate-700 shadow-sm mb-6"
      >
        <p className="text-gray-300 leading-relaxed mb-4">
          Detectamos que você tem <strong className="text-white">bom conhecimento técnico</strong>, mas o fator emocional pode estar a te impedir de lucrar consistentemente.
        </p>
        <p className="text-gray-300 leading-relaxed">
          Queremos provar um ponto. Vamos libertar uma <strong className="text-primary">BANCA DE TESTE</strong> exclusiva para você.
        </p>
      </motion.div>

      {/* The Wallet Card */}
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.6, type: "spring" }}
        className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-600 shadow-2xl mb-8 overflow-hidden group"
      >
        {/* Decorator */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-bl-full -mr-4 -mt-4"></div>
        
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Conta Demo</span>
          <Wallet className="w-5 h-5 text-primary" />
        </div>
        
        <div className="flex flex-col items-center py-4">
          <span className="text-sm text-gray-400 mb-1">Saldo Liberado</span>
          <span className="text-4xl font-black text-green-400 tracking-tight drop-shadow-md">
            R$ 250,00
          </span>
        </div>

        <div className="mt-2 flex items-center justify-center gap-2 bg-slate-900/50 py-2 rounded-lg border border-slate-700/50">
          <AlertTriangle className="w-3 h-3 text-yellow-500" />
          <span className="text-[10px] text-gray-400 uppercase font-semibold">Simulação Sem Risco</span>
        </div>
      </motion.div>

      {/* Call to Action */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-auto mb-6"
      >
        <p className="text-center text-sm text-gray-300 mb-4 font-medium">
          Você aceita o desafio de tentar multiplicar esse valor nos jogos de hoje?
        </p>

        <button 
          onClick={onAccept}
          className="w-full bg-green-600 hover:bg-green-500 text-white font-bold text-lg py-4 px-6 rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.4)] transition-all transform active:scale-95 mb-4 border-b-4 border-green-800 uppercase"
        >
          Sim, Aceito o Desafio! ⚽
        </button>

        <button 
          className="w-full text-slate-500 text-sm font-medium hover:text-slate-400 transition-colors py-2"
        >
          Não, prefiro continuar perdendo
        </button>
      </motion.div>

    </div>
  );
};

export default OfferScreen;