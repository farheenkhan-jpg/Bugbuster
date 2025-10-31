export type Language = 'auto' | 'python' | 'c' | 'cpp' | 'java' | 'javascript';
export type Personality = 'Professor' | 'Quick Fix' | 'Fun Mode' | 'Beginner';

export interface LanguageOption {
  value: Language;
  label: string;
}

export interface PersonalityOption {
  value: Personality;
  label: string;
  description: string;
}

export interface CodeError {
  line: number | string;
  errorType: string;
  message: string;
}

export interface Suggestion {
  title: string;
  description: string;
}

export interface DebugResult {
  hasErrors: boolean;
  errors: CodeError[];
}

export interface ExplanationResult {
  text: string;
}

export interface AnalyzeAndFixResponse {
  hasErrors: boolean;
  errors: CodeError[];
  suggestions: Suggestion[];
  fixedCode: string;
}

export interface TestResultItem {
  name: string;
  passed: boolean;
  error?: string;
}

export interface TestResult {
  totalTests: number;
  passed: number;
  failed: number;
  results: TestResultItem[];
}

export interface IdeaToCodeResponse {
  code: string;
  explanation: string;
}

export interface VideoSuggestion {
  title: string;
  searchQuery: string;
  description: string;
}

export interface ProgressData {
  errorsFixed: number;
  conceptsLearned: string[];
  codingStreaks: {
    currentStreak: number;
    longestStreak: number;
    lastSessionDate: string;
  };
}

export interface HistoryEntry {
  id: number;
  date: string;
  code: string;
  testCode: string;
  language: Language;
  personality: Personality;
  debugResult: DebugResult | null;
  explanation: ExplanationResult | null;
  suggestions: Suggestion[];
  fixedCode: string | null;
  flowchartData: string | null;
  testResult: TestResult | null;
  codeOutput: string | null;
}

// FIX: Add missing type for CodeSnippet to resolve import error in SnippetsModal.tsx.
export interface CodeSnippet {
  title: string;
  description: string;
  code: string;
}

// FIX: Add missing type for DebugStep to resolve import error in DebugGuidePlayer.tsx.
export interface DebugStep {
  title: string;
  explanation: string;
  code?: string;
}


declare global {
  interface Window {
    mermaid: any;
  }
}
