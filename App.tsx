import React, { useState, useEffect, useCallback } from 'react';
import { QUESTION_BANK, QUIZ_BATCH_SIZE } from './constants';
import { Question } from './types';
import QuestionCard from './components/QuestionCard';
import AIChatPanel from './components/AIChatPanel';
import { BookOpen, RefreshCw, ChevronRight, ChevronLeft, Award, MessageCircleQuestion, ArrowRight } from 'lucide-react';

const App: React.FC = () => {
  const [currentQuizQuestions, setCurrentQuizQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, 'A' | 'B' | 'C' | 'D' | null>>({});
  const [score, setScore] = useState(0);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [usedQuestionIds, setUsedQuestionIds] = useState<Set<number>>(new Set());

  // Function to generate a new unique set of questions
  const generateNewQuizSet = useCallback((resetHistory = false) => {
    let history = resetHistory ? new Set<number>() : new Set(usedQuestionIds);
    
    // Filter out used questions
    const availableQuestions = QUESTION_BANK.filter(q => !history.has(q.id));

    if (availableQuestions.length === 0) {
      // If we ran out of questions, we can either reset or inform the user.
      // For this app, let's reset the history automatically if loop is desired, 
      // or just pick from full pool if "reset" wasn't explicitly asked but pool is empty.
      // However, prompt implies "non-repeating". If empty, we must stop or reset.
      // Let's reset history if empty to allow endless play, but notify user is a nice touch (omitted for simplicity).
      if (history.size > 0) {
         if(!confirm("You have practiced all available questions! Starting over from the beginning?")) {
             return;
         }
         history = new Set<number>();
      }
    }

    // Shuffle available questions
    const shuffled = [...(availableQuestions.length === 0 ? QUESTION_BANK : availableQuestions)]
      .sort(() => 0.5 - Math.random());
    
    // Pick batch size
    const selected = shuffled.slice(0, QUIZ_BATCH_SIZE);
    
    // Update State
    setCurrentQuizQuestions(selected);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setScore(0);
    setIsChatOpen(false);
    
    // Mark these as used
    const newUsed = new Set(history);
    selected.forEach(q => newUsed.add(q.id));
    setUsedQuestionIds(newUsed);
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [usedQuestionIds]);

  // Initial load
  useEffect(() => {
    generateNewQuizSet(true); // Start fresh
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentQuestion = currentQuizQuestions[currentQuestionIndex];
  const totalQuestions = currentQuizQuestions.length;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;
  
  // Calculate Score
  useEffect(() => {
    let newScore = 0;
    Object.keys(answers).forEach((key) => {
      const qId = parseInt(key);
      const question = currentQuizQuestions.find((q) => q.id === qId);
      if (question && answers[qId] === question.correctAnswer) {
        newScore++;
      }
    });
    setScore(newScore);
  }, [answers, currentQuizQuestions]);

  const handleSelectOption = (option: 'A' | 'B' | 'C' | 'D') => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: option,
    }));
  };

  const handleNext = () => {
    if (!isLastQuestion) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleReset = () => {
    if (confirm("Reset everything? This will clear your progress and start a fresh question set.")) {
      generateNewQuizSet(true);
    }
  };

  const handleNextSet = () => {
      generateNewQuizSet(false); // Keep history, get new questions
  };

  const toggleChat = () => setIsChatOpen(!isChatOpen);

  const answeredCount = Object.keys(answers).length;
  const progressPercentage = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;

  if (!currentQuestion) return <div className="flex h-screen items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-20 overflow-hidden flex flex-col">
      {/* Top Navigation Bar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm backdrop-blur-md bg-opacity-90 flex-shrink-0">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-600 p-2 rounded-lg text-white">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-900 leading-tight">Exam Prep</h1>
                <p className="text-xs text-gray-500 font-medium hidden sm:block">Materials Science & Metallurgy</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
               <div className="hidden md:flex flex-col items-end mr-2">
                 <span className="text-xs text-gray-500 uppercase font-bold tracking-wider">Score</span>
                 <span className="text-lg font-bold text-blue-600">{score} / {totalQuestions}</span>
               </div>
               
               <button
                 onClick={toggleChat}
                 className={`p-2 rounded-full transition-colors flex items-center gap-2 px-3 border ${
                   isChatOpen 
                     ? 'bg-indigo-100 text-indigo-700 border-indigo-200' 
                     : 'bg-gray-100 text-gray-600 border-transparent hover:bg-gray-200'
                 }`}
                 title="Toggle AI Tutor"
               >
                 <MessageCircleQuestion className="w-5 h-5" />
                 <span className="text-sm font-medium hidden sm:block">AI Tutor</span>
               </button>

               <button 
                onClick={handleReset}
                className="p-2 text-gray-400 hover:text-red-500 transition-colors rounded-full hover:bg-red-50"
                title="Reset Quiz"
               >
                 <RefreshCw className="w-5 h-5" />
               </button>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-100">
            <div 
              className="h-full bg-blue-600 transition-all duration-500 ease-out"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
        </div>
      </nav>

      {/* Main Layout Area */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Scrollable Content Area */}
        <div className={`flex-1 overflow-y-auto transition-all duration-300 ${isChatOpen ? 'mr-0 lg:mr-0' : ''}`}>
            <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24">
                {/* Navigation Controls - Top Mobile / Desktop */}
                <div className="flex justify-between items-center mb-6 text-sm text-gray-500">
                <span>Question {currentQuestionIndex + 1} of {totalQuestions}</span>
                <span className="md:hidden font-bold text-blue-600">Score: {score}</span>
                </div>

                {/* Question Card */}
                <QuestionCard
                question={currentQuestion}
                selectedOption={answers[currentQuestion.id] || null}
                onSelectOption={handleSelectOption}
                onOpenChat={() => setIsChatOpen(true)}
                />

                {/* Completion Modal */}
                {answeredCount === totalQuestions && (
                <div className="mt-8 p-6 bg-yellow-50 rounded-xl border border-yellow-200 text-center animate-fade-in-up">
                    <div className="inline-block p-3 bg-yellow-100 rounded-full mb-3">
                        <Award className="w-8 h-8 text-yellow-600" />
                    </div>
                    <h3 className="text-xl font-bold text-yellow-800 mb-2">Problem Set Completed!</h3>
                    <p className="text-yellow-700 mb-6">
                        You have answered all {totalQuestions} questions in this set. 
                        Your final score is <span className="font-bold">{score}</span>.
                    </p>
                    <div className="flex justify-center gap-4">
                        <button 
                            onClick={() => generateNewQuizSet(true)}
                            className="px-4 py-2 bg-white text-yellow-700 border border-yellow-300 rounded-lg hover:bg-yellow-100 transition-colors"
                        >
                            Review / Restart
                        </button>
                        <button 
                            onClick={handleNextSet}
                            className="px-6 py-2 bg-yellow-600 text-white font-semibold rounded-lg shadow-md hover:bg-yellow-700 transition-colors flex items-center"
                        >
                            Next Practice Set
                            <ArrowRight className="w-4 h-4 ml-2" />
                        </button>
                    </div>
                </div>
                )}
            </main>
        </div>

        {/* Chat Side Panel / Overlay */}
        {isChatOpen && (
            <div className="fixed inset-0 z-40 lg:static lg:z-0 lg:w-96 flex-shrink-0 lg:border-l border-gray-200 bg-white transform transition-transform duration-300 ease-in-out">
                {/* Mobile overlay background */}
                <div className="absolute inset-0 bg-black/50 lg:hidden" onClick={() => setIsChatOpen(false)}></div>
                
                {/* Panel content */}
                <div className="absolute right-0 top-0 bottom-0 w-full sm:w-96 bg-white shadow-2xl lg:shadow-none lg:static h-full">
                    <AIChatPanel 
                        question={currentQuestion}
                        selectedOption={answers[currentQuestion.id] || null}
                        onClose={() => setIsChatOpen(false)}
                    />
                </div>
            </div>
        )}
      </div>

      {/* Footer Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-200 p-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] lg:pr-[var(--chat-width,0px)]">
          <div className={`max-w-3xl mx-auto flex justify-between gap-4 ${isChatOpen ? 'lg:mr-[384px] lg:max-w-none lg:px-8' : ''}`}>
            <button
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0}
              className={`flex-1 flex items-center justify-center px-4 py-3 rounded-xl font-medium transition-colors
                ${currentQuestionIndex === 0 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:text-gray-900 shadow-sm'}`}
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Previous
            </button>

            <button
              onClick={handleNext}
              disabled={isLastQuestion}
              className={`flex-1 flex items-center justify-center px-4 py-3 rounded-xl font-medium shadow-md transition-all
                ${isLastQuestion
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg'}`}
            >
              Next
              <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          </div>
        </div>
    </div>
  );
};

export default App;