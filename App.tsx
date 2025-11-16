
import React, { useState, useEffect, useCallback } from 'react';
import ThemeToggle from './components/ThemeToggle';
import PromptInput from './components/PromptInput';
import OptimizedOutput from './components/OptimizedOutput';
import { optimizePrompt } from './services/optimizer';
import type { OptimizedPrompt } from './types';
import { GithubIcon } from './components/icons/GithubIcon';

const App: React.FC = () => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
    return 'light';
  });
  
  const [rawPrompt, setRawPrompt] = useState<string>('');
  const [optimizedResult, setOptimizedResult] = useState<OptimizedPrompt | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  const handleOptimize = useCallback(() => {
    if (!rawPrompt.trim()) return;
    
    setIsLoading(true);
    setOptimizedResult(null);

    // Simulate processing for better UX, as the function is very fast
    setTimeout(() => {
      const result = optimizePrompt(rawPrompt);
      setOptimizedResult(result);
      setIsLoading(false);
    }, 500);
  }, [rawPrompt]);

  const handleToggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };
  
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 transition-colors duration-300 font-sans">
      <header className="p-4 flex justify-between items-center border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-primary-500">
                <path d="M12 23.1a11.1 11.1 0 0 1-8.32-3.44l.49-.36c.4-.3.8-.62 1.17-.97l.17-.16a14.65 14.65 0 0 0 1.28-1.58 7.37 7.37 0 0 0 1-1.89 4.28 4.28 0 0 0-.2-3.17 4.3 4.3 0 0 0-2-2.14 4.27 4.27 0 0 0-3.37-.15L2 9.5a11.12 11.12 0 0 1 20 0l-.21.28a4.27 4.27 0 0 0-3.37.15 4.3 4.3 0 0 0-2 2.14 4.28 4.28 0 0 0-.2 3.17 7.37 7.37 0 0 0 1 1.89 14.65 14.65 0 0 0 1.28 1.58l.17.16c.37.35.77.67 1.17.97l.49.36A11.1 11.1 0 0 1 12 23.1ZM4 11.96a2.27 2.27 0 0 1 1.78-.1 2.3 2.3 0 0 1 1.09 1.16A2.28 2.28 0 0 1 6.78 14a2.28 2.28 0 0 1-.1 1 5.39 5.39 0 0 1-.72 1.37A12.63 12.63 0 0 1 5 17.7a9.12 9.12 0 0 0 14.05 0 12.56 12.56 0 0 1-1 -1.33 5.39 5.39 0 0 1-.72-1.37 2.28 2.28 0 0 1-.1-1 2.28 2.28 0 0 1 .11-1 2.3 2.3 0 0 1 1.09-1.16 2.27 2.27 0 0 1 1.78.1.18.18 0 0 0 .15-.06.19.19 0 0 0 .06-.15 9.12 9.12 0 0 0-16.32 0 .19.19 0 0 0 .06.15.18.18 0 0 0 .15.06Z"/>
                <path d="M12 11.1a3.6 3.6 0 1 1 3.6-3.6 3.6 3.6 0 0 1-3.6 3.6Zm0-5.2a1.6 1.6 0 1 0 1.6 1.6 1.6 1.6 0 0 0-1.6-1.6Z"/>
            </svg>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">AI Prompt Optimizer</h1>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://github.com/your-repo/ai-prompt-optimizer" target="_blank" rel="noopener noreferrer" aria-label="View source on GitHub" className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors">
            <GithubIcon className="w-6 h-6" />
          </a>
          <ThemeToggle theme={theme} onToggle={handleToggleTheme} />
        </div>
      </header>
      
      <main className="p-4 sm:p-6 md:p-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <PromptInput 
            value={rawPrompt} 
            onChange={setRawPrompt} 
            onOptimize={handleOptimize}
            isLoading={isLoading} 
          />
          <OptimizedOutput 
            result={optimizedResult}
            isLoading={isLoading}
          />
        </div>
      </main>

      <footer className="text-center p-4 mt-8 text-sm text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-700">
        <p>100% Client-Side & Offline. Your data never leaves your browser.</p>
        <p>&copy; {new Date().getFullYear()} AI Prompt Optimizer. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
