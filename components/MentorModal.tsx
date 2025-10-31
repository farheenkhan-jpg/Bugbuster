import React from 'react';
import { CpuIcon, MentorIcon } from './icons/Icons';

interface MentorModalProps {
  content: string;
  isLoading: boolean;
  onClose: () => void;
}

export const MentorModal: React.FC<MentorModalProps> = ({ content, isLoading, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 text-gray-200 rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col border border-green-900/50"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-green-900/50">
          <h2 className="text-xl font-bold text-green-400 flex items-center"><MentorIcon className="w-6 h-6 mr-3"/>Mentor's Advice</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
        </div>
        <div className="p-6 overflow-y-auto">
          {isLoading && !content ? (
            <div className="flex flex-col items-center justify-center h-48">
              <CpuIcon className="w-12 h-12 text-green-500 animate-pulse mb-4" />
              <p className="text-gray-400">Connecting with a mentor...</p>
            </div>
          ) : (
            <div className="prose prose-sm prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: content.replace(/\n/g, '<br />') }} />
          )}
        </div>
        <div className="p-4 border-t border-green-900/50 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-500 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
