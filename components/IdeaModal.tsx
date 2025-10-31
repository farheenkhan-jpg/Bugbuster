import React, { useState } from 'react';
import { BrainCircuitIcon, CpuIcon } from './icons/Icons';

interface IdeaModalProps {
  onClose: () => void;
  onGenerate: (idea: string) => void;
  isLoading: boolean;
}

export const IdeaModal: React.FC<IdeaModalProps> = ({ onClose, onGenerate, isLoading }) => {
  const [idea, setIdea] = useState('');

  const handleGenerate = () => {
    if (idea.trim()) {
      onGenerate(idea);
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 text-gray-200 rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col border border-amber-900/50"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-amber-900/50">
          <h2 className="text-xl font-bold text-amber-400 flex items-center"><BrainCircuitIcon className="w-6 h-6 mr-3"/>Idea to Code</h2>
          <button onClick={onClose} disabled={isLoading} className="text-gray-400 hover:text-white text-2xl leading-none disabled:opacity-50">&times;</button>
        </div>
        <div className="p-6 flex-grow flex flex-col">
          <label htmlFor="idea-textarea" className="mb-2 text-gray-300">
            Describe the code you want to create in plain English:
          </label>
          <textarea
            id="idea-textarea"
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            className="w-full flex-grow p-3 bg-gray-900/70 text-gray-200 rounded-md resize-none outline-none font-sans text-sm leading-relaxed border border-gray-600 focus:ring-2 focus:ring-amber-500"
            placeholder="For example: 'Create a JavaScript function that takes an array of numbers and returns a new array with only the even numbers.'"
            spellCheck="false"
            disabled={isLoading}
          />
        </div>
        <div className="p-4 border-t border-amber-900/50 flex justify-end items-center gap-4">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-500 transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={handleGenerate}
            disabled={isLoading || !idea.trim()}
            className="px-6 py-2 bg-amber-600 text-white rounded-md font-bold transition-all duration-300 disabled:bg-amber-800 disabled:cursor-not-allowed disabled:shadow-none hover:bg-amber-500 flex items-center justify-center w-40"
          >
            {isLoading ? (
              <>
                <CpuIcon className="w-5 h-5 mr-2 animate-pulse" />
                Generating...
              </>
            ) : 'Generate Code'}
          </button>
        </div>
      </div>
    </div>
  );
};
