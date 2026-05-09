import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import { Clock, Database, Code2, Play } from 'lucide-react';
import Editor from '@monaco-editor/react';
import { problems } from '../data/mockData';
import { Header } from '../components/Header';
import { DifficultyBadge } from '../components/DifficultyBadge';

export function ProblemSolving() {
  const { id } = useParams();
  const navigate = useNavigate();
  const problem = problems.find((p) => p.id === id);

  const [code, setCode] = useState(`// Write your solution here\n\nfunction solve() {\n    \n}\n\nsolve();`);
  const [language, setLanguage] = useState('cpp');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!problem) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Problem Not Found</h1>
          <button
            onClick={() => navigate('/problems')}
            className="px-6 py-2 bg-[#1E56A0] text-white rounded-md hover:bg-[#1E56A0]/90"
          >
            Back to Problems
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate submission
    setTimeout(() => {
      setIsSubmitting(false);
      navigate('/submissions');
    }, 1500);
  };

  const languageOptions = [
    { value: 'cpp', label: 'C++17', editorLang: 'cpp' },
    { value: 'python', label: 'Python 3', editorLang: 'python' },
    { value: 'java', label: 'Java 11', editorLang: 'java' },
    { value: 'javascript', label: 'JavaScript', editorLang: 'javascript' },
  ];

  const selectedLanguage = languageOptions.find((l) => l.value === language);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Panel - Problem Description */}
        <div className="lg:w-1/2 overflow-y-auto border-b lg:border-b-0 lg:border-r border-border">
          <div className="p-6 max-w-3xl">
            {/* Problem Header */}
            <div className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl font-bold text-muted-foreground">
                  {problem.code}.
                </span>
                <h1 className="text-3xl font-bold">{problem.title}</h1>
              </div>
              <div className="flex items-center gap-4">
                <DifficultyBadge difficulty={problem.difficulty} />
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span aria-label={`Time limit: ${problem.timeLimit}`}>
                    {problem.timeLimit}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Database className="h-4 w-4" aria-hidden="true" />
                  <span aria-label={`Memory limit: ${problem.memoryLimit}`}>
                    {problem.memoryLimit}
                  </span>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="mb-6">
              <div className="flex gap-2 flex-wrap">
                {problem.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-[#1E56A0]/10 text-[#1E56A0] rounded-md text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Problem Description */}
            <section className="mb-6" aria-labelledby="description-heading">
              <h2 id="description-heading" className="text-xl font-bold mb-3">
                Problem Statement
              </h2>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {problem.description}
              </p>
            </section>

            {/* Input Format */}
            <section className="mb-6" aria-labelledby="input-heading">
              <h2 id="input-heading" className="text-xl font-bold mb-3">
                Input Format
              </h2>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {problem.inputFormat}
              </p>
            </section>

            {/* Output Format */}
            <section className="mb-6" aria-labelledby="output-heading">
              <h2 id="output-heading" className="text-xl font-bold mb-3">
                Output Format
              </h2>
              <p className="text-foreground leading-relaxed whitespace-pre-line">
                {problem.outputFormat}
              </p>
            </section>

            {/* Sample Test Case */}
            <section className="mb-6" aria-labelledby="sample-heading">
              <h2 id="sample-heading" className="text-xl font-bold mb-3">
                Sample Test Case
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <div className="text-sm font-medium mb-2 text-muted-foreground">
                    Input
                  </div>
                  <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm">
                    <code>{problem.sampleInput}</code>
                  </pre>
                </div>
                <div>
                  <div className="text-sm font-medium mb-2 text-muted-foreground">
                    Output
                  </div>
                  <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm">
                    <code>{problem.sampleOutput}</code>
                  </pre>
                </div>
              </div>
              {problem.explanation && (
                <div className="mt-4">
                  <div className="text-sm font-medium mb-2 text-muted-foreground">
                    Explanation
                  </div>
                  <p className="text-foreground">{problem.explanation}</p>
                </div>
              )}
            </section>
          </div>
        </div>

        {/* Right Panel - Code Editor */}
        <div className="lg:w-1/2 flex flex-col bg-card">
          {/* Editor Header */}
          <div className="border-b border-border p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Code2 className="h-5 w-5 text-[#1E56A0]" aria-hidden="true" />
                <label htmlFor="language-select" className="font-medium">
                  Language:
                </label>
                <select
                  id="language-select"
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="px-3 py-2 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {languageOptions.map((lang) => (
                    <option key={lang.value} value={lang.value}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="flex items-center gap-2 px-6 py-2 bg-[#10B981] text-white rounded-md hover:bg-[#10B981]/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Submit solution"
              >
                <Play className="h-4 w-4" aria-hidden="true" />
                {isSubmitting ? 'Submitting...' : 'Submit'}
              </button>
            </div>
          </div>

          {/* Code Editor */}
          <div className="flex-1 overflow-hidden">
            <Editor
              height="100%"
              language={selectedLanguage?.editorLang || 'cpp'}
              value={code}
              onChange={(value) => setCode(value || '')}
              theme="vs-light"
              options={{
                fontSize: 14,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                lineNumbers: 'on',
                renderLineHighlight: 'all',
                automaticLayout: true,
                tabSize: 4,
                wordWrap: 'on',
              }}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
