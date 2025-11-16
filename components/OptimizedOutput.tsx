
import React, { useState, useEffect } from 'react';
import type { OptimizedPrompt } from '../types';
import { CopyIcon } from './icons/CopyIcon';
import { CheckIcon } from './icons/CheckIcon';

interface OptimizedOutputProps {
  result: OptimizedPrompt | null;
  isLoading: boolean;
}

const ScoreIndicator: React.FC<{ score: number }> = ({ score }) => {
  const getColor = () => {
    if (score >= 8) return 'bg-green-500';
    if (score >= 5) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="flex items-center gap-3">
      <div className="font-semibold">Quality Score</div>
      <div className="flex items-center gap-2">
        <div className="w-40 h-2 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${getColor()} transition-all duration-500`}
            style={{ width: `${score * 10}%` }}
          ></div>
        </div>
        <span className={`font-bold text-lg ${getColor().replace('bg-', 'text-')}`}>{score}/10</span>
      </div>
    </div>
  );
};


const OptimizedOutput: React.FC<OptimizedOutputProps> = ({ result, isLoading }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (result) {
      setCopied(false);
    }
  }, [result]);

  const handleCopy = () => {
    if (!result?.text) return;
    navigator.clipboard.writeText(result.text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col gap-4 animate-pulse">
            <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-5/6"></div>
            <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-1/3 mt-4"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-full"></div>
            <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-1/2"></div>
        </div>
      );
    }

    if (!result) {
      return (
        <div className="text-center text-slate-500 dark:text-slate-400 flex flex-col items-center justify-center h-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 text-slate-400 dark:text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.636-6.364l.707-.707M17.657 17.657l.707.707M6.343 6.343l-.707-.707m12.728 0l.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <p className="font-semibold text-lg">Optimized prompt will appear here</p>
            <p className="text-sm">Enter a prompt on the left and click "Optimize Prompt" to see the magic happen.</p>
        </div>
      );
    }
    
    return (
      <>
        <div className="flex justify-between items-start">
            <ScoreIndicator score={result.score} />
            <button
                onClick={handleCopy}
                className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-md font-semibold bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-slate-800 transition-colors"
                aria-label="Copy optimized prompt"
            >
                {copied ? (
                    <>
                        <CheckIcon className="w-4 h-4 text-green-500" />
                        Copied!
                    </>
                ) : (
                    <>
                        <CopyIcon className="w-4 h-4" />
                        Copy
                    </>
                )}
            </button>
        </div>
        <pre className="whitespace-pre-wrap break-words font-sans text-base text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg overflow-auto">
            <code>{result.text}</code>
        </pre>
      </>
    );
  };

  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Optimized Output</h2>
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 min-h-[364px] sm:min-h-[464px] flex flex-col gap-4">
        {renderContent()}
      </div>
    </div>
  );
};

export default OptimizedOutput;
