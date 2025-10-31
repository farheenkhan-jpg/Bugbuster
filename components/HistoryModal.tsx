import React from 'react';
import type { HistoryEntry } from '../types';
import { HistoryIcon } from './icons/Icons';

interface HistoryModalProps {
  history: HistoryEntry[];
  onClose: () => void;
  onRestore: (id: number) => void;
  onClear: () => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({ history, onClose, onRestore, onClear }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 text-gray-200 rounded-lg shadow-2xl w-full max-w-3xl max-h-[80vh] flex flex-col border border-blue-900/50"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-blue-900/50">
          <h2 className="text-xl font-bold text-blue-400 flex items-center"><HistoryIcon className="w-6 h-6 mr-3"/>Session History</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
        </div>
        <div className="p-6 overflow-y-auto space-y-4 flex-grow min-h-0">
          {history.length > 0 ? (
            history.map((entry) => (
              <div key={entry.id} className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-grow overflow-hidden">
                    <p className="text-xs text-gray-400">{new Date(entry.date).toLocaleString()}</p>
                    <pre className="text-sm font-mono text-gray-300 whitespace-pre-wrap truncate mt-2">{entry.code}</pre>
                  </div>
                  <button 
                    onClick={() => onRestore(entry.id)}
                    className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-500 transition-colors flex-shrink-0"
                  >
                    Restore
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center">
                <HistoryIcon className="w-16 h-16 text-gray-500 mb-4" />
                <h3 className="text-xl font-semibold">No History Yet</h3>
                <p className="text-gray-400 mt-2">Your past sessions will be saved here automatically.</p>
            </div>
          )}
        </div>
        <div className="p-4 border-t border-blue-900/50 flex justify-between items-center">
          <button
            onClick={onClear}
            disabled={history.length === 0}
            className="px-4 py-2 bg-red-600/80 text-white text-sm rounded-md hover:bg-red-600 transition-colors disabled:bg-red-800/50 disabled:cursor-not-allowed"
          >
            Clear History
          </button>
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
