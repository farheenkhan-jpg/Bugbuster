import React from 'react';
import { CODE_SNIPPETS } from '../constants';
import type { Language, CodeSnippet } from '../types';

interface SnippetsModalProps {
  language: Language;
  onClose: () => void;
  onInsertSnippet: (code: string) => void;
}

export const SnippetsModal: React.FC<SnippetsModalProps> = ({ language, onClose, onInsertSnippet }) => {
  const snippets = CODE_SNIPPETS[language] || [];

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
          <h2 className="text-xl font-bold text-blue-400">Code Snippets for {language.charAt(0).toUpperCase() + language.slice(1)}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
        </div>
        <div className="p-6 overflow-y-auto space-y-4">
          {snippets.length > 0 ? (
            snippets.map((snippet: CodeSnippet, index: number) => (
              <div key={index} className="bg-gray-900/50 p-4 rounded-md border border-gray-700">
                <div className="flex justify-between items-center mb-2">
                  <div>
                    <h3 className="font-semibold text-white">{snippet.title}</h3>
                    <p className="text-sm text-gray-400">{snippet.description}</p>
                  </div>
                  <button 
                    onClick={() => onInsertSnippet(snippet.code)}
                    className="px-3 py-1 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-500 transition-colors"
                  >
                    Insert
                  </button>
                </div>
                <pre className="bg-gray-900 p-2 rounded-md text-xs text-gray-300 whitespace-pre-wrap font-mono">{snippet.code}</pre>
              </div>
            ))
          ) : (
            <p className="text-gray-400 text-center py-8">No snippets available for this language yet.</p>
          )}
        </div>
        <div className="p-4 border-t border-blue-900/50 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-500 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};