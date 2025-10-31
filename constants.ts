import type { LanguageOption, PersonalityOption, Language, CodeSnippet } from './types';

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { value: 'auto', label: 'Auto-detect' },
  { value: 'javascript', label: 'JavaScript' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'c', label: 'C' },
  { value: 'cpp', label: 'C++' },
];

export const PERSONALITY_OPTIONS: PersonalityOption[] = [
  { value: 'Professor', label: '🧑‍🏫 Professor', description: 'Explains deeply and formally.' },
  { value: 'Quick Fix', label: '⚡ Quick Fix', description: 'Gives only the solution, concisely.' },
  { value: 'Fun Mode', label: '😂 Fun Mode', description: 'Replies with quirky humor & puns.' },
  { value: 'Beginner', label: '🌱 Beginner', description: 'Patient tutor for new programmers.' },
];

// FIX: Add missing CODE_SNIPPETS constant to resolve import error in SnippetsModal.tsx.
export const CODE_SNIPPETS: { [key in Language]?: CodeSnippet[] } = {
  javascript: [
    {
      title: 'Async/Await Fetch',
      description: 'A basic async function to fetch data from an API.',
      code: `async function fetchData(url) {\n  try {\n    const response = await fetch(url);\n    if (!response.ok) {\n      throw new Error('Network response was not ok');\n    }\n    const data = await response.json();\n    console.log(data);\n  } catch (error) {\n    console.error('Fetch error:', error);\n  }\n}`
    },
    {
      title: 'Array Map',
      description: 'A simple example of using the .map() method on an array.',
      code: `const numbers = [1, 2, 3, 4];\nconst doubled = numbers.map(num => num * 2);\nconsole.log(doubled); // [2, 4, 6, 8]`
    }
  ],
  python: [
    {
      title: 'List Comprehension',
      description: 'A concise way to create lists.',
      code: `squares = [x**2 for x in range(10)]\nprint(squares)`
    },
    {
      title: 'Read a File',
      description: 'Basic file reading with a \`with\` statement.',
      code: `try:\n    with open('file.txt', 'r') as f:\n        content = f.read()\n        print(content)\nexcept FileNotFoundError:\n    print("File not found.")`
    }
  ]
};

export const HELP_CONTENT = {
  title: "Common Programming Errors",
  sections: [
    {
      title: "Syntax Errors",
      content: "These are errors where the code violates the rules of the programming language. Examples include missing semicolons, incorrect keywords, or mismatched parentheses. The compiler or interpreter will usually catch these before the program runs."
    },
    {
      title: "Runtime Errors",
      content: "These errors occur while the program is running. They are not detected by the compiler. Examples include dividing by zero, trying to access a null reference, or an out-of-bounds array index. These often cause the program to crash."
    },
    {
      title: "Logical Errors",
      content: "These are the trickiest errors. The code runs without crashing, but it produces the wrong result. The logic of the program is flawed. For example, using `>` instead of `<` in a comparison, or an off-by-one error in a loop."
    },
    {
      title: "Semantic Errors",
      content: "This is when the code is syntactically correct but doesn't do what the programmer intended. It's a type of logical error where the statements are valid but don't make sense in the given context. For example, `x * y` when you meant `x + y`."
    }
  ]
};
