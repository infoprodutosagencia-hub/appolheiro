import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QuizQuestion, QuizOption } from '../types';

interface QuizScreenProps {
  question: QuizQuestion;
  currentIndex: number;
  totalQuestions: number;
  onAnswer: (answerId: string) => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ 
  question, 
  currentIndex, 
  totalQuestions, 
  onAnswer 
}) => {
  // Prevent crash if question is undefined
  if (!question) return null;

  const progressPercentage = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <div className="flex flex-col min-h-screen bg-slate-900 text-white max-w-md mx-auto">
      {/* Top Navigation / Progress */}
      <div className="p-6 pb-2">
        <div className="flex justify-between items-center mb-4 text-sm font-medium text-gray-400">
          <span>PERGUNTA {currentIndex + 1} DE {totalQuestions}</span>
          <span>{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full h-2 bg-slate-700 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: 0 }}
            animate={{ width: `${progressPercentage}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Question Content Area */}
      <div className="flex-1 flex flex-col p-6 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -50, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="flex flex-col h-full"
          >
            {/* Image Area - Condition for Frame on Question 2, 3 OR 4 */}
            {(question.id === 2 || question.id === 3 || question.id === 4) ? (
              <div className="w-full flex justify-center mb-6">
                <div className="relative w-full max-w-[300px] aspect-[4/3]">
                  {/* Glow Effect */}
                  <div className="absolute -inset-1 bg-gradient-to-br from-primary via-orange-500 to-yellow-500 rounded-2xl opacity-40 blur-md animate-pulse"></div>
                  
                  {/* The Frame */}
                  <div className="relative w-full h-full bg-slate-900 rounded-2xl p-1.5 shadow-2xl border border-slate-700/50">
                    <div className="relative w-full h-full bg-black rounded-xl overflow-hidden border border-slate-800">
                      <img 
                        src={question.image} 
                        alt="Question Context" 
                        className="w-full h-full object-cover"
                      />
                      {/* Tech Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent pointer-events-none">
                        <div className="absolute bottom-2 left-2 flex items-center gap-1.5">
                           <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping"></div>
                           <span className="text-[9px] font-mono font-bold text-green-400">
                             {question.id === 2 ? 'LIVE FEED' : question.id === 3 ? 'MARKET DATA' : 'GLOBAL COVERAGE'}
                           </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              // Standard Image Container for other questions
              <div className="relative w-full h-48 rounded-2xl overflow-hidden mb-6 shadow-lg border border-slate-700">
                <img 
                  src={question.image} 
                  alt="Context" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
              </div>
            )}

            {/* Question Title - Moved BELOW Image */}
            <h2 className="text-xl font-bold leading-tight mb-6 text-center text-white drop-shadow-sm">
              {question.question}
            </h2>

            {/* Options */}
            <div className="flex flex-col gap-3">
              {question.options.map((option: QuizOption, index) => (
                <motion.button
                  key={option.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => onAnswer(option.id)}
                  className="group relative bg-surface border border-slate-700 hover:border-primary/50 hover:bg-slate-800 p-4 rounded-xl text-left transition-all active:scale-[0.98] shadow-md flex items-center justify-between"
                >
                  <span className="font-medium text-gray-200 group-hover:text-white">
                    {option.text}
                  </span>
                  <div className="w-6 h-6 rounded-full border-2 border-slate-600 group-hover:border-primary flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="p-4 text-center text-xs text-slate-500 mb-safe">
        <span className="flex items-center justify-center gap-1">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          Ambiente seguro
        </span>
      </div>
    </div>
  );
};

export default QuizScreen;