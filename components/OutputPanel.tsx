import React from 'react';
import type { DebugResult, ExplanationResult, Suggestion, TestResult } from '../types';
import { CopyIcon, DownloadIcon, AlertTriangleIcon, CheckCircleIcon, LightbulbIcon, CpuIcon, BookOpenIcon } from './icons/Icons';
import { Flowchart } from './Flowchart';

type ActiveTab = 'debug' | 'explanation' | 'suggestions' | 'fixed' | 'flowchart' | 'tests' | 'output';

interface OutputPanelProps {
  debugResult: DebugResult | null;
  explanation: ExplanationResult | null;
  suggestions: Suggestion[];
  fixedCode: string | null;
  flowchartData: string | null;
  testResult: TestResult | null;
  codeOutput: string | null;
  originalCode: string;
  isLoading: boolean;
  error: string | null;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onLearnMore: (concept: string) => void;
}

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 text-sm font-medium transition-colors duration-200 ${
      active ? 'text-blue-400 border-b-2 border-blue-400' : 'text-gray-400 hover:text-white'
    }`}
  >
    {children}
  </button>
);

export const OutputPanel: React.FC<OutputPanelProps> = ({ debugResult, explanation, suggestions, fixedCode, flowchartData, testResult, codeOutput, originalCode, isLoading, error, activeTab, setActiveTab, onLearnMore }) => {
  const handleCopyFixedCode = () => {
    if (fixedCode) {
      navigator.clipboard.writeText(fixedCode);
    }
  };

  const handleDownload = () => {
    let content = `--- AI Code Analysis Report ---\n\n`;
    if (codeOutput) {
        content += `--- PROGRAM OUTPUT ---\n${codeOutput}\n\n`;
    }
    if (debugResult) {
      content += `--- DEBUG REPORT ---\n`;
      if (debugResult.hasErrors) {
        debugResult.errors.forEach(e => {
          content += `Line ${e.line} [${e.errorType}]: ${e.message}\n`;
        });
      } else {
        content += `No errors found.\n`;
      }
      content += `\n`;
    }
    if (testResult) {
        content += `--- TEST REPORT ---\n`;
        content += `Summary: ${testResult.passed}/${testResult.totalTests} tests passed.\n\n`;
        testResult.results.forEach(r => {
            content += `[${r.passed ? 'PASS' : 'FAIL'}] ${r.name}\n`;
            if (!r.passed && r.error) {
                content += `   Error: ${r.error}\n`;
            }
        });
        content += `\n`;
    }
    if (fixedCode) {
        content += `--- ORIGINAL CODE ---\n${originalCode}\n\n`;
        content += `--- FIXED CODE ---\n${fixedCode}\n\n`;
    }
    if (explanation) {
      content += `--- CODE EXPLANATION ---\n${explanation.text}\n\n`;
    }
    if (suggestions.length > 0) {
      content += `--- IMPROVEMENT SUGGESTIONS ---\n`;
      suggestions.forEach(s => {
        content += `[${s.title}]\n${s.description}\n\n`;
      });
    }
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'code_analysis_report.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const renderContent = () => {
    // Show loading spinner only if there's no streaming content yet
    if (isLoading && !explanation?.text && !testResult && !debugResult && !codeOutput) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <CpuIcon className="w-16 h-16 text-blue-500 animate-pulse mb-4" />
          <h3 className="text-xl font-semibold">Analyzing Code...</h3>
          <p className="text-gray-400 mt-2">The AI is thinking. This might take a moment.</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center text-red-400">
          <AlertTriangleIcon className="w-16 h-16 mb-4" />
          <h3 className="text-xl font-semibold">An Error Occurred</h3>
          <p className="text-gray-400 mt-2">{error}</p>
        </div>
      );
    }

    if (!debugResult && !explanation && suggestions.length === 0 && !fixedCode && !flowchartData && !testResult && !codeOutput) {
      return (
        <div className="flex flex-col items-center justify-center h-full p-8 text-center">
          <LightbulbIcon className="w-16 h-16 text-gray-500 mb-4" />
          <h3 className="text-xl font-semibold">Output Panel</h3>
          <p className="text-gray-400 mt-2">Your code analysis will appear here. <br/> Click an action button to start.</p>
        </div>
      );
    }
    
    return (
      <div className="p-4 overflow-y-auto h-full">
        {activeTab === 'output' && codeOutput && (
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Program Output</h3>
            <pre className="bg-gray-900/70 p-4 rounded-md text-sm whitespace-pre-wrap font-mono text-gray-200 border border-gray-700">{codeOutput}</pre>
          </div>
        )}
        {activeTab === 'fixed' && fixedCode && (
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Code Comparison</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-md font-semibold text-red-400/80 mb-2">Original Code</h4>
                <div className="bg-gray-900/70 p-3 rounded-md border border-gray-700 h-full">
                  <pre className="text-sm whitespace-pre-wrap font-mono text-gray-400">{originalCode}</pre>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <h4 className="text-md font-semibold text-green-400/80">Fixed Code</h4>
                  <button onClick={handleCopyFixedCode} title="Copy fixed code" className="p-2 text-gray-400 hover:text-white transition-colors"><CopyIcon className="w-4 h-4"/></button>
                </div>
                <div className="bg-gray-900/70 p-3 rounded-md border border-gray-700 h-full">
                  <pre className="text-sm whitespace-pre-wrap font-mono text-gray-200">{fixedCode}</pre>
                </div>
              </div>
            </div>
          </div>
        )}
        {activeTab === 'debug' && debugResult && (
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Debug Report</h3>
            {debugResult.hasErrors ? (
              <div className="space-y-4">
                {debugResult.errors.map((err, index) => (
                  <div key={index} className="bg-red-900/30 p-4 rounded-md border border-red-500/50">
                    <div className="flex items-start mb-2">
                      <AlertTriangleIcon className="w-5 h-5 text-red-400 mr-2 flex-shrink-0 mt-1" />
                      <div>
                        <p className="font-semibold text-red-400">Line {err.line}: {err.errorType}</p>
                        <p className="text-gray-300 font-mono text-sm mt-1">{err.message}</p>
                      </div>
                    </div>
                    <div className="flex justify-end mt-2">
                      <button onClick={() => onLearnMore(err.errorType)} className="flex items-center text-xs text-blue-300 hover:text-blue-200 bg-blue-900/50 hover:bg-blue-900/80 px-2 py-1 rounded-md transition-colors">
                        <BookOpenIcon className="w-4 h-4 mr-1"/>
                        Learn More
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex items-center bg-green-900/30 p-4 rounded-md border border-green-500/50">
                <CheckCircleIcon className="w-6 h-6 text-green-400 mr-3" />
                <p className="font-semibold text-green-400">No errors found! Your code looks clean.</p>
              </div>
            )}
          </div>
        )}
        {activeTab === 'explanation' && explanation && (
           <div>
            <h3 className="text-lg font-bold text-white mb-4">Code Explanation</h3>
            <div className="prose prose-invert prose-sm max-w-none" dangerouslySetInnerHTML={{ __html: explanation.text.replace(/\n/g, '<br />') }} />
          </div>
        )}
        {activeTab === 'suggestions' && suggestions.length > 0 && (
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Improvement Suggestions</h3>
            <div className="space-y-4">
              {suggestions.map((sug, index) => (
                <div key={index} className="bg-blue-900/30 p-4 rounded-md border border-blue-500/50">
                  <div className="flex items-center mb-2">
                    <LightbulbIcon className="w-5 h-5 text-blue-400 mr-2" />
                    <p className="font-semibold text-blue-400">{sug.title}</p>
                  </div>
                  <pre className="text-gray-300 font-sans text-sm whitespace-pre-wrap">{sug.description}</pre>
                </div>
              ))}
            </div>
          </div>
        )}
        {activeTab === 'flowchart' && flowchartData && (
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Code Flowchart</h3>
            <Flowchart chartData={flowchartData} />
          </div>
        )}
        {activeTab === 'tests' && testResult && (
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Test Results</h3>
            <div className="bg-gray-900/70 p-4 rounded-md border border-gray-700 mb-4">
              <div className="flex justify-around text-center">
                <div>
                  <p className="text-sm text-gray-400">Total Tests</p>
                  <p className="text-2xl font-bold">{testResult.totalTests}</p>
                </div>
                <div>
                  <p className="text-sm text-green-400">Passed</p>
                  <p className="text-2xl font-bold text-green-400">{testResult.passed}</p>
                </div>
                <div>
                  <p className="text-sm text-red-400">Failed</p>
                  <p className="text-2xl font-bold text-red-400">{testResult.failed}</p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              {testResult.results.map((result, index) => (
                <div key={index} className={`p-3 rounded-md border ${result.passed ? 'bg-green-900/20 border-green-500/30' : 'bg-red-900/20 border-red-500/30'}`}>
                  <div className="flex items-center">
                    {result.passed ? <CheckCircleIcon className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" /> : <AlertTriangleIcon className="w-5 h-5 text-red-400 mr-3 flex-shrink-0" />}
                    <p className="font-mono text-sm text-gray-200">{result.name}</p>
                  </div>
                  {!result.passed && result.error && (
                    <pre className="mt-2 ml-8 p-2 bg-gray-900 rounded-md text-xs text-red-300 whitespace-pre-wrap font-mono">{result.error}</pre>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  const hasContent = debugResult || explanation || suggestions.length > 0 || fixedCode || flowchartData || testResult || codeOutput;

  return (
    <div className="bg-gray-800 rounded-lg shadow-2xl flex flex-col h-full max-h-[85vh]">
      <div className="flex justify-between items-center p-3 bg-gray-700/50 rounded-t-lg border-b border-blue-900/50">
        <div className="flex space-x-2 flex-wrap">
          {codeOutput && <TabButton active={activeTab === 'output'} onClick={() => setActiveTab('output')}>Output</TabButton>}
          {fixedCode && <TabButton active={activeTab === 'fixed'} onClick={() => setActiveTab('fixed')}>Fixed Code</TabButton>}
          {debugResult && <TabButton active={activeTab === 'debug'} onClick={() => setActiveTab('debug')}>Debug</TabButton>}
          {testResult && <TabButton active={activeTab === 'tests'} onClick={() => setActiveTab('tests')}>Tests</TabButton>}
          {explanation && <TabButton active={activeTab === 'explanation'} onClick={() => setActiveTab('explanation')}>Explanation</TabButton>}
          {suggestions.length > 0 && <TabButton active={activeTab === 'suggestions'} onClick={() => setActiveTab('suggestions')}>Suggestions</TabButton>}
          {flowchartData && <TabButton active={activeTab === 'flowchart'} onClick={() => setActiveTab('flowchart')}>Flowchart</TabButton>}
        </div>
        {hasContent && (
          <div className="flex space-x-2">
            <button onClick={handleDownload} title="Download Report" className="p-2 text-gray-400 hover:text-white transition-colors"><DownloadIcon className="w-5 h-5"/></button>
          </div>
        )}
      </div>
      <div className="flex-grow min-h-0">
        {renderContent()}
      </div>
    </div>
  );
};