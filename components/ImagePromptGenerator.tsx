
import React, { useState, useCallback, useRef } from 'react';
import { generateImagePrompt } from '../services/geminiService';
import MagicWandIcon from './icons/MagicWandIcon';
import ClipboardIcon from './icons/ClipboardIcon';
import CheckIcon from './icons/CheckIcon';
import ImageIcon from './icons/ImageIcon';
import { Generation } from '../App';

interface ParsedPrompt {
  [key: string]: string;
}

interface ImagePromptGeneratorProps {
  onGenerationComplete: (generation: Generation) => void;
}

const ImagePromptGenerator: React.FC<ImagePromptGeneratorProps> = ({ onGenerationComplete }) => {
  const [imageData, setImageData] = useState<{ data: string; mimeType: string; } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [structuredPrompt, setStructuredPrompt] = useState<ParsedPrompt | null>(null);
  const [fullPrompt, setFullPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const parseResponse = (responseText: string): ParsedPrompt => {
    const parsed: ParsedPrompt = {};
    const lines = responseText.split('\n').filter(line => line.trim() !== '');
    lines.forEach(line => {
      const parts = line.split('**');
      if (parts.length >= 3) {
        const key = parts[1].replace(':', '').trim();
        const value = parts[2].trim();
        if (key && value) {
          parsed[key] = value;
        }
      }
    });
    return parsed;
  };

  const combinePrompt = (parsed: ParsedPrompt): string => {
    return Object.values(parsed).join(', ');
  }

  const handleFileSelect = (file: File | null) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = (reader.result as string)?.split(',')[1];
        if (base64String) {
          setImageData({
            data: base64String,
            mimeType: file.type,
          });
        }
        setError(null);
      };
      reader.onerror = () => {
        setError('Failed to read the image file.');
      };
      reader.readAsDataURL(file);
    } else if (file) {
      setError('Please select a valid image file (e.g., PNG, JPG, WEBP).');
    }
  };


  const handleGenerate = useCallback(async () => {
    if (!imageData) {
      setError('Please upload an image to generate a prompt.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setStructuredPrompt(null);
    setFullPrompt('');

    try {
      const result = await generateImagePrompt(imageData);
      const parsed = parseResponse(result);
      const combined = combinePrompt(parsed);
      setStructuredPrompt(parsed);
      setFullPrompt(combined);
      onGenerationComplete({ image: imageData, prompt: combined });
    } catch (err) {
      setError('Failed to generate image prompt. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [imageData, onGenerationComplete]);

  const handleCopy = () => {
    if (fullPrompt) {
      navigator.clipboard.writeText(fullPrompt);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };
  
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };
  
  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const clearImage = () => {
    setImageData(null);
    setStructuredPrompt(null);
    setFullPrompt('');
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };


  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
      <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50 flex flex-col h-full">
        <h2 className="text-lg font-semibold mb-3 text-gray-300">
          Upload an Image
        </h2>
        
        <div className="flex-grow">
          {imageData ? (
            <div className="relative h-full min-h-[192px] flex items-center justify-center bg-gray-900/50 rounded-md">
              <img src={`data:${imageData.mimeType};base64,${imageData.data}`} alt="Selected preview" className="max-w-full max-h-48 object-contain rounded-md" />
            </div>
          ) : (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={triggerFileInput}
              role="button"
              tabIndex={0}
              aria-label="Image upload area"
              className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${isDragging ? 'border-indigo-500 bg-gray-700/50' : 'border-gray-600 hover:border-gray-500 hover:bg-gray-800/30'}`}
            >
              <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={(e) => handleFileSelect(e.target.files ? e.target.files[0] : null)} />
              <ImageIcon className="w-10 h-10 text-gray-500 mb-3" />
              <p className="text-base font-semibold text-gray-400">Drag & drop or click to upload</p>
              <p className="text-sm text-gray-500">PNG, JPG, GIF, WEBP</p>
            </div>
          )}
        </div>
        
        {error && (
            <p className="text-red-400 text-sm mt-2 text-center h-5">{error}</p>
        )}

        <div className="mt-4 flex flex-col sm:flex-row items-center gap-4">
          <button
            onClick={handleGenerate}
            disabled={isLoading || !imageData}
            className="w-full flex-grow flex items-center justify-center bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-900/50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:scale-100 focus:outline-none focus:ring-4 focus:ring-indigo-500/50"
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Generating...
              </>
            ) : (
              <>
                <MagicWandIcon className="w-5 h-5 mr-2" />
                Generate Image Prompt
              </>
            )}
          </button>
          {imageData && !isLoading && (
            <button
              onClick={clearImage}
              className="w-full sm:w-auto flex-shrink-0 bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-200"
              aria-label="Clear uploaded image"
            >
              Clear Image
            </button>
          )}
        </div>
      </div>

      <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50 min-h-[344px]">
        <div className="flex justify-between items-center mb-3">
            <h2 className="text-lg font-semibold text-gray-300">
                Detailed Image Prompt
            </h2>
            {fullPrompt && !isLoading && (
                <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 text-sm bg-gray-700/50 py-1 px-3 rounded-lg text-gray-400 hover:text-white hover:bg-gray-600/50 transition duration-200"
                    aria-label="Copy full prompt"
                >
                    {isCopied ? <CheckIcon className="w-4 h-4 text-green-400" /> : <ClipboardIcon className="w-4 h-4" />}
                    {isCopied ? 'Copied!' : 'Copy Prompt'}
                </button>
            )}
        </div>
        <div className="w-full h-full bg-gray-900 border border-gray-600 rounded-md p-4 text-gray-200 space-y-3">
          {isLoading && <p className="text-gray-400 animate-pulse">Generating detailed prompt...</p>}
          {!isLoading && !structuredPrompt && <p className="text-gray-500">Your detailed image prompt will appear here...</p>}
          {structuredPrompt && Object.entries(structuredPrompt).map(([key, value]) => (
            <div key={key}>
              <p className="text-sm text-indigo-400 font-semibold">{key}</p>
              <p className="text-gray-300">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ImagePromptGenerator;
