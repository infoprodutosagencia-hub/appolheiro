import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  CheckCircle, 
  Lock, 
  BrainCircuit, 
  TrendingUp, 
  Zap,
  ShieldCheck,
  Star,
  ChevronRight,
  Smartphone,
  AlertTriangle,
  XCircle
} from 'lucide-react';

interface SalesSequenceProps {
  onComplete: () => void;
}

// --- HELPER COMPONENTS ---

const SlideContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div 
    initial={{ opacity: 0, x: 10 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -10 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    className="flex flex-col min-h-screen bg-white"
  >
    {children}
  </motion.div>
);

const SlideBanner = ({ src, alt }: { src: string, alt: string }) => (
  <div className="w-full h-48 bg-slate-900 shadow-lg relative overflow-hidden mb-4 rounded-b-2xl border-b-4 border-primary">
    <img 
      src={src} 
      alt={alt} 
      className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
  </div>
);

const PrimaryButton = ({ text, onClick, subtext, color = "primary" }: { text: string, onClick: () => void, subtext?: string, color?: "primary" | "green" }) => {
  const bgClass = color === "green" ? "bg-green-600 hover:bg-green-500" : "bg-primary hover:bg-orange-600";
  const shadowClass = color === "green" ? "shadow-[0_4px_14px_0_rgba(34,197,94,0.39)]" : "shadow-[0_4px_14px_0_rgba(255,87,34,0.39)]";

  return (
    <button
      onClick={onClick}
      className={`w-full ${bgClass} text-white font-black text-lg py-4 px-4 rounded-xl ${shadowClass} transition-all transform active:scale-95 flex flex-col items-center justify-center gap-0.5 mt-auto mb-6 mx-auto max-w-[90%]`}
    >
      <div className="flex items-center gap-2 uppercase tracking-wide">
        <span>{text}</span>
        <ArrowRight className="w-5 h-5" />
      </div>
      {subtext && <span className="text-[10px] font-medium opacity-90">{subtext}</span>}
    </button>
  );
};

const ProgressBar = ({ progress }: { progress: number }) => (
  <div className="fixed top-0 left-0 right-0 h-1.5 bg-slate-100 z-50">
    <motion.div 
      className="h-full bg-primary"
      initial={{ width: 0 }}
      animate={{ width: `${progress}%` }}
      transition={{ duration: 0.3 }}
    />
  </div>
);

const CountdownTimer = () => {
  const [time, setTime] = useState(271); // 04:31 em segundos

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m < 10 ? '0' + m : m}:${s < 10 ? '0' + s : s}`;
  };

  return (
    <span>{formatTime(time)}</span>
  );
};

// --- OFFER SLIDE COMPONENT ---

const OfferSlide = ({ onCtaClick }: { onCtaClick: () => void }) => {
  return (
    <SlideContainer>
       <div className="bg-slate-900 text-white p-6 pb-12 min-h-screen flex flex-col items-center text-center relative overflow-hidden">
         {/* Background Effects */}
         <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black z-0"></div>
         
         <div className="z-10 w-full max-w-md flex flex-col h-full">
            <div className="mb-4 flex justify-center">
              <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-3 rounded-2xl shadow-lg animate-bounce">
                 <ShieldCheck className="w-8 h-8 text-white" />
              </div>
            </div>

            <h1 className="text-3xl font-black mb-2 leading-tight">
              ACESSO VITALÍCIO <br/>LIBERADO!
            </h1>
            <p className="text-gray-400 text-sm mb-6 px-4">
              Você foi selecionado para o plano fundador. Sem mensalidades. Acesso único.
            </p>

            {/* Price Card */}
            <div className="bg-white text-slate-900 rounded-2xl p-6 shadow-2xl mb-6 relative overflow-hidden border-2 border-primary">
               <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-bl">OFERTA ÚNICA</div>
               
               <p className="text-gray-400 text-xs line-through font-bold mb-1">De R$ 197,00 por</p>
               <div className="flex items-center justify-center gap-1 mb-2">
                 <span className="text-lg font-bold text-slate-500 mt-2">12x de</span>
                 <span className="text-5xl font-black text-green-600 tracking-tighter">9,74</span>
               </div>
               <p className="text-slate-500 text-xs font-bold mb-4">ou R$ 97,00 à vista</p>

               <div className="bg-slate-100 rounded-lg p-3 text-left space-y-2 mb-4">
                 <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                   <CheckCircle className="w-4 h-4 text-green-500" /> App Olheiro FC Vitalício
                 </div>
                 <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                   <CheckCircle className="w-4 h-4 text-green-500" /> Bônus: R$ 200 de Banca
                 </div>
                 <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                   <CheckCircle className="w-4 h-4 text-green-500" /> Grupo VIP de Sinais
                 </div>
               </div>
            </div>

            {/* Guarantee */}
            <div className="flex items-center justify-center gap-2 mb-8 opacity-80">
               <Lock className="w-4 h-4 text-gray-400" />
               <span className="text-xs text-gray-400 font-medium">Garantia Incondicional de 7 Dias</span>
            </div>

            <button 
              onClick={onCtaClick}
              className="w-full bg-green-500 hover:bg-green-400 text-white font-black text-xl py-5 rounded-xl shadow-[0_0_30px_rgba(34,197,94,0.5)] transition-all transform active:scale-95 animate-pulse-slow mb-4 border-b-4 border-green-700 uppercase"
            >
              QUERO MEU ACESSO AGORA
            </button>
            
            <div className="mt-auto">
               <div className="flex items-center justify-center gap-2 opacity-50">
                  <Lock className="w-3 h-3 text-white" />
                  <span className="text-[10px] text-white">Pagamento 100% Seguro SSL</span>
               </div>
            </div>
         </div>
       </div>
    </SlideContainer>
  );
};

// --- MAIN COMPONENT ---

const SalesSequence: React.FC<SalesSequenceProps> = ({ onComplete }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 8;
  const contentRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to top on slide change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentSlide]);

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(prev => prev + 1);
    } else {
      onComplete(); 
    }
  };

  // --- SLIDE LOGIC ---

  const renderSlide = () => {
    switch (currentSlide) {
      case 0: // METHOD
        return (
          <SlideContainer>
            <div className="flex flex-col min-h-screen relative p-6 bg-white overflow-hidden">
                {/* Background Decor */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-3xl"></div>
                
                <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full z-10 pt-4">
                    {/* Header Section */}
                    <div className="mb-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-50 text-primary rounded-full text-[10px] font-bold uppercase tracking-wider mb-4 border border-orange-100 shadow-sm">
                             <Zap className="w-3 h-3 fill-current" />
                             Tecnologia Exclusiva
                        </div>
                        <h1 className="text-4xl font-black text-slate-900 leading-[0.95] tracking-tight mb-2">
                            Assertividade <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-600">Absurda.</span>
                        </h1>
                    </div>
                  
                    {/* Main Content Card */}
                    <div className="bg-white p-5 rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] border border-slate-100 mb-6 relative">
                        {/* Accent Bar */}
                        <div className="absolute top-6 bottom-6 left-0 w-1 bg-primary rounded-r"></div>
                        
                        <div className="pl-2">
                          <p className="text-slate-600 leading-relaxed font-medium text-sm mb-4">
                              O Olheiro não manda palpites, ele entrega <strong>previsões matemáticas</strong>.
                          </p>
                          <p className="text-slate-500 text-xs leading-relaxed mb-4 border-b border-slate-100 pb-4">
                              Cruzamos dados do <span className="text-slate-900 font-bold">SofaScore</span>, <span className="text-slate-900 font-bold">FootyStats</span> e <span className="text-slate-900 font-bold">Radar Esportivo</span>, analisando os últimos 50 jogos em segundos.
                          </p>
                          
                          <div className="bg-slate-50 rounded-lg p-3 border border-slate-100 flex items-start gap-3">
                              <div className="bg-green-100 p-1.5 rounded-full mt-0.5 flex-shrink-0">
                                  <CheckCircle className="w-3.5 h-3.5 text-green-600" />
                              </div>
                              <p className="text-slate-800 font-bold text-xs leading-snug">
                                  No final, sobra apenas a tip que a IA tem <span className="text-green-600 underline decoration-green-300">CERTEZA</span> que vai bater.
                              </p>
                          </div>
                        </div>
                    </div>

                    {/* Features List */}
                    <div className="grid grid-cols-1 gap-3 mb-4">
                        <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 border border-slate-100 transition-colors hover:border-primary/20">
                            <div className="bg-white p-2.5 rounded-lg shadow-sm text-primary ring-1 ring-slate-100">
                                <BrainCircuit className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-sm leading-tight">Inteligência de Ponta</h4>
                                <p className="text-xs text-slate-500">Análise de Big Data em tempo real</p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 border border-slate-100 transition-colors hover:border-primary/20">
                            <div className="bg-white p-2.5 rounded-lg shadow-sm text-primary ring-1 ring-slate-100">
                                <TrendingUp className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-slate-900 text-sm leading-tight">Resultado Comprovado</h4>
                                <p className="text-xs text-slate-500">Foco total no longo prazo</p>
                            </div>
                        </div>
                    </div>
                </div>

                <PrimaryButton text="IMPRESSIONANTE. QUERO SABER MAIS" onClick={nextSlide} />
            </div>
          </SlideContainer>
        );

      case 1: // DREAM ROUTINE
        return (
          <SlideContainer>
            <div className="flex flex-col min-h-screen relative p-6 bg-white overflow-hidden">
                {/* Background Decor */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl -mr-32 -mt-32"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl -ml-32 -mb-32"></div>

                <div className="flex-1 flex flex-col justify-center max-w-md mx-auto w-full z-10">
                    <h1 className="text-3xl font-black text-slate-900 leading-none mb-8">
                        A Rotina do <span className="text-green-600">Lucro</span>.
                    </h1>
                    
                    <div className="space-y-6 text-slate-700 text-base leading-relaxed font-medium">
                        <p>
                           Imagina acordar, pegar o celular e abrir o Olheiro.
                        </p>
                        
                        <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl border border-green-100 shadow-sm transition-transform hover:scale-[1.02]">
                           <div className="bg-green-500 rounded-full p-1.5 flex-shrink-0"><CheckCircle className="w-5 h-5 text-white" /></div>
                           <p className="font-bold text-green-900 leading-tight">
                              As tips do dia já estão lá. Prontas.
                           </p>
                        </div>

                        <p className="text-slate-500 text-sm pl-2 border-l-2 border-slate-100">
                           Sem perder tempo com análise.<br/>
                           Sem dúvida. Sem ruído.
                        </p>

                        <p>
                           Você clica em <strong className="text-slate-900 bg-slate-100 px-1 rounded">“Adicionar Tip”</strong>, define o valor... e a aposta simplesmente acontece.
                        </p>
                        
                         <p>
                           Enquanto você segue o seu dia, o resultado vem. <br/>
                           <span className="font-black text-2xl text-green-600 block mt-3 tracking-tight">Mais um GREEN. 🤑</span>
                        </p>
                    </div>

                    <div className="mt-10 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                        <p className="text-center font-bold text-slate-800 text-lg mb-1">
                            Agora me diz:
                        </p>
                        <p className="text-center text-slate-600 text-sm italic">
                            "Quanto vale acordar todos os dias com esse nível de clareza nas mãos?"
                        </p>
                    </div>
                </div>

                <PrimaryButton text="Imaginar isso é bom demais..." onClick={nextSlide} />
            </div>
          </SlideContainer>
        );

      case 2: // ALERT / REALITY CHECK (Replaces Anchoring)
        return (
          <SlideContainer>
            <div className="flex flex-col min-h-screen bg-slate-50 relative p-6">
               {/* Alert Header */}
               <div className="flex flex-col items-center justify-center pt-8 mb-6">
                  <div className="bg-red-100 p-4 rounded-full mb-4 animate-pulse">
                     <AlertTriangle className="w-10 h-10 text-red-600" />
                  </div>
                  <h1 className="text-4xl font-black text-red-600 uppercase tracking-widest text-center leading-none">
                     IMPORTANTE!
                  </h1>
               </div>

               <div className="flex-1 max-w-md mx-auto w-full space-y-5 text-slate-800 leading-relaxed font-medium text-sm pb-8">
                  <p className="font-bold text-lg text-center text-slate-900">
                     Você está sustentando uma casa de apostas — e nem percebe.
                  </p>

                  <p className="text-slate-600">
                     Eu não tô aqui pra te motivar. Nem pra te contar historinha bonitinha igual esses “gurus” que vendem tip com emoji de foguinho.
                  </p>

                  <div className="bg-white p-4 rounded-xl border-l-4 border-red-500 shadow-sm">
                     <p className="font-bold text-red-600 mb-2">A verdade é simples e dói:</p>
                     <ul className="space-y-3">
                        <li className="flex gap-2 items-start">
                           <span className="text-lg leading-none mt-0.5">👉</span> 
                           <span>Você não perde porque é azarado.</span>
                        </li>
                        <li className="flex gap-2 items-start">
                           <span className="text-lg leading-none mt-0.5">👉</span> 
                           <span>Você perde porque aposta na <span className="bg-red-100 text-red-800 px-1 font-bold">esperança</span>.</span>
                        </li>
                     </ul>
                  </div>

                  <p className="text-slate-600 italic border-l-2 border-slate-300 pl-3">
                     "E esperança não paga boleto. Esperança não multiplica banca. Esperança só alimenta o ego... até chegar o próximo RED."
                  </p>

                  <p>
                     Enquanto você aposta no “acho que”, as casas apostam em <strong>dados, padrões e estatística</strong>.
                  </p>

                  <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 text-blue-900 text-xs">
                     <p>
                        Eu consigo olhar 50 jogos anteriores, identificar comportamentos que se repetem e literalmente colocar um farol na sua frente, mostrando o caminho mais seguro.
                     </p>
                  </div>

                  <div className="bg-red-600 text-white p-5 rounded-xl shadow-lg relative overflow-hidden">
                     <div className="absolute top-0 right-0 -mr-4 -mt-4 w-16 h-16 bg-white/10 rounded-full blur-xl"></div>
                     <p className="font-bold uppercase text-[10px] mb-2 opacity-80 tracking-widest border-b border-white/20 pb-1 inline-block">AVISO SINCERO</p>
                     <p className="font-bold leading-tight mb-3">
                        Se você não estiver disposto a seguir à risca um método que funciona, nem o Olheiro vai conseguir te salvar.
                     </p>
                     <p className="text-xs opacity-90 font-medium">
                        Ferramenta não faz milagre. Método sem disciplina não vale nada.
                     </p>
                  </div>
                  
                  <div className="pt-2 text-center">
                     <p className="font-bold mb-3 text-slate-900">Agora a escolha é sua:</p>
                     <div className="flex flex-col gap-2 text-xs font-bold mb-4">
                        <span className="text-red-500 bg-red-50 py-2 rounded border border-red-100">❌ Continuar apostando na esperança</span>
                        <div className="flex items-center justify-center gap-2 text-green-700 bg-green-50 py-2 rounded border border-green-200">
                           <span>ou</span>
                           <span>✅ Seguir um sistema, com dados e clareza.</span>
                        </div>
                     </div>
                  </div>
               </div>

               <PrimaryButton text="VOU SEGUIR À RISCA E QUERO LUCRAR" onClick={nextSlide} color="primary" />
            </div>
          </SlideContainer>
        );

      case 3: // REALITY CHECK (NEW CONTENT)
        return (
          <SlideContainer>
             <div className="flex flex-col min-h-screen bg-slate-50 relative p-6">
               <div className="pt-4 mb-6">
                  <h1 className="text-3xl font-black text-slate-900 leading-[1.1]">
                     Você investe no <span className="text-red-600 decoration-red-200 underline">lugar errado</span> e nem percebe...
                  </h1>
               </div>

               <div className="flex-1 space-y-5 text-slate-700 font-medium text-base leading-relaxed">
                  <p>
                     Você tem coragem de colocar <strong className="text-red-600 bg-red-50 px-1 rounded">R$ 500</strong> numa banca e apostar no escuro, sabendo que a chance de perder é enorme...
                  </p>

                  <div className="pl-4 border-l-4 border-primary">
                     <p>
                        Mas não tem coragem de investir <strong className="text-green-600">R$ 37</strong> no Olheiro — que pode literalmente virar o jogo pra você.
                     </p>
                  </div>

                  <p>
                     Com o Olheiro, até uma banca de <strong>R$ 10</strong> pode virar <strong className="bg-green-100 text-green-800 px-1 rounded">R$ 284</strong> no mesmo dia.
                  </p>

                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
                     <p className="font-bold text-slate-900 mb-2 text-sm">A vida é feita de escolhas:</p>
                     <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-red-500">
                           <XCircle className="w-4 h-4" /> <span>Continuar queimando dinheiro,</span>
                        </div>
                        <div className="flex items-center gap-2 text-green-600 font-bold">
                           <CheckCircle className="w-4 h-4" /> <span>Ou escolhe finalmente lucrar.</span>
                        </div>
                     </div>
                  </div>

                  <div className="mt-4 mb-4">
                     <p className="text-[10px] text-center text-slate-400 uppercase font-bold mb-1 tracking-widest">Prova Real</p>
                     <img 
                       src="https://i.postimg.cc/Z5fR9br2/Captura-de-Tela-2026-01-16-as-20-24-03.png" 
                       alt="Comprovante de Lucro"
                       className="w-full rounded-xl shadow-lg border border-slate-200" 
                     />
                  </div>
               </div>

               <PrimaryButton text="QUERO LUCRAR DE VERDADE" onClick={nextSlide} />
             </div>
          </SlideContainer>
        );

      case 4: // CONTRAST (Updated to COMPARISON & OFFER)
        return (
          <SlideContainer>
            <div className="flex flex-col min-h-screen bg-slate-900 text-white relative">
               <div className="flex-1 overflow-y-auto p-5 pb-24"> 
                 
                 {/* Comparative Section - KEEP AS IS */}
                 <div className="grid grid-cols-2 gap-3 mb-6 mt-2">
                    <div className="flex flex-col gap-2">
                       <div className="relative rounded-xl overflow-hidden border-2 border-red-500/50 shadow-lg aspect-square">
                          <img 
                            src="https://i.postimg.cc/ZnY2ySP1/Gemini-Generated-Image-elbvijelbvijelbv.png" 
                            alt="Apostando na sorte" 
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                          <div className="absolute bottom-2 left-0 right-0 text-center px-1">
                             <span className="text-[10px] font-bold text-red-400 uppercase leading-none">Apostando na sorte</span>
                          </div>
                       </div>
                       <p className="text-xs text-gray-400 text-center leading-tight">Esse é você apostando na sorte</p>
                    </div>

                    <div className="flex flex-col gap-2">
                       <div className="relative rounded-xl overflow-hidden border-2 border-green-500 shadow-[0_0_15px_rgba(34,197,94,0.3)] aspect-square">
                          <img 
                            src="https://i.postimg.cc/0NpBWQcf/Gemini-Generated-Image-b5zb47b5zb47b5zb.png" 
                            alt="Usando Olheiro" 
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                          <div className="absolute bottom-2 left-0 right-0 text-center px-1">
                             <span className="text-[10px] font-bold text-green-400 uppercase leading-none">Usando o Olheiro</span>
                          </div>
                       </div>
                       <p className="text-xs text-gray-400 text-center leading-tight">Esse é você usando o app do Olheiro</p>
                    </div>
                 </div>

                 {/* Timer */}
                 <div className="bg-red-900/20 border border-red-500/50 rounded-xl p-4 text-center mb-6 relative overflow-hidden">
                    <div className="absolute inset-0 bg-red-500/5 animate-pulse"></div>
                    <p className="text-red-500 font-bold text-xs tracking-widest uppercase mb-1 relative z-10 flex items-center justify-center gap-2">
                       ⏰ AS VAGAS EXPIRAM EM:
                    </p>
                    <div className="text-4xl font-black text-white font-mono relative z-10 tracking-wider">
                       <CountdownTimer />
                    </div> 
                 </div>

                 {/* Offer Card */}
                 <div className="bg-white text-slate-900 rounded-2xl p-5 mb-6 shadow-2xl relative overflow-hidden">
                     <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red-500 to-orange-500"></div>
                     
                     <h2 className="text-xl font-black text-slate-900 leading-[1.1] mb-2 text-center">
                       🔥 Última Chance para Garantir <span className="text-red-600">80% de Desconto</span>
                     </h2>
                     <p className="text-sm font-bold text-slate-500 mb-4 text-center uppercase tracking-wide">OLHEIRO – PLANO PRO</p>

                     <div className="text-center bg-slate-100 rounded-xl p-4 mb-4 border border-slate-200">
                        <p className="text-gray-400 text-xs line-through font-bold mb-1">De R$ 197,00</p>
                        <p className="text-3xl font-black text-green-600 tracking-tighter">por apenas R$ 29,90</p>
                     </div>

                     <div className="space-y-2 mb-4 px-2">
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                           <span className="text-green-500">👉</span> Acesso imediato à versão Pro
                        </div>
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                           <span className="text-green-500">👉</span> Ferramenta completa de análise
                        </div>
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                           <span className="text-green-500">👉</span> Mais organização, menos achismo
                        </div>
                     </div>
                 </div>

                 {/* Attention / Guarantee Block */}
                 <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-5 mb-6 text-gray-200 relative">
                     <div className="flex items-center justify-center gap-2 mb-4">
                       <AlertTriangle className="text-yellow-500 w-6 h-6" />
                       <h3 className="font-black text-xl uppercase text-yellow-500 tracking-wide">ATENÇÃO</h3>
                     </div>
                     
                     <div className="space-y-4 text-sm font-medium leading-relaxed text-center">
                       <p>
                         O Olheiro foi criado para quem quer parar de depender da sorte e começar a tomar decisões mais conscientes.
                       </p>
                       <p className="font-bold text-white">
                         Você testa sem pressão:
                       </p>
                       
                       <div className="bg-green-500/10 border border-green-500/30 p-3 rounded-xl mt-2">
                           <p className="flex items-center justify-center gap-2 font-bold text-green-400 mb-1">
                               <CheckCircle className="w-4 h-4"/> Garantia total de 30 dias
                           </p>
                           <p className="text-xs text-gray-300">
                               Se não fizer sentido pra você, é só pedir o reembolso. Sem letras miúdas. Sem dor de cabeça.
                           </p>
                       </div>
                     </div>

                     <div className="mt-6">
                        <PrimaryButton text="👉 QUERO ACESSAR O OLHEIRO AGORA" onClick={onComplete} color="green" />
                     </div>
                 </div>

                 {/* Important Footer */}
                 <div className="text-center space-y-3 mb-6 opacity-90 bg-slate-800 p-4 rounded-xl border border-slate-700">
                    <p className="font-bold text-yellow-400 flex items-center justify-center gap-2 text-sm">
                        <span className="text-lg">💡</span> Importante:
                    </p>
                    <p className="text-xs text-gray-300 leading-relaxed">
                        Se você sair dessa página e voltar depois, o valor pode retornar para <strong className="text-white">R$ 197,00</strong>.
                    </p>
                    <p className="text-xs text-red-400 font-bold">
                        Depois que o preço subir, não tem como voltar atrás.
                    </p>
                 </div>

               </div>
            </div>
          </SlideContainer>
        );

      case 5: // EMOTION
        return (
          <SlideContainer>
            <SlideBanner 
              src="https://images.unsplash.com/photo-1528698827591-e19ccd7bc23d?auto=format&fit=crop&w=800&q=80" 
              alt="Family Comfort" 
            />
            
            <div className="px-5 flex flex-col h-full">
              <h1 className="text-2xl font-black text-slate-900 leading-none mb-3">
                Não é só sobre apostas.
              </h1>
              
              <p className="text-slate-600 leading-snug mb-4 text-sm">
                Você chega em casa, vê a pilha de contas... sente que está travado.
              </p>
              
              <div className="border-l-4 border-primary pl-4 mb-6">
                 <p className="text-slate-800 font-bold leading-snug text-sm">
                  O Olheiro te dá uma saída. Não é só ganhar dinheiro, é ter ESCOLHA. É garantir o seu conforto e de quem você ama.
                </p>
              </div>

              <PrimaryButton text="Quero assumir o controle" onClick={nextSlide} />
            </div>
          </SlideContainer>
        );

      case 6: // REWARD
        return (
          <SlideContainer>
            <SlideBanner 
              src="https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=800&q=80" 
              alt="Golden Ticket" 
            />
            
            <div className="px-5 flex flex-col h-full pt-2">
              <h1 className="text-3xl font-black text-slate-900 leading-none mb-2 text-center">
                🎉 VOCÊ FOI PREMIADO!
              </h1>
              
              <div className="bg-yellow-50 border-2 border-yellow-200 border-dashed rounded-xl p-4 mb-6 w-full relative overflow-hidden text-center">
                <div className="absolute top-0 right-0 p-1 opacity-20"><Zap className="w-8 h-8 text-yellow-600"/></div>
                <p className="text-yellow-800 font-bold text-xs mb-1 uppercase tracking-wide">Bônus de Ativação</p>
                <p className="text-4xl font-black text-yellow-600 tracking-tighter">R$ 200,00</p>
                <p className="text-[10px] text-yellow-700 font-medium">de banca para testar o aplicativo!</p>
              </div>

              <div className="mb-6 text-center">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Não acredite em palavras, acredite em provas:</p>
                <div className="flex justify-center gap-2">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
                        <img src={`https://randomuser.me/api/portraits/men/${i+20}.jpg`} alt="User" />
                     </div>
                   ))}
                   <div className="flex flex-col items-start justify-center pl-1">
                     <div className="flex text-yellow-400"><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/></div>
                     <span className="text-[10px] text-slate-500 font-bold">4.9/5 Aprovado</span>
                   </div>
                </div>
              </div>

              <PrimaryButton text="RESGATAR MEUS R$ 200 AGORA" onClick={nextSlide} color="green" />
            </div>
          </SlideContainer>
        );

      case 7: // OFFER
        return <OfferSlide onCtaClick={onComplete} />;

      default:
        return null;
    }
  };

  return (
    <div className="bg-white min-h-screen font-sans">
      <ProgressBar progress={((currentSlide + 1) / totalSlides) * 100} />
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          className="min-h-screen w-full"
        >
          {renderSlide()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default SalesSequence;