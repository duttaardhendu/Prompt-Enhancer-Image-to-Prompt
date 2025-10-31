
import React from 'react';
import MagicWandIcon from './icons/MagicWandIcon';

interface PromptInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onEnhance: () => void;
  isLoading: boolean;
}

const PromptInput: React.FC<PromptInputProps> = ({ value, onChange, onEnhance, isLoading }) => {
  return (
    <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 shadow-lg backdrop-blur-sm">
      <label htmlFor="input-prompt" className="block text-lg font-semibold mb-3 text-gray-300">
        Your Raw Prompt
      </label>
      <textarea
        id="input-prompt"
        value={value}
        onChange={onChange}
        placeholder="e.g., make a story about a space cat"
        className="w-full h-64 bg-gray-900 border border-gray-600 rounded-md p-4 text-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition duration-200 resize-none placeholder-gray-500"
        disabled={isLoading}
      />
      <button
        onClick={onEnhance}
        disabled={isLoading || !value}
        className="mt-4 w-full flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:scale-100 focus:outline-none focus:ring-4 focus:ring-indigo-500/50"
      >
        {isLoading ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Enhancing...
          </>
        ) : (
          <>
            <MagicWandIcon className="w-5 h-5 mr-2" />
            Enhance Prompt
          </>
        )}
      </button>
    </div>
  );
};

export default PromptInput;
