
import React, { useState } from 'react';
import ClipboardIcon from './icons/ClipboardIcon';
import CheckIcon from './icons/CheckIcon';
import { Generation } from '../App';

interface RecentGenerationsProps {
  generations: Generation[];
}

const RecentGenerations: React.FC<RecentGenerationsProps> = ({ generations }) => {
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);

  const handleCopy = (prompt: string) => {
    navigator.clipboard.writeText(prompt);
    setCopiedPrompt(prompt);
    setTimeout(() => setCopiedPrompt(null), 2000);
  };

  return (
    <div className="mt-12">
      <h2 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">
        Recent Generations
      </h2>
      {generations.length === 0 ? (
        <div className="text-center text-gray-500 bg-gray-800/20 p-8 rounded-xl border border-gray-700/50">
          <p>Your recently generated images and prompts will appear here.</p>
          <p className="text-sm mt-2">Go to the "Image to Prompt" tab to get started!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {generations.map((gen, index) => (
            <div
              key={index}
              className="group relative rounded-2xl overflow-hidden shadow-lg aspect-[3/4]"
            >
              <img src={`data:${gen.image.mimeType};base64,${gen.image.data}`} alt={`Generated image ${index + 1}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 p-5 text-white w-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/80 to-transparent pt-16">
                <p className="text-xs text-gray-300 h-24 overflow-y-auto" style={{ scrollbarWidth: 'thin', scrollbarColor: '#4B5563 #1F2937' }}>
                  {gen.prompt}
                </p>
                <div className="flex items-center justify-end mt-3">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy(gen.prompt);
                    }}
                    className="flex items-center gap-2 text-xs bg-white/20 hover:bg-white/30 backdrop-blur-sm px-3 py-2 rounded-lg transition-colors"
                    aria-label="Copy prompt"
                  >
                    {copiedPrompt === gen.prompt ? <CheckIcon className="w-4 h-4 text-green-400" /> : <ClipboardIcon className="w-4 h-4" />}
                    {copiedPrompt === gen.prompt ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentGenerations;
