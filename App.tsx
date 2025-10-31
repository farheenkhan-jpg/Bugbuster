import React, { useState, useCallback, useEffect } from 'react';
import { CodeEditor } from './components/CodeEditor';
import { OutputPanel } from './components/OutputPanel';
import { HelpModal } from './components/HelpModal';
import { ConceptModal } from './components/ConceptModal';
import { MentorModal } from './components/MentorModal';
import { VideoGuideModal } from './components/DebugGuideModal';
import { IdeaModal } from './components/IdeaModal';
import { ProgressModal } from './components/ProgressModal';
import { HistoryModal } from './components/HistoryModal';
import { HistoryIcon } from './components/icons/Icons';
import { analyzeAndFixCode, explainCodeStream, generateFlowchart, explainConcept, getMentorAdviceStream, runUnitTests, findEducationalVideos, generateCodeFromIdea, executeCode } from './services/geminiService';
import type { Language, DebugResult, ExplanationResult, Suggestion, Personality, TestResult, VideoSuggestion, ProgressData, HistoryEntry } from './types';

const App: React.FC = () => {
  const [code, setCode] = useState<string>(`// Welcome to the AI Code Debugger!
// Paste your code here and choose a language.

function greet(name) {
  console.log("Hello, " + name)
}`);
  const [testCode, setTestCode] = useState<string>(`// Write your unit tests here.
// For example, using Jest for JavaScript:
/*
describe('greet', () => {
  it('should log "Hello, World" to the console', () => {
    // This is a conceptual test. The AI will simulate the environment.
    // You don't need to set up a full test runner.
    const expected = 'Hello, World';
    const name = 'World';
    // Imagine console.log is captured
    const result = \`Hello, \${name}\`;
    expect(result).toBe(expected);
  });
});
*/
`);
  const [language, setLanguage] = useState<Language>('auto');
  const [debugResult, setDebugResult] = useState<DebugResult | null>(null);
  const [explanation, setExplanation] = useState<ExplanationResult | null>(null);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [fixedCode, setFixedCode] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'debug' | 'explanation' | 'suggestions' | 'fixed' | 'flowchart' | 'tests' | 'output'>('debug');
  const [activeEditorTab, setActiveEditorTab] = useState<'code' | 'tests'>('code');
  
  const [isHelpModalOpen, setIsHelpModalOpen] = useState<boolean>(false);
  
  // New state for features
  const [personality, setPersonality] = useState<Personality>('Professor');
  const [flowchartData, setFlowchartData] = useState<string | null>(null);
  const [isConceptModalOpen, setIsConceptModalOpen] = useState<boolean>(false);
  const [conceptToExplain, setConceptToExplain] = useState<string>('');
  const [conceptExplanation, setConceptExplanation] = useState<string | null>(null);
  const [isConceptLoading, setIsConceptLoading] = useState<boolean>(false);
  
  // Mentor Mode State
  const [isMentorModalOpen, setIsMentorModalOpen] = useState<boolean>(false);
  const [mentorAdvice, setMentorAdvice] = useState<string>('');
  const [isMentorLoading, setIsMentorLoading] = useState<boolean>(false);

  // Test State
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [isTesting, setIsTesting] = useState<boolean>(false);

  // Video Guide State
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [videoSuggestions, setVideoSuggestions] = useState<VideoSuggestion[]>([]);
  const [isVideoLoading, setIsVideoLoading] = useState(false);

  // Idea to Code State
  const [isIdeaModalOpen, setIsIdeaModalOpen] = useState(false);
  const [isIdeaLoading, setIsIdeaLoading] = useState(false);

  // Execution State
  const [codeOutput, setCodeOutput] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState<boolean>(false);

  // Progress Tracker State
  const [isProgressModalOpen, setIsProgressModalOpen] = useState<boolean>(false);
  const [progressData, setProgressData] = useState<ProgressData | null>(null);

  // History State
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState<boolean>(false);

  useEffect(() => {
    // The mermaid script is loaded globally in index.html
    if (window.mermaid) {
      window.mermaid.initialize({
        startOnLoad: false,
        theme: 'dark',
        themeVariables: {
          background: '#1f2937', // bg-gray-800
          primaryColor: '#374151', // bg-gray-700
          primaryTextColor: '#d1d5db', // text-gray-300
          lineColor: '#4b5563', // border-gray-600
          nodeBorder: '#3b82f6', // border-blue-500
        },
      });
    }

    // Load history from localStorage
    const savedHistory = localStorage.getItem('codeDebuggerHistory');
    if (savedHistory) {
      setHistory(JSON.parse(savedHistory));
    }

    // Load progress data from localStorage
    const savedData = localStorage.getItem('progressData');
    let data: ProgressData;
    if (savedData) {
      data = JSON.parse(savedData);
    } else {
      data = {
        errorsFixed: 0,
        conceptsLearned: [],
        codingStreaks: { currentStreak: 0, longestStreak: 0, lastSessionDate: '' }
      };
    }
    
    // Update streak
    const today = new Date().toISOString().split('T')[0];
    const lastSession = data.codingStreaks.lastSessionDate;

    if (lastSession && lastSession !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];

        if (lastSession === yesterdayStr) {
            data.codingStreaks.currentStreak += 1; // Continued streak
        } else {
            data.codingStreaks.currentStreak = 1; // Broken streak, start new one today
        }
    } else if (!lastSession) {
        data.codingStreaks.currentStreak = 1; // First session
    }
    
    data.codingStreaks.lastSessionDate = today;
    if (data.codingStreaks.currentStreak > data.codingStreaks.longestStreak) {
        data.codingStreaks.longestStreak = data.codingStreaks.currentStreak;
    }
    
    setProgressData(data);
    localStorage.setItem('progressData', JSON.stringify(data));
  }, []);

  const updateProgress = useCallback((updater: (prev: ProgressData) => Partial<ProgressData>) => {
    setProgressData(prevData => {
        if (!prevData) return null;
        const updates = updater(prevData);
        const newData: ProgressData = {
            ...prevData,
            ...updates,
            codingStreaks: {
                ...prevData.codingStreaks,
                ...updates.codingStreaks,
            },
        };
        localStorage.setItem('progressData', JSON.stringify(newData));
        return newData;
    });
  }, []);

  const saveToHistory = useCallback((entryData: Omit<HistoryEntry, 'id' | 'date'>) => {
      setHistory(prevHistory => {
          const newEntry: HistoryEntry = {
              id: Date.now(),
              date: new Date().toISOString(),
              ...entryData,
          };
          // Limit history to 20 entries to avoid filling up localStorage
          const updatedHistory = [newEntry, ...prevHistory].slice(0, 20);
          localStorage.setItem('codeDebuggerHistory', JSON.stringify(updatedHistory));
          return updatedHistory;
      });
  }, []);

  const handleRestoreFromHistory = useCallback((id: number) => {
      const entryToRestore = history.find(entry => entry.id === id);
      if (entryToRestore) {
          setCode(entryToRestore.code);
          setTestCode(entryToRestore.testCode);
          setLanguage(entryToRestore.language);
          setPersonality(entryToRestore.personality);
          setDebugResult(entryToRestore.debugResult);
          setExplanation(entryToRestore.explanation);
          setSuggestions(entryToRestore.suggestions);
          setFixedCode(entryToRestore.fixedCode);
          setFlowchartData(entryToRestore.flowchartData);
          setTestResult(entryToRestore.testResult);
          setCodeOutput(entryToRestore.codeOutput);

          // Determine active tab based on restored data
          if (entryToRestore.codeOutput) setActiveTab('output');
          else if (entryToRestore.fixedCode) setActiveTab('fixed');
          else if (entryToRestore.debugResult) setActiveTab('debug');
          else if (entryToRestore.testResult) setActiveTab('tests');
          else if (entryToRestore.explanation) setActiveTab('explanation');
          else if (entryToRestore.suggestions.length > 0) setActiveTab('suggestions');
          else if (entryToRestore.flowchartData) setActiveTab('flowchart');
          
          setIsHistoryModalOpen(false);
      }
  }, [history]);

  const handleClearHistory = useCallback(() => {
      setHistory([]);
      localStorage.removeItem('codeDebuggerHistory');
  }, []);

  const clearOutputState = useCallback(() => {
    setError(null);
    setDebugResult(null);
    setExplanation(null);
    setSuggestions([]);
    setFixedCode(null);
    setFlowchartData(null);
    setTestResult(null);
    setCodeOutput(null);
  }, []);

  const handleAnalyzeAndFix = useCallback(async () => {
    if (!code) return;
    setIsLoading(true);
    clearOutputState();

    try {
      const result = await analyzeAndFixCode(code, language, personality);
      const newDebugResult = { hasErrors: result.hasErrors, errors: result.errors };
      setDebugResult(newDebugResult);
      setSuggestions(result.suggestions);
      setFixedCode(result.fixedCode);
      
      saveToHistory({
          code, testCode, language, personality,
          debugResult: newDebugResult,
          explanation: null, suggestions: result.suggestions, fixedCode: result.fixedCode,
          flowchartData: null, testResult: null, codeOutput: null,
      });

      if (result.hasErrors && result.errors.length > 0) {
        updateProgress(prev => ({ errorsFixed: prev.errorsFixed + result.errors.length }));
      }

      if (result.fixedCode && result.fixedCode.trim() !== code.trim()) {
        setActiveTab('fixed');
      } else if (result.hasErrors) {
        setActiveTab('debug');
      } else if (result.suggestions.length > 0) {
        setActiveTab('suggestions');
      } else {
        setActiveTab('debug');
      }
      
    } catch (err) {
      setError('Failed to analyze code. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [code, testCode, language, personality, clearOutputState, updateProgress, saveToHistory]);

  const handleExplain = useCallback(async () => {
    if (!code) return;
    setIsLoading(true);
    clearOutputState();
    setExplanation({ text: '' });
    setActiveTab('explanation');
    
    let finalExplanation = '';
    try {
      const stream = await explainCodeStream(code, language, personality);
      for await (const chunk of stream) {
        const textChunk = chunk.text;
        finalExplanation += textChunk;
        setExplanation(prev => ({ text: (prev?.text || '') + textChunk }));
      }
       saveToHistory({
          code, testCode, language, personality,
          debugResult: null, explanation: { text: finalExplanation }, suggestions: [], fixedCode: null,
          flowchartData: null, testResult: null, codeOutput: null,
      });
    } catch (err) {
      setError('Failed to explain code. Please check your API key and try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [code, testCode, language, personality, clearOutputState, saveToHistory]);

  const handleVisualize = useCallback(async () => {
    if (!code) return;
    setIsLoading(true);
    clearOutputState();
    setActiveTab('flowchart');

    try {
        const result = await generateFlowchart(code, language);
        setFlowchartData(result);
        saveToHistory({
            code, testCode, language, personality,
            debugResult: null, explanation: null, suggestions: [], fixedCode: null,
            flowchartData: result, testResult: null, codeOutput: null,
        });
    } catch (err) {
        setError('Failed to generate flowchart. The AI might not have understood the code logic.');
        console.error(err);
    } finally {
        setIsLoading(false);
    }
  }, [code, testCode, language, personality, clearOutputState, saveToHistory]);
  
  const handleRunTests = useCallback(async () => {
    if (!code || !testCode) return;
    setIsTesting(true);
    clearOutputState();
    setActiveTab('tests');

    try {
        const result = await runUnitTests(code, testCode, language);
        setTestResult(result);
        saveToHistory({
            code, testCode, language, personality,
            debugResult: null, explanation: null, suggestions: [], fixedCode: null,
            flowchartData: null, testResult: result, codeOutput: null,
        });
    } catch (err) {
        setError('Failed to run tests. Please check your code, tests, and API key.');
        console.error(err);
    } finally {
        setIsTesting(false);
    }
  }, [code, testCode, language, personality, clearOutputState, saveToHistory]);

  const handleExecuteCode = useCallback(async () => {
    if (!code) return;
    setIsExecuting(true);
    clearOutputState();
    setActiveTab('output');
    try {
      const result = await executeCode(code, language);
      setCodeOutput(result);
       saveToHistory({
          code, testCode, language, personality,
          debugResult: null, explanation: null, suggestions: [], fixedCode: null,
          flowchartData: null, testResult: null, codeOutput: result,
      });
    } catch (err) {
      setError('Failed to execute code. The AI may have encountered an issue.');
      console.error(err);
    } finally {
      setIsExecuting(false);
    }
  }, [code, testCode, language, personality, clearOutputState, saveToHistory]);

  const handleLearnMore = useCallback(async (concept: string) => {
    setConceptToExplain(concept);
    setIsConceptModalOpen(true);
    setIsConceptLoading(true);
    setConceptExplanation(null);
    try {
        const result = await explainConcept(concept, language, personality);
        setConceptExplanation(result);
        updateProgress(prev => {
          if (!prev.conceptsLearned.includes(concept)) {
            return { conceptsLearned: [...prev.conceptsLearned, concept] };
          }
          return {};
        });
    } catch (err) {
        setConceptExplanation('Sorry, I was unable to generate an explanation for this concept.');
        console.error(err);
    } finally {
        setIsConceptLoading(false);
    }
  }, [language, personality, updateProgress]);
  
  const handleAskMentor = useCallback(async () => {
    if (!code) return;
    setIsMentorModalOpen(true);
    setIsMentorLoading(true);
    setMentorAdvice('');
    try {
      const stream = await getMentorAdviceStream(code, language, personality);
      for await (const chunk of stream) {
        setMentorAdvice(prev => prev + chunk.text);
      }
    } catch (err) {
      setMentorAdvice('Sorry, I was unable to connect with a mentor at this time. Please try again later.');
      console.error(err);
    } finally {
      setIsMentorLoading(false);
    }
  }, [code, language, personality]);

  const handleFindVideos = useCallback(async () => {
    if (!code) return;
    setIsVideoModalOpen(true);
    setIsVideoLoading(true);
    setVideoSuggestions([]);
    try {
      const result = await findEducationalVideos(code, language, personality);
      setVideoSuggestions(result);
    } catch (err) {
      setVideoSuggestions([{
        title: "Error Finding Videos",
        description: "Sorry, I was unable to find relevant videos. The AI may have encountered an issue. Please try again later.",
        searchQuery: ""
      }]);
      console.error(err);
    } finally {
      setIsVideoLoading(false);
    }
  }, [code, language, personality]);

  const handleIdeaToCode = useCallback(async (idea: string) => {
    if (!idea) return;
    setIsIdeaLoading(true);
    clearOutputState();
    try {
      const result = await generateCodeFromIdea(idea, language);
      setCode(result.code);
      setExplanation({ text: result.explanation });
      setActiveEditorTab('code');
      setActiveTab('explanation');
      setIsIdeaModalOpen(false);
    } catch(err) {
      setError('Sorry, I was unable to generate code from your idea. Please try again.');
      console.error(err);
    } finally {
      setIsIdeaLoading(false);
    }
  }, [language, clearOutputState]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans flex flex-col">
      <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-10 p-4 border-b border-blue-900/50 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">Code Debugger & Explainer</h1>
            <p className="text-sm text-blue-400">Debug. Explain. Visualize. Create. — Your AI Coding Partner.</p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsHistoryModalOpen(true)}
              className="px-4 py-2 bg-gray-600/50 text-white rounded-md hover:bg-gray-600 transition-colors duration-300 flex items-center gap-2"
            >
              <HistoryIcon className="w-5 h-5" />
              History
            </button>
            <button
              onClick={() => setIsHelpModalOpen(true)}
              className="px-4 py-2 bg-blue-600/50 text-white rounded-md hover:bg-blue-600 transition-colors duration-300"
            >
              Help/Docs
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-4 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        <CodeEditor
          code={code}
          setCode={setCode}
          testCode={testCode}
          setTestCode={setTestCode}
          language={language}
          setLanguage={setLanguage}
          personality={personality}
          setPersonality={setPersonality}
          activeEditorTab={activeEditorTab}
          setActiveEditorTab={setActiveEditorTab}
          onOpenProgressModal={() => setIsProgressModalOpen(true)}
          onAnalyzeAndFix={handleAnalyzeAndFix}
          onExplain={handleExplain}
          onVisualize={handleVisualize}
          onAskMentor={handleAskMentor}
          onRunTests={handleRunTests}
          onExecuteCode={handleExecuteCode}
          onFindVideos={handleFindVideos}
          onOpenIdeaModal={() => setIsIdeaModalOpen(true)}
          isLoading={isLoading}
          isMentorLoading={isMentorLoading}
          isTesting={isTesting}
          isVideoLoading={isVideoLoading}
          isExecuting={isExecuting}
        />
        <OutputPanel
          debugResult={debugResult}
          explanation={explanation}
          suggestions={suggestions}
          fixedCode={fixedCode}
          flowchartData={flowchartData}
          testResult={testResult}
          codeOutput={codeOutput}
          originalCode={code}
          isLoading={isLoading || isTesting || isVideoLoading || isMentorLoading || isExecuting}
          error={error}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onLearnMore={handleLearnMore}
        />
      </main>
      
      {isHelpModalOpen && <HelpModal onClose={() => setIsHelpModalOpen(false)} />}
      {isConceptModalOpen && (
        <ConceptModal
            title={conceptToExplain}
            content={conceptExplanation}
            isLoading={isConceptLoading}
            onClose={() => setIsConceptModalOpen(false)}
        />
      )}
      {isMentorModalOpen && (
        <MentorModal
            content={mentorAdvice}
            isLoading={isMentorLoading}
            onClose={() => setIsMentorModalOpen(false)}
        />
      )}
      {isVideoModalOpen && (
        <VideoGuideModal
          videos={videoSuggestions}
          isLoading={isVideoLoading}
          onClose={() => setIsVideoModalOpen(false)}
        />
      )}
      {isIdeaModalOpen && (
        <IdeaModal
          onClose={() => setIsIdeaModalOpen(false)}
          onGenerate={handleIdeaToCode}
          isLoading={isIdeaLoading}
        />
      )}
      {isProgressModalOpen && progressData && (
        <ProgressModal
          progressData={progressData}
          onClose={() => setIsProgressModalOpen(false)}
        />
      )}
      {isHistoryModalOpen && (
        <HistoryModal
          history={history}
          onClose={() => setIsHistoryModalOpen(false)}
          onRestore={handleRestoreFromHistory}
          onClear={handleClearHistory}
        />
      )}
    </div>
  );
};

export default App;
