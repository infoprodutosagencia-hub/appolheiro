import React from 'react';
import { ArrowRight, Trophy } from 'lucide-react';
import { IMAGES } from '../constants';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col h-full min-h-screen bg-slate-900 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={IMAGES.STADIUM_HERO} 
          alt="Stadium" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent" />
      </div>

      <div className="relative z-10 flex flex-col items-center justify-between h-full p-6 pt-12 pb-8 max-w-md mx-auto w-full">
        {/* Header */}
        <div className="flex flex-col items-center gap-2 animate-fade-in-down">
          <div className="bg-primary/20 p-3 rounded-full border border-primary/30">
            <Trophy className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl font-black tracking-wider text-white uppercase italic">
            OLHEIRO <span className="text-primary">FC</span>
          </h1>
        </div>

        {/* Main Content */}
        <div className="flex flex-col gap-6 text-center mt-auto mb-10">
          <h2 className="text-3xl font-bold leading-tight text-white drop-shadow-lg">
            Você realmente entende de futebol ou conta apenas com a <span className="text-primary">sorte</span>?
          </h2>
          <p className="text-lg text-gray-300 leading-relaxed">
            Descubra se o seu perfil é de um apostador <span className="text-white font-semibold">profissional</span> ou <span className="text-white font-semibold">amador</span>.
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={onStart}
          className="w-full bg-primary hover:bg-orange-600 text-white font-bold text-lg py-4 px-6 rounded-xl shadow-[0_0_20px_rgba(255,87,34,0.4)] transition-all transform active:scale-95 flex items-center justify-center gap-3 animate-pulse-fast"
        >
          <span>INICIAR ANÁLISE DE PERFIL</span>
          <ArrowRight className="w-6 h-6" />
        </button>
        
        <p className="text-xs text-gray-500 mt-4">
          Análise baseada em inteligência artificial.
        </p>
      </div>
    </div>
  );
};

export default WelcomeScreen;