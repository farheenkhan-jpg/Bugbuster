import React from 'react';
import type { Language, Personality } from '../types';
import { LANGUAGE_OPTIONS, PERSONALITY_OPTIONS } from '../constants';
import { MentorIcon, TestTubeIcon, PlayCircleIcon, BrainCircuitIcon, TrendingUpIcon, TerminalIcon } from './icons/Icons';

interface CodeEditorProps {
  code: string;
  setCode: (code: string) => void;
  testCode: string;
  setTestCode: (code: string) => void;
  language: Language;
  setLanguage: (language: Language) => void;
  personality: Personality;
  setPersonality: (personality: Personality) => void;
  activeEditorTab: 'code' | 'tests';
  setActiveEditorTab: (tab: 'code' | 'tests') => void;
  onOpenProgressModal: () => void;
  onAnalyzeAndFix: () => void;
  onExplain: () => void;
  onVisualize: () => void;
  onAskMentor: () => void;
  onRunTests: () => void;
  onExecuteCode: () => void;
  onFindVideos: () => void;
  onOpenIdeaModal: () => void;
  isLoading: boolean;
  isMentorLoading: boolean;
  isTesting: boolean;
  isVideoLoading: boolean;
  isExecuting: boolean;
}

export const CodeEditor: React.FC<CodeEditorProps> = ({ 
  code, setCode, testCode, setTestCode, language, setLanguage, personality, setPersonality, 
  activeEditorTab, setActiveEditorTab,
  onOpenProgressModal,
  onAnalyzeAndFix, onExplain, onVisualize, onAskMentor, onRunTests, onExecuteCode, onFindVideos, onOpenIdeaModal,
  isLoading, isMentorLoading, isTesting, isVideoLoading, isExecuting
}) => {
  const anyLoading = isLoading || isMentorLoading || isTesting || isVideoLoading || isExecuting;

  return (
    <div className="bg-gray-800 rounded-lg shadow-2xl flex flex-col h-full max-h-[85vh]">
      <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-t-lg border-b border-blue-900/50 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <button 
              onClick={() => setActiveEditorTab('code')}
              className={`px-4 py-1 rounded-md text-sm transition-colors ${activeEditorTab === 'code' ? 'bg-blue-600 text-white' : 'bg-gray-800 hover:bg-gray-700 text-gray-300'}`}
          >
              Code
          </button>
          <button 
              onClick={() => setActiveEditorTab('tests')}
              className={`px-4 py-1 rounded-md text-sm transition-colors ${activeEditorTab === 'tests' ? 'bg-indigo-600 text-white' : 'bg-gray-800 hover:bg-gray-700 text-gray-300'}`}
          >
              Tests
          </button>
        </div>
        <div className="flex items-center gap-4">
          <select
            value={personality}
            onChange={(e) => setPersonality(e.target.value as Personality)}
            className="bg-gray-800 border border-gray-600 text-white text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block p-2"
            title="Select AI Personality"
          >
            {PERSONALITY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as Language)}
            className="bg-gray-800 border border-gray-600 text-white text-sm rounded-md focus:ring-blue-500 focus:border-blue-500 block p-2"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex-grow p-1">
        {activeEditorTab === 'code' ? (
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-full p-3 bg-transparent text-gray-200 resize-none outline-none font-mono text-sm leading-relaxed"
            placeholder="Paste your code here..."
            spellCheck="false"
          />
        ) : (
          <textarea
            value={testCode}
            onChange={(e) => setTestCode(e.target.value)}
            className="w-full h-full p-3 bg-transparent text-gray-200 resize-none outline-none font-mono text-sm leading-relaxed"
            placeholder="Write your unit tests here..."
            spellCheck="false"
          />
        )}
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-row justify-end items-center p-3 bg-gray-700/50 rounded-b-lg border-t border-blue-900/50 flex-wrap gap-2">
        <button
          onClick={onExecuteCode}
          disabled={anyLoading}
          className="w-full lg:w-auto px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-500 transition-colors duration-300 disabled:bg-gray-700 disabled:cursor-not-allowed flex items-center justify-center text-sm"
        >
          <TerminalIcon className="w-5 h-5 mr-2" />
          {isExecuting ? 'Running...' : 'Output'}
        </button>
        <button
          onClick={onOpenProgressModal}
          className="w-full lg:w-auto px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-500 transition-colors duration-300 flex items-center justify-center text-sm"
        >
          <TrendingUpIcon className="w-5 h-5 mr-2" />
          Progress
        </button>
        <button
          onClick={onOpenIdeaModal}
          disabled={anyLoading}
          className="w-full lg:w-auto px-4 py-2 bg-amber-600 text-white rounded-md hover:bg-amber-500 transition-colors duration-300 disabled:bg-amber-800 disabled:cursor-not-allowed flex items-center justify-center text-sm"
        >
            <BrainCircuitIcon className="w-5 h-5 mr-2" />
            Idea
        </button>
         <button
          onClick={onFindVideos}
          disabled={anyLoading}
          className="w-full lg:w-auto px-4 py-2 bg-teal-600 text-white rounded-md hover:bg-teal-500 transition-colors duration-300 disabled:bg-teal-800 disabled:cursor-not-allowed flex items-center justify-center text-sm"
        >
          <PlayCircleIcon className="w-5 h-5 mr-2" />
          {isVideoLoading ? 'Finding...' : 'Videos'}
        </button>
        <button
          onClick={onAskMentor}
          disabled={anyLoading}
          className="w-full lg:w-auto px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-500 transition-colors duration-300 disabled:bg-green-800 disabled:cursor-not-allowed flex items-center justify-center text-sm"
        >
          <MentorIcon className="w-5 h-5 mr-2" />
          {isMentorLoading ? 'Asking...' : 'Mentor'}
        </button>
        <button
          onClick={onRunTests}
          disabled={anyLoading}
          className="w-full lg:w-auto px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-500 transition-colors duration-300 disabled:bg-indigo-800 disabled:cursor-not-allowed flex items-center justify-center text-sm"
        >
          <TestTubeIcon className="w-5 h-5 mr-2" />
          {isTesting ? 'Running...' : 'Tests'}
        </button>
        <button
          onClick={onVisualize}
          disabled={anyLoading}
          className="w-full lg:w-auto px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-500 transition-colors duration-300 disabled:bg-purple-800 disabled:cursor-not-allowed text-sm"
        >
          Visualize
        </button>
        <button
          onClick={onExplain}
          disabled={anyLoading}
          className="w-full lg:w-auto px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-500 transition-colors duration-300 disabled:bg-gray-700 disabled:cursor-not-allowed text-sm"
        >
          Explain
        </button>
        <button
          onClick={onAnalyzeAndFix}
          disabled={anyLoading}
          className="w-full lg:w-auto px-6 py-2 bg-blue-600 text-white rounded-md font-bold transition-all duration-300 disabled:bg-blue-800 disabled:cursor-not-allowed disabled:shadow-none hover:bg-blue-500 hover:shadow-[0_0_20px_rgba(59,130,246,0.8)] text-sm"
        >
          {isLoading ? (
            <div className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing...
            </div>
          ) : 'Fix My Code'}
        </button>
      </div>
    </div>
  );
};