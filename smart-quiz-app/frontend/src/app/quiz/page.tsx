"use client"

import { useState, useEffect } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, XCircle, ArrowRight, Flag, BookOpen, AlertCircle, RefreshCcw } from 'lucide-react';
import Link from 'next/link';

export default function QuizPage() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [loading, setLoading] = useState(true);
  const [quizFinished, setQuizFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [performanceRecords, setPerformanceRecords] = useState<any[]>([]);

  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = async () => {
    setLoading(true);
    try {
      // In a real app we'd randomized and limit. For now fetch up to 20 questions
      const res = await axios.get('http://localhost:8000/questions/?limit=20');
      // Shuffle questions locally
      const shuffled = [...res.data].sort(() => 0.5 - Math.random());
      setQuestions(shuffled);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const currentQuestion = questions[currentIndex];

  const handleSelectOption = (optionLetter: string) => {
    if (selectedOption) return; // already answered
    
    setSelectedOption(optionLetter);
    setShowExplanation(true);
    
    const isCorrect = optionLetter === currentQuestion.correct_option;
    if (isCorrect) {
      setScore(s => s + 1);
    }
    
    setPerformanceRecords(prev => [...prev, {
      question_id: currentQuestion.id,
      is_correct: isCorrect
    }]);
  };

  const handleNext = async () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(c => c + 1);
      setSelectedOption(null);
      setShowExplanation(false);
    } else {
      // Finish Quiz
      setQuizFinished(true);
      
      // Record quiz to backend
      try {
        await axios.post('http://localhost:8000/analytics/record-quiz', {
          history: {
             total_questions: questions.length,
             correct_answers: score + (selectedOption === currentQuestion.correct_option ? 1 : 0)
          },
          performance_records: performanceRecords
        });
      } catch (err) {
        console.error("Failed to save quiz results", err);
      }
    }
  };

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto py-12 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 rounded-full border-4 border-slate-200 dark:border-slate-700 border-t-blue-600 animate-spin mb-4"></div>
        <p className="text-slate-500 font-medium animate-pulse">Loading amazing questions...</p>
      </div>
    );
  }

  if (questions.length === 0) {
    return (
      <div className="max-w-3xl mx-auto py-12 text-center">
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl p-12 shadow-sm flex flex-col items-center">
          <BookOpen size={48} className="text-slate-300 dark:text-slate-600 mb-4" />
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-2">No Questions Found</h2>
          <p className="text-slate-500 dark:text-slate-400 mb-6 max-w-md mt-2">
            Your question bank is empty. Please upload a PDF to generate questions before starting a practice session.
          </p>
          <Link href="/upload" className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors shadow-sm mt-4">
            Upload PDF
          </Link>
        </div>
      </div>
    );
  }

  if (quizFinished) {
    const accuracy = Math.round((score / questions.length) * 100);
    return (
      <div className="max-w-3xl mx-auto py-12">
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-3xl p-10 text-center shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white mb-2">Quiz Completed!</h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg mb-8">Great job practicing. Here's how you did:</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6 mb-10">
            <div className="flex flex-col items-center p-6 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800/30 w-full sm:w-48">
              <span className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">Score</span>
              <span className="text-5xl font-extrabold text-blue-700 dark:text-blue-300">{score}<span className="text-2xl text-blue-400 dark:text-blue-600">/{questions.length}</span></span>
            </div>
            <div className="flex flex-col items-center p-6 bg-emerald-50 dark:bg-emerald-900/20 rounded-2xl border border-emerald-100 dark:border-emerald-800/30 w-full sm:w-48">
              <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider mb-2">Accuracy</span>
              <span className="text-5xl font-extrabold text-emerald-700 dark:text-emerald-300">{accuracy}<span className="text-2xl text-emerald-400 dark:text-emerald-600">%</span></span>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
             <button onClick={() => window.location.reload()} className="w-full sm:w-auto flex justify-center items-center gap-2 px-6 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-semibold rounded-xl transition-all">
               <RefreshCcw size={18} />
               Practice Again
             </button>
             <Link href="/analytics" className="w-full sm:w-auto flex flex-row justify-center items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all shadow-md shadow-blue-500/20">
               View Full Analytics <ArrowRight size={18} />
             </Link>
          </div>
        </div>
      </div>
    );
  }

  const getOptionStyle = (letter: string) => {
    if (!selectedOption) return "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-900/20 text-slate-700 dark:text-slate-200 cursor-pointer shadow-sm";
    
    if (letter === currentQuestion.correct_option) {
      return "bg-green-50 dark:bg-emerald-500/10 border-green-500 dark:border-emerald-500 text-green-800 dark:text-emerald-300 shadow-sm shadow-green-500/10 ring-1 ring-green-500 dark:ring-emerald-500";
    }
    
    if (letter === selectedOption && letter !== currentQuestion.correct_option) {
      return "bg-red-50 dark:bg-red-500/10 border-red-500 dark:border-red-500 text-red-800 dark:text-red-300 shadow-sm shadow-red-500/10 ring-1 ring-red-500";
    }
    
    return "bg-slate-50 dark:bg-slate-900/20 border-slate-200 dark:border-slate-800/50 text-slate-400 dark:text-slate-600 opacity-60";
  };

  const getOptionIcon = (letter: string) => {
    if (!selectedOption) return <span className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-sm font-bold text-slate-500 dark:text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-600 dark:group-hover:bg-blue-900 dark:group-hover:text-blue-400 transition-colors">{letter}</span>;
    if (letter === currentQuestion.correct_option) return <CheckCircle2 className="text-green-600 dark:text-emerald-400 w-8 h-8" />;
    if (letter === selectedOption && letter !== currentQuestion.correct_option) return <XCircle className="text-red-600 dark:text-red-400 w-8 h-8" />;
    return <span className="w-8 h-8 rounded-lg bg-transparent border border-slate-200 dark:border-slate-700 flex items-center justify-center text-sm font-bold text-slate-400 dark:text-slate-600">{letter}</span>;
  };

  const options = [
    { letter: 'A', text: currentQuestion.option_a },
    { letter: 'B', text: currentQuestion.option_b },
    { letter: 'C', text: currentQuestion.option_c },
    { letter: 'D', text: currentQuestion.option_d },
  ];

  return (
    <div className="max-w-4xl mx-auto py-4 md:py-8">
      {/* Header / Progress bar */}
      <div className="mb-8 flex items-center justify-between">
         <div className="flex-1 max-w-md">
            <div className="flex justify-between text-sm font-bold text-slate-500 dark:text-slate-400 mb-3 tracking-wide uppercase">
              <span>Question {currentIndex + 1} of {questions.length}</span>
              <span className="text-blue-600 dark:text-blue-400">Score: {score}</span>
            </div>
            <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
               <div 
                 className="h-full bg-gradient-to-r from-blue-500 to-violet-500 transition-all duration-500 ease-out" 
                 style={{ width: `${((currentIndex) / questions.length) * 100}%` }}
               ></div>
            </div>
         </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
           key={currentIndex}
           initial={{ opacity: 0, scale: 0.98, y: 10 }}
           animate={{ opacity: 1, scale: 1, y: 0 }}
           exit={{ opacity: 0, scale: 0.98, y: -10 }}
           transition={{ duration: 0.3 }}
        >
          {/* Question Text */}
          <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-[2rem] p-8 md:p-10 mb-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)]">
            <span className="inline-block px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 text-xs font-bold rounded-lg mb-6 tracking-wide uppercase">
              {currentQuestion.topic || 'General'}
            </span>
            <h2 className="text-xl md:text-2xl font-semibold text-slate-900 dark:text-slate-50 leading-relaxed whitespace-pre-wrap">
              {currentQuestion.text}
            </h2>
          </div>

          {/* Options */}
          <div className="grid grid-col-1 gap-4 mb-8">
            {options.map((opt) => (
              <button
                key={opt.letter}
                onClick={() => handleSelectOption(opt.letter)}
                disabled={selectedOption !== null}
                className={`group flex items-center gap-4 w-full p-4 md:p-5 rounded-2xl border-2 text-left transition-all duration-200 ${getOptionStyle(opt.letter)}`}
              >
                {getOptionIcon(opt.letter)}
                <span className="font-medium text-base md:text-lg flex-1 leading-snug">{opt.text}</span>
              </button>
            ))}
          </div>

          {/* Explanation */}
          <AnimatePresence>
            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="overflow-hidden"
              >
                <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-900/40 rounded-2xl p-6 md:p-8 mb-8 flex flex-col md:flex-row gap-4">
                  <AlertCircle className="text-blue-500 flex-shrink-0 mt-0.5" size={28} />
                  <div>
                    <h4 className="font-bold text-lg text-blue-900 dark:text-blue-300 mb-2">Explanation</h4>
                    <p className="text-blue-800/80 dark:text-blue-200/90 leading-relaxed text-base">
                      {currentQuestion.explanation || "No detailed explanation provided for this question."}
                    </p>
                  </div>
                </div>
                
                <div className="flex justify-end pb-12">
                   <button 
                     onClick={handleNext}
                     className="flex items-center gap-2 px-8 py-4 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                   >
                     {currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
                     <ArrowRight size={20} />
                   </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </AnimatePresence>
    </div>
  );
}
