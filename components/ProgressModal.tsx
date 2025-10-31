import React from 'react';
import type { ProgressData } from '../types';
import { TrendingUpIcon, CheckCircleIcon, BookOpenIcon } from './icons/Icons';

interface ProgressModalProps {
  progressData: ProgressData;
  onClose: () => void;
}

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700 flex items-center">
        <div className="p-3 rounded-full bg-gray-700 mr-4">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-400">{title}</p>
            <p className="text-2xl font-bold text-white">{value}</p>
        </div>
    </div>
);

export const ProgressModal: React.FC<ProgressModalProps> = ({ progressData, onClose }) => {
  const { errorsFixed, conceptsLearned, codingStreaks } = progressData;
  
  return (
    <div 
      className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 text-gray-200 rounded-lg shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col border border-purple-900/50"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-purple-900/50">
          <h2 className="text-xl font-bold text-purple-400 flex items-center"><TrendingUpIcon className="w-6 h-6 mr-3"/>Your Progress</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl leading-none">&times;</button>
        </div>
        <div className="p-6 overflow-y-auto space-y-6">
            <div>
                <h3 className="text-lg font-semibold text-white mb-3">Statistics</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <StatCard 
                        title="Total Errors Fixed" 
                        value={errorsFixed}
                        icon={<CheckCircleIcon className="w-6 h-6 text-green-400" />}
                    />
                    <StatCard 
                        title="Concepts Learned" 
                        value={conceptsLearned.length}
                        icon={<BookOpenIcon className="w-6 h-6 text-blue-400" />}
                    />
                     <StatCard 
                        title="Current Streak" 
                        value={`${codingStreaks.currentStreak} Day(s)`}
                        icon={<span className="text-2xl">🔥</span>}
                    />
                    <StatCard 
                        title="Longest Streak" 
                        value={`${codingStreaks.longestStreak} Day(s)`}
                        icon={<span className="text-2xl">🏆</span>}
                    />
                </div>
            </div>

            <div>
                <h3 className="text-lg font-semibold text-white mb-3">Concepts You've Learned</h3>
                <div className="bg-gray-900/50 p-4 rounded-lg border border-gray-700">
                    {conceptsLearned.length > 0 ? (
                        <div className="flex flex-wrap gap-2">
                            {conceptsLearned.map((concept, index) => (
                                <span key={index} className="px-3 py-1 bg-blue-600/30 text-blue-300 text-sm rounded-full">
                                    {concept}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <p className="text-gray-400 text-center">Start learning by clicking "Learn More" on any error report!</p>
                    )}
                </div>
            </div>

        </div>
        <div className="p-4 border-t border-purple-900/50 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-500 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};