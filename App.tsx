
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import PromptOutput from './components/PromptOutput';
import ImagePromptGenerator from './components/ImagePromptGenerator';
import RecentGenerations from './components/ExamplePrompts';
import Tabs from './components/Tabs';
import { enhancePrompt } from './services/geminiService';

export interface Generation {
  image: { data: string; mimeType: string; };
  prompt: string;
}

const App: React.FC = () => {
  const [inputPrompt, setInputPrompt] = useState<string>('');
  const [outputPrompt, setOutputPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('enhancer');
  const [recentGenerations, setRecentGenerations] = useState<Generation[]>([]);

  useEffect(() => {
    try {
      const storedGenerations = localStorage.getItem('recentGenerations');
      if (storedGenerations) {
        setRecentGenerations(JSON.parse(storedGenerations));
      }
    } catch (e) {
      console.error("Failed to parse recent generations from localStorage", e);
      localStorage.removeItem('recentGenerations');
    }
  }, []);

  const addRecentGeneration = (generation: Generation) => {
    setRecentGenerations(prev => {
      const newGenerations = [generation, ...prev].slice(0, 6);
      localStorage.setItem('recentGenerations', JSON.stringify(newGenerations));
      return newGenerations;
    });
  };

  const handleEnhance = useCallback(async () => {
    if (!inputPrompt.trim()) {
      setError('Please enter a prompt to enhance.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setOutputPrompt('');
    
    try {
      const result = await enhancePrompt(inputPrompt);
      setOutputPrompt(result);
    } catch (err) {
      setError('Failed to enhance prompt. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [inputPrompt]);

  const TABS = [
    { id: 'enhancer', label: 'Prompt Enhancer' },
    { id: 'image', label: 'Image to Prompt' },
  ];

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <div className="container mx-auto px-4 py-8">
        <Header />
        
        {error && (
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative mb-6 text-center" role="alert">
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <div className="bg-gray-800/20 p-2 rounded-xl border border-gray-700/50 shadow-lg backdrop-blur-sm mb-10">
          <Tabs tabs={TABS} activeTab={activeTab} setActiveTab={setActiveTab} />
          <div className="p-1 md:p-4">
            {activeTab === 'enhancer' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                <PromptInput
                  value={inputPrompt}
                  onChange={(e) => setInputPrompt(e.target.value)}
                  onEnhance={handleEnhance}
                  isLoading={isLoading}
                />
                <PromptOutput
                  value={outputPrompt}
                  isLoading={isLoading}
                />
              </div>
            )}
            {activeTab === 'image' && (
              <ImagePromptGenerator onGenerationComplete={addRecentGeneration} />
            )}
          </div>
        </div>

        <RecentGenerations generations={recentGenerations} />

        <footer className="text-center mt-12 text-gray-500">
          <p>Powered by Google Gemini</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
