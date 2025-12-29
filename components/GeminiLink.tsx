import React from 'react';
import { GEMINI_GEM_URL } from '../constants';
import { Bot, ExternalLink } from 'lucide-react';

interface GeminiLinkProps {
  questionContext: string;
}

const GeminiLink: React.FC<GeminiLinkProps> = ({ questionContext }) => {
  return (
    <div className="mt-6 p-4 bg-indigo-50 border border-indigo-100 rounded-lg shadow-sm">
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0">
          <div className="p-2 bg-indigo-100 rounded-full">
            <Bot className="w-6 h-6 text-indigo-600" />
          </div>
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-semibold text-indigo-900">
            Need further explanation?
          </h3>
          <p className="mt-1 text-sm text-indigo-700">
            This concept can be tricky. Ask the customized Gemini AI Tutor for a detailed breakdown or an analogy.
          </p>
          <a
            href={GEMINI_GEM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
          >
            Ask Gemini Tutor
            <ExternalLink className="ml-2 -mr-1 w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default GeminiLink;