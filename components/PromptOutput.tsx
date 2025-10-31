
import React, { useState, useEffect } from 'react';
import ClipboardIcon from './icons/ClipboardIcon';
import CheckIcon from './icons/CheckIcon';

interface PromptOutputProps {
  value: string;
  isLoading: boolean;
}

const PromptOutput: React.FC<PromptOutputProps> = ({ value, isLoading }) => {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (isCopied) {
      const timer = setTimeout(() => {
        setIsCopied(false);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isCopied]);

  const handleCopy = () => {
    if (value) {
      navigator.clipboard.writeText(value);
      setIsCopied(true);
    }
  };

  return (
    <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700 shadow-lg backdrop-blur-sm relative">
      <label htmlFor="output-prompt" className="block text-lg font-semibold mb-3 text-gray-300">
        Enhanced Prompt
      </label>
      <textarea
        id="output-prompt"
        value={isLoading ? 'Generating your professional prompt...' : value}
        readOnly
        placeholder="Your professionally engineered prompt will appear here..."
        className={`w-full h-64 bg-gray-900 border border-gray-600 rounded-md p-4 text-gray-200 transition duration-200 resize-none placeholder-gray-500 ${isLoading ? 'animate-pulse' : ''}`}
      />
      {value && !isLoading && (
         <button
          onClick={handleCopy}
          className="absolute top-5 right-5 p-2 bg-gray-700/50 rounded-lg text-gray-400 hover:text-white hover:bg-gray-600/50 transition duration-200"
          aria-label="Copy to clipboard"
        >
          {isCopied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <ClipboardIcon className="w-5 h-5" />}
        </button>
      )}
    </div>
  );
};

export default PromptOutput;
