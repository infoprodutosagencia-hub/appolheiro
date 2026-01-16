import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import QuizScreen from './components/QuizScreen';
import LoadingScreen from './components/LoadingScreen';
import OfferScreen from './components/OfferScreen';
import SimulatorScreen from './components/SimulatorScreen';
import SimulationScreen from './components/SimulationScreen';
import AiSimulationSequence from './components/AiSimulationSequence';
import SalesSequence from './components/SalesSequence';
import { AppStep, UserAnswers, Game, SelectedBet } from './types';
import { QUESTIONS } from './constants';

const App: React.FC = () => {
  // State Machine
  const [step, setStep] = useState<AppStep>('WELCOME');
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [isTransitioning, setIsTransitioning] = useState(false);
  
  // Betting Data
  const [simulationData, setSimulationData] = useState<{game: Game, slip: SelectedBet[], amount: number} | null>(null);

  const startQuiz = () => {
    setStep('QUIZ');
  };

  const handleAnswer = (answerId: string) => {
    if (isTransitioning) return;

    // Record answer with safety check
    if (QUESTIONS[currentQuizIndex]) {
      setAnswers((prev) => ({
        ...prev,
        [QUESTIONS[currentQuizIndex].id]: answerId,
      }));
    }

    // Next logic
    if (currentQuizIndex < QUESTIONS.length - 1) {
      setIsTransitioning(true);
      // Add a tiny delay for visual feedback if needed, currently instant
      setTimeout(() => {
        setCurrentQuizIndex((prev) => prev + 1);
        setIsTransitioning(false);
      }, 250);
    } else {
      setStep('LOADING');
    }
  };

  const handleLoadingComplete = () => {
    setStep('OFFER');
  };

  const handleAcceptChallenge = () => {
    setStep('SIMULATOR');
  };

  const handlePlaceBet = (game: Game, slip: SelectedBet[], amount: number) => {
    setSimulationData({ game, slip, amount });
    setStep('SIMULATION');
  };

  const handleStartAiSequence = () => {
    setStep('AI_SEQUENCE');
  };

  const handleFinishAiSequence = () => {
    setStep('SALES');
  };

  const handleFinishApp = () => {
    // Logic for next phase (Final Sales Page / Checkout)
    // This would typically redirect to a Stripe/Hotmart/Gateway URL
    window.location.href = "https://checkout.placeholder.com/olheiro-fc-premium";
  };

  // Render Logic
  const renderStep = () => {
    switch (step) {
      case 'WELCOME':
        return <WelcomeScreen onStart={startQuiz} />;
      case 'QUIZ':
        // Guard against rendering if question is undefined
        if (!QUESTIONS[currentQuizIndex]) return null;
        return (
          <QuizScreen
            question={QUESTIONS[currentQuizIndex]}
            currentIndex={currentQuizIndex}
            totalQuestions={QUESTIONS.length}
            onAnswer={handleAnswer}
          />
        );
      case 'LOADING':
        return <LoadingScreen onComplete={handleLoadingComplete} />;
      case 'OFFER':
        return <OfferScreen onAccept={handleAcceptChallenge} />;
      case 'SIMULATOR':
        return <SimulatorScreen onPlaceBet={handlePlaceBet} />;
      case 'SIMULATION':
        if (!simulationData) return <div>Erro: Dados da aposta não encontrados.</div>;
        return (
          <SimulationScreen 
            game={simulationData.game}
            slip={simulationData.slip}
            betAmount={simulationData.amount}
            initialBalance={250.00}
            onNext={handleStartAiSequence}
          />
        );
      case 'AI_SEQUENCE':
        if (!simulationData) return <div>Erro: Dados do jogo não encontrados.</div>;
        return (
          <AiSimulationSequence 
            game={simulationData.game}
            onComplete={handleFinishAiSequence}
          />
        );
      case 'SALES':
        return <SalesSequence onComplete={handleFinishApp} />;
      default:
        return <div>Error: Unknown state</div>;
    }
  };

  return (
    <div className="antialiased text-gray-900 bg-slate-900 min-h-screen">
      {renderStep()}
    </div>
  );
};

export default App;