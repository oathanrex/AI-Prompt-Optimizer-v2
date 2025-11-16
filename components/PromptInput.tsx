
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  onOptimize: () => void;
  isLoading: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, onOptimize, isLoading }) => {
  return (
    <div className="flex flex-col gap-4">
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Your Prompt</h2>
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-1 h-full flex flex-col">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Enter your raw AI prompt here..."
          className="w-full flex-grow p-4 bg-transparent rounded-lg text-base text-slate-700 dark:text-slate-300 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none min-h-[300px] sm:min-h-[400px]"
          aria-label="Raw prompt input"
        />
        <div className="p-3 mt-auto">
          <button
            onClick={onOptimize}
            disabled={!value.trim() || isLoading}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-semibold text-white bg-primary-600 hover:bg-primary-700 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-slate-800 transition-all duration-200"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Optimizing...
              </>
            ) : (
              <>
                <SparklesIcon className="w-5 h-5" />
                Optimize Prompt
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PromptInput;
