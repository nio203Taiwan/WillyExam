import React from 'react';
import { Question } from '../types';
import { CheckCircle, XCircle, Sparkles } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  selectedOption: 'A' | 'B' | 'C' | 'D' | null;
  onSelectOption: (option: 'A' | 'B' | 'C' | 'D') => void;
  onOpenChat: () => void;
}

const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  selectedOption,
  onSelectOption,
  onOpenChat
}) => {
  const isAnswered = selectedOption !== null;
  const isCorrect = selectedOption === question.correctAnswer;

  const getOptionStyle = (optionKey: 'A' | 'B' | 'C' | 'D') => {
    const baseStyle = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 flex items-center justify-between group relative overflow-hidden";
    
    if (!isAnswered) {
      return `${baseStyle} border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700`;
    }

    if (optionKey === question.correctAnswer) {
      return `${baseStyle} border-green-500 bg-green-50 text-green-800`;
    }

    if (selectedOption === optionKey && optionKey !== question.correctAnswer) {
      return `${baseStyle} border-red-500 bg-red-50 text-red-800`;
    }

    return `${baseStyle} border-gray-100 text-gray-400 opacity-60`;
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-3xl mx-auto border border-gray-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2 py-1 rounded">
            Question {question.id}
          </span>
        </div>
        <h2 className="text-xl md:text-2xl font-semibold leading-relaxed">
          {question.question}
        </h2>
      </div>

      {/* Options */}
      <div className="p-6 space-y-3">
        {(['A', 'B', 'C', 'D'] as const).map((optionKey) => (
          <button
            key={optionKey}
            onClick={() => !isAnswered && onSelectOption(optionKey)}
            disabled={isAnswered}
            className={getOptionStyle(optionKey)}
          >
            <div className="flex items-center z-10">
              <span className={`flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full border mr-4 text-sm font-bold
                ${isAnswered && optionKey === question.correctAnswer ? 'bg-green-600 border-green-600 text-white' : 
                  isAnswered && selectedOption === optionKey && optionKey !== question.correctAnswer ? 'bg-red-500 border-red-500 text-white' : 
                  'bg-white border-gray-300 text-gray-500 group-hover:border-blue-400 group-hover:text-blue-500'}`}>
                {optionKey}
              </span>
              <span className="text-base font-medium">{question.options[optionKey]}</span>
            </div>
            
            {/* Icons for feedback */}
            {isAnswered && optionKey === question.correctAnswer && (
              <CheckCircle className="w-6 h-6 text-green-600" />
            )}
            {isAnswered && selectedOption === optionKey && optionKey !== question.correctAnswer && (
              <XCircle className="w-6 h-6 text-red-500" />
            )}
          </button>
        ))}
      </div>

      {/* Feedback & Explanation */}
      {isAnswered && (
        <div className="px-6 pb-6 animate-fade-in-up">
          <div className={`p-5 rounded-xl border ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
            <h3 className={`text-lg font-bold mb-2 flex items-center ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
              {isCorrect ? 'Correct!' : 'Incorrect'}
            </h3>
            
            <div className="text-gray-700 mb-4">
              <p className="font-semibold text-sm text-gray-500 uppercase tracking-wide mb-1">Explanation</p>
              <p className="leading-relaxed">{question.explanation}</p>
            </div>

             {/* Action Button for AI Tutor - Only if wrong or always? Requirement says "Discussion while answering" but contextually "if wrong". Let's show it prominently if wrong. */}
            {!isCorrect && (
                <button 
                    onClick={onOpenChat}
                    className="w-full flex items-center justify-center px-4 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all"
                >
                    <Sparkles className="w-5 h-5 mr-2 text-yellow-300" />
                    Discuss with AI Tutor
                </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default QuestionCard;
