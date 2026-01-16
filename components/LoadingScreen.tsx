import React, { useEffect, useState } from 'react';
import { Activity, ShieldCheck, Database, Lock } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Conectando aos servidores...");

  useEffect(() => {
    const totalDuration = 2500; // 2.5 seconds total
    const intervalTime = 50;
    const steps = totalDuration / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);

      if (newProgress > 20 && newProgress < 50) setStatusText("Analisando padrões de resposta...");
      if (newProgress >= 50 && newProgress < 80) setStatusText("Calculando perfil de risco...");
      if (newProgress >= 80) setStatusText("Gerando oferta personalizada...");

      if (currentStep >= steps) {
        clearInterval(timer);
        setTimeout(onComplete, 300);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-8 max-w-md mx-auto">
      <div className="relative mb-12">
        {/* Animated Rings */}
        <div className="absolute inset-0 border-4 border-slate-700 rounded-full w-32 h-32 blur-sm"></div>
        <div className="w-32 h-32 rounded-full border-4 border-t-primary border-r-primary border-b-transparent border-l-transparent animate-spin flex items-center justify-center shadow-[0_0_30px_rgba(255,87,34,0.3)]">
          <Activity className="w-10 h-10 text-primary animate-pulse" />
        </div>
      </div>

      <h2 className="text-xl font-bold mb-2 text-center animate-pulse">
        {statusText}
      </h2>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden mb-8 border border-slate-700">
        <div 
          className="h-full bg-gradient-to-r from-orange-600 to-primary transition-all duration-100 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Security Badges */}
      <div className="grid grid-cols-3 gap-4 w-full">
        <div className="flex flex-col items-center gap-2 text-slate-500">
          <ShieldCheck className="w-6 h-6 text-green-500" />
          <span className="text-[10px]">Verificado</span>
        </div>
        <div className="flex flex-col items-center gap-2 text-slate-500">
          <Database className="w-6 h-6 text-blue-500" />
          <span className="text-[10px]">Criptografado</span>
        </div>
        <div className="flex flex-col items-center gap-2 text-slate-500">
          <Lock className="w-6 h-6 text-yellow-500" />
          <span className="text-[10px]">Privado</span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;