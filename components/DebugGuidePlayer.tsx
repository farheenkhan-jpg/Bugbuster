import React, { useState, useEffect } from 'react';
import type { DebugStep } from '../types';
import { ChevronLeftIcon, ChevronRightIcon } from './icons/Icons';

interface DebugGuidePlayerProps {
  steps: DebugStep[];
}

export const DebugGuidePlayer: React.FC<DebugGuidePlayerProps> = ({ steps }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [key, setKey] = useState(0); // Used to re-trigger animations

  useEffect(() => {
    setCurrentStepIndex(0);
  }, [steps]);
  
  const goToNextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
      setKey(prev => prev + 1);
    }
  };

  const goToPreviousStep = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
      setKey(prev => prev + 1);
    }
  };
  
  if (!steps || steps.length === 0) {
    return <div className="text-center text-gray-400 p-8">No guide available.</div>;
  }

  const currentStep = steps[currentStepIndex];

  return (
    <div className="flex flex-col h-full bg-gray-900/50 rounded-lg">
      {/* Player Content */}
      <div key={key} className="flex-grow p-4 overflow-y-auto animate-[fadeIn_0.5s_ease-in-out]">
        <h3 className="text-lg font-bold text-white mb-3">{currentStep.title}</h3>
        
        <div className="prose prose-sm prose-invert max-w-none mb-4" dangerouslySetInnerHTML={{ __html: currentStep.explanation?.replace(/\n/g, '<br />') || '' }} />

        {currentStep.code && (
          <div>
            <h4 className="text-xs uppercase font-semibold text-gray-400 mb-2">Code Snippet</h4>
            <pre className="bg-gray-900 p-3 rounded-md text-xs text-gray-300 whitespace-pre-wrap font-mono border border-gray-700">{currentStep.code}</pre>
          </div>
        )}
      </div>

      {/* Player Controls */}
      <div className="flex items-center justify-between p-3 bg-gray-700/50 rounded-b-lg border-t border-teal-900/50 flex-shrink-0">
        <button
          onClick={goToPreviousStep}
          disabled={currentStepIndex === 0}
          className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-500 transition-colors duration-300 disabled:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          <ChevronLeftIcon className="w-5 h-5 mr-1" />
          Prev
        </button>
        <div className="text-sm text-gray-300">
          Step <span className="font-bold">{currentStepIndex + 1}</span> / <span className="font-bold">{steps.length}</span>
        </div>
        <button
          onClick={goToNextStep}
          disabled={currentStepIndex === steps.length - 1}
          className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-500 transition-colors duration-300 disabled:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          Next
          <ChevronRightIcon className="w-5 h-5 ml-1" />
        </button>
      </div>
    </div>
  );
};

// Add this to your CSS or a style tag in index.html if you don't have a global CSS file.
const styles = `
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
`;
const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);
