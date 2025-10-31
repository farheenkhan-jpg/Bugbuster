import React from 'react';
import { CpuIcon } from './icons/Icons';

interface ConceptModalProps {
  title: string;
  content: string | null;
  isLoading: boolean;
  onClose: () => void;
}

export const ConceptModal: React.FC<ConceptModalProps> = ({ title, content, isLoading, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 text-gray-200 rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col border border-blue-900/50"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-blue-900/50">
          <h2 className="text-xl font-bold text-blue-400">Learn About: {title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
        </div>
        <div className="p-6 overflow-y-auto">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center h-48">
              <CpuIcon className="w-12 h-12 text-blue-500 animate-pulse mb-4" />
              <p className="text-gray-400">Generating explanation...</p>
            </div>
          ) : (
            <pre className="whitespace-pre-wrap font-sans text-gray-300 leading-relaxed">{content}</pre>
          )}
        </div>
        <div className="p-4 border-t border-blue-900/50 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-500 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
