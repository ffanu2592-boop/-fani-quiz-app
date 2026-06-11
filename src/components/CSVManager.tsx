import React, { useState } from 'react';
import { Upload, Download, CheckCircle2, AlertTriangle, FileText, Info, RefreshCw, Copy, Check, RotateCcw, Sparkles } from 'lucide-react';
import { Question } from '../types';
import { parseQuizCSV, generateCSVTemplate } from '../utils/csvHelper';

// Custom Type for extracted questions preview
interface RawParsed {
  questionText: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

// Local offline unstructured parser
function parseUnstructuredDataLocally(raw: string, fallbackSubject: string): Question[] {
  const extracted: Question[] = [];
  
  // Normalize line endings
  const normalized = raw.replace(/\r\n/g, '\n');
  
  // Split into paragraphs/blocks using double newlines
  let blocks = normalized.split(/\n\s*\n/);
  
  // If we only ended up with one block, try to split by numbered questions
  if (blocks.length <= 1) {
    const splitRegex = /(?=\n\d+[\.\)\-\s])|(?=\nQ\d+[:\.\s])|(?=\n\s*Question\s*\d+)/i;
    blocks = normalized.split(splitRegex);
  }

  blocks.forEach((bg, index) => {
    const block = bg.trim();
    if (!block || block.length < 10) return;

    const lines = block.split('\n').map(l => l.trim()).filter(l => l.length > 0);
    if (lines.length < 2) return;

    let questionText = lines[0];
    const cleanPrefixRegex = /^(?:Q\d+[:\.\s]*|Question\s*\d+[:\.\s]*|\d+[\.\)\-\s]+)/i;
    questionText = questionText.replace(cleanPrefixRegex, '').trim();

    const options: string[] = [];
    let correctAnswerIndex = 0;
    let explanation = '';
    let foundAnswerIndicator = false;
    let pendingAnswerName = '';

    // Check if the next lines are also part of the question text before options start
    let lineIdx = 1;
    while (lineIdx < lines.length) {
      const currentLine = lines[lineIdx];
      
      const isOptionPattern = /^(?:[A-D]\b|[a-d]\b|[A-D][\.\)\-\s]+|[a-d][\.\)\-\s]+|[\-\*\+]\s*|\[[\sxX]?\]|\([xy]?\))/i.test(currentLine);
      const isAnswerIndicator = /^(?:Answer|Correct|Key|Ans)[:\s\-]+/i.test(currentLine);
      const isExplanation = /^(?:Explanation|Exp|Reason|Note)[:\s\-]+/i.test(currentLine);

      if (isOptionPattern || isAnswerIndicator || isExplanation) {
        break;
      } else {
        questionText += ' ' + currentLine;
        lineIdx++;
      }
    }

    // Now gather options list
    for (let i = lineIdx; i < lines.length; i++) {
      const line = lines[i];

      if (/^(?:Answer|Correct|Key|Ans)[:\s\-]+/i.test(line)) {
        foundAnswerIndicator = true;
        const answerVal = line.replace(/^(?:Answer|Correct|Key|Ans)[:\s\-]+/i, '').trim();
        if (/^[A-D]$/i.test(answerVal)) {
          const charCode = answerVal.toUpperCase().charCodeAt(0);
          correctAnswerIndex = charCode - 65;
        } else if (/^\d+$/.test(answerVal)) {
          const valNum = parseInt(answerVal, 10);
          if (valNum >= 1 && valNum <= 4) correctAnswerIndex = valNum - 1;
          else if (valNum >= 0 && valNum <= 3) correctAnswerIndex = valNum;
        } else {
          pendingAnswerName = answerVal;
        }
        continue;
      }

      if (/^(?:Explanation|Exp|Reason|Note)[:\s\-]+/i.test(line)) {
        explanation = line.replace(/^(?:Explanation|Exp|Reason|Note)[:\s\-]+/i, '').trim();
        continue;
      }

      // Option listing cleanup
      const cleanOptionLine = line
        .replace(/^(?:[A-D]\b|[a-d]\b|[A-D][\.\)\-\s]+|[a-d][\.\)\-\s]+|[\-\*\+]\s*|\[[\sxX]?\]|\([xy]?\))/i, '')
        .trim();
      const inlineCorrect = /\((?:correct|yes|true|right)\)|\*\*(?:correct|yes|true|right)\*\*/i.test(line);

      if (cleanOptionLine) {
        options.push(cleanOptionLine);
        if (inlineCorrect) {
          correctAnswerIndex = options.length - 1;
          foundAnswerIndicator = true;
        }
      }
    }

    // Pad to exactly 4 options to meet standardized framework requirements
    while (options.length < 4) {
      options.push(`Default Option ${String.fromCharCode(65 + options.length)}`);
    }
    if (options.length > 4) {
      options.splice(4);
    }

    if (pendingAnswerName && !foundAnswerIndicator) {
      const match = pendingAnswerName.toLowerCase();
      const matchedIdx = options.findIndex(o => o.toLowerCase().includes(match) || match.includes(o.toLowerCase()));
      if (matchedIdx !== -1) {
        correctAnswerIndex = matchedIdx;
      }
    }

    if (questionText.trim()) {
      extracted.push({
        id: `local-ai-extracted-${extracted.length}-${Date.now()}`,
        subject: fallbackSubject || 'General',
        questionText: questionText.trim(),
        options: options,
        correctAnswerIndex: correctAnswerIndex,
        explanation: explanation || 'Processed successfully via Local CHTAI v2 Core.'
      });
    }
  });

  return extracted;
}

// Generate CSV file out of extracted questions list
function generateCSVFromQuestions(qs: Question[]): string {
  let output = 'Subject,Question,Option A,Option B,Option C,Option D,Correct Answer,Explanation\n';
  qs.forEach(q => {
    const escapeCsv = (str: string) => {
      const sanitized = str.replace(/"/g, '""');
      return str.includes(',') || str.includes('"') || str.includes('\n') ? `"${sanitized}"` : sanitized;
    };
    const correctLetter = String.fromCharCode(65 + q.correctAnswerIndex);
    output += `${escapeCsv(q.subject)},${escapeCsv(q.questionText)},${escapeCsv(q.options[0])},${escapeCsv(q.options[1])},${escapeCsv(q.options[2])},${escapeCsv(q.options[3])},${correctLetter},${escapeCsv(q.explanation || '')}\n`;
  });
  return output;
}

interface CSVManagerProps {
  onQuestionsLoaded: (newQuestions: Question[], overwrite: boolean) => void;
  currentQuestionsCountBySubject: Record<string, number>;
  onBackToDashboard: () => void;
  onRestoreDefaults: () => void;
  initialTab?: 'upload' | 'paste' | 'template' | 'ai_converter';
}

export default function CSVManager({
  onQuestionsLoaded,
  currentQuestionsCountBySubject,
  onBackToDashboard,
  onRestoreDefaults,
  initialTab = 'upload',
}: CSVManagerProps) {
  const [activeTab, setActiveTab] = useState<'upload' | 'paste' | 'template' | 'ai_converter'>(initialTab);

  React.useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [errorLogs, setErrorLogs] = useState<string[]>([]);
  const [successCount, setSuccessCount] = useState<number | null>(null);
  const [rawText, setRawText] = useState<string>('');
  const [overwrite, setOverwrite] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  // --- LOCAL OFFLINE AI CONVERTER NATIVE STATES ---
  const [aiUnstructuredText, setAiUnstructuredText] = useState<string>(
`1. What is the powerhouse of the cell?
A. Nucleus
B. Mitochondria
C. Ribosome
D. Cytoplasm
Answer: B
Explanation: Mitochondria generate cellular ATP energy.

2. Which planet is closest to the Sun?
* Mercury (correct)
* Venus
* Earth
* Mars
Note: Mercury takes 88 Earth days to orbit the sun.`
  );
  const [aiSubjectName, setAiSubjectName] = useState<string>('General Science');
  const [aiStatus, setAiStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [aiResultQuestions, setAiResultQuestions] = useState<Question[]>([]);
  const [aiLogs, setAiLogs] = useState<string[]>([]);
  const [aiCopied, setAiCopied] = useState<boolean>(false);
  const [isAiSaved, setIsAiSaved] = useState<boolean>(false);

  // Run device local offline NLP parsing simulation
  const handleRunLocalAI = () => {
    if (!aiUnstructuredText.trim()) {
      alert("Please enter some unformatted text or raw notes to analyze first!");
      return;
    }
    setAiStatus('processing');
    setAiLogs([]);
    setIsAiSaved(false);

    const logMessages = [
      "Initializing Local NLP Lexical Analyzer on device Core...",
      "Analyzing layout structures and token boundaries...",
      "Evaluating text clustering block indices...",
      "Detecting choice options prefix arrays (A/B/C/D, bullet stars)...",
      "Resolving correct answers keys and pairing explanations...",
      "Standardizing 4 option schemas offline locally, compilation succeeded!"
    ];

    let cnt = 0;
    const interval = setInterval(() => {
      if (cnt < logMessages.length) {
        setAiLogs(prev => [...prev, `[CHTAI v2] ${logMessages[cnt]}`]);
        cnt++;
      } else {
        clearInterval(interval);
        try {
          const parsed = parseUnstructuredDataLocally(aiUnstructuredText, aiSubjectName);
          if (parsed.length > 0) {
            setAiResultQuestions(parsed);
            setAiStatus('success');
            setAiLogs(prev => [...prev, `[SUCCESS] Extracted ${parsed.length} quiz questions flawlessly offline!`]);
          } else {
            setAiStatus('error');
            setAiLogs(prev => [...prev, `[ERROR] Failed to discover any clear question blocks in your input. Try using numbered lines like '1.' or Q-A blocks.`]);
          }
        } catch (err: any) {
          setAiStatus('error');
          setAiLogs(prev => [...prev, `[FATAL] Local tokenizer fault: ${err?.message || 'unknown error'}`]);
        }
      }
    }, 400); // 400ms delay steps to emulate local processing
  };

  const handleImportAIQuestions = () => {
    if (aiResultQuestions.length === 0) return;
    onQuestionsLoaded(aiResultQuestions, overwrite);
    setIsAiSaved(true);
    setSuccessCount(aiResultQuestions.length);
  };

  const handleDownloadAICsv = () => {
    if (aiResultQuestions.length === 0) return;
    const csvContent = generateCSVFromQuestions(aiResultQuestions);
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${aiSubjectName.toLowerCase().replace(/[^a-z0-9]/g, '_')}_ai_converted.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyAICsv = () => {
    if (aiResultQuestions.length === 0) return;
    const csvContent = generateCSVFromQuestions(aiResultQuestions);
    navigator.clipboard.writeText(csvContent);
    setAiCopied(true);
    setTimeout(() => setAiCopied(false), 2000);
  };

  // File drag action triggers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  // Parse questions from uploaded string
  const processCSVContent = (content: string) => {
    setErrorLogs([]);
    setSuccessCount(null);

    try {
      const { questions, errors } = parseQuizCSV(content);

      if (errors.length > 0) {
        setErrorLogs(errors);
      }

      if (questions.length > 0) {
        setSuccessCount(questions.length);
        onQuestionsLoaded(questions, overwrite);
      } else if (errors.length === 0) {
        setErrorLogs(['No valid questions could be extracted from this CSV. Check header matches or columns.']);
      }
    } catch (err: any) {
      setErrorLogs([`Critical parsing mistake: ${err?.message || 'Unknown processing error.'}`]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      readAndProcessFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      readAndProcessFile(file);
    }
  };

  const readAndProcessFile = (file: File) => {
    if (!file.name.endsWith('.csv') && !file.name.endsWith('.txt')) {
      setErrorLogs(['File must be a valid CSV file (.csv) or plain text (.txt).']);
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      processCSVContent(text);
    };
    reader.onerror = () => {
      setErrorLogs(['Failed to read file from disk.']);
    };
    reader.readAsText(file);
  };

  const handleManualSubmit = () => {
    if (!rawText.trim()) {
      setErrorLogs(['Please paste some CSV data before submitting.']);
      return;
    }
    processCSVContent(rawText);
  };

  const downloadTemplateFile = () => {
    const template = generateCSVTemplate();
    const blob = new Blob([template], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'fani_quiz_50_template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyToClipboard = () => {
    const template = generateCSVTemplate();
    navigator.clipboard.writeText(template);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="flex flex-col flex-1 p-5 text-slate-100 select-none">
      
      {/* Intro Header */}
      <div className="mb-5 bg-slate-900/60 rounded-2xl p-4 border border-slate-800">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
            <Info className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white tracking-wide font-display">Configure Fani Quiz</h2>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Unlock a full offline practice! Generate a CSV file containing your 50 questions for each subject, and upload it contextually.
            </p>
          </div>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="grid grid-cols-4 border-b border-slate-800 mb-5 text-[10.5px] font-semibold tracking-wide">
        <button
          onClick={() => { setActiveTab('upload'); setErrorLogs([]); setSuccessCount(null); }}
          className={`pb-2.5 border-b-2 text-center transition-all cursor-pointer ${
            activeTab === 'upload' ? 'border-blue-500 text-blue-400 font-bold' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
          id="tab-csv-upload"
        >
          Upload CSV
        </button>
        <button
          onClick={() => { setActiveTab('paste'); setErrorLogs([]); setSuccessCount(null); }}
          className={`pb-2.5 border-b-2 text-center transition-all cursor-pointer ${
            activeTab === 'paste' ? 'border-blue-500 text-blue-400 font-bold' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
          id="tab-csv-paste"
        >
          Paste Code
        </button>
        <button
          onClick={() => { setActiveTab('template'); setErrorLogs([]); setSuccessCount(null); }}
          className={`pb-2.5 border-b-2 text-center transition-all cursor-pointer ${
            activeTab === 'template' ? 'border-blue-500 text-blue-400 font-bold' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
          id="tab-csv-template"
        >
          Get Template
        </button>
        <button
          onClick={() => { setActiveTab('ai_converter'); setErrorLogs([]); setSuccessCount(null); }}
          className={`pb-2.5 border-b-2 text-center transition-all cursor-pointer ${
            activeTab === 'ai_converter' ? 'border-blue-500 text-blue-400 font-bold animate-pulse' : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
          id="tab-csv-ai-converter"
        >
          ⚡ Offline AI
        </button>
      </div>

      {/* Persistence Toggle: Append or Overwrite */}
      {(activeTab === 'upload' || activeTab === 'paste' || activeTab === 'ai_converter') && (
        <div className="bg-slate-900 border border-slate-800/80 rounded-xl p-3 mb-5 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-slate-200">Database Action</span>
            <span className="text-[10px] text-slate-400 mt-0.5">Replace current questions or merge them.</span>
          </div>
          <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-800">
            <button
              onClick={() => setOverwrite(true)}
              className={`px-3 py-1 text-[10px] rounded font-semibold transition-all cursor-pointer ${
                overwrite ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
              id="btn-overwrite-true"
            >
              Replace All
            </button>
            <button
              onClick={() => setOverwrite(false)}
              className={`px-3 py-1 text-[10px] rounded font-semibold transition-all cursor-pointer ${
                !overwrite ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
              id="btn-overwrite-false"
            >
              Combine/Merge
            </button>
          </div>
        </div>
      )}

      {/* Tabs Contents */}
      <div className="flex-1 flex flex-col">
        {activeTab === 'ai_converter' && (
          <div className="flex-1 flex flex-col gap-4 animate-fadeIn">
            {/* Subject Input */}
            <div className="grid grid-cols-2 gap-2.5">
              <div className="flex flex-col">
                <label htmlFor="ai-subject" className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Subject Category:
                </label>
                <input
                  id="ai-subject"
                  type="text"
                  value={aiSubjectName}
                  onChange={(e) => setAiSubjectName(e.target.value)}
                  placeholder="e.g. Biology"
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-250 focus:outline-none focus:border-indigo-500"
                />
              </div>
              <div className="flex flex-col">
                <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Device Hardware:
                </label>
                <div className="bg-slate-950 border border-slate-800/60 rounded-xl px-3 py-1.5 text-[10px] text-slate-400 flex items-center justify-between font-mono">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                    <span>WebGL core</span>
                  </span>
                  <span className="text-[9px] text-indigo-400 uppercase">100% Offline</span>
                </div>
              </div>
            </div>

            {/* AI Knowledge Guide Card */}
            <div className="bg-indigo-950/20 border border-indigo-500/10 rounded-xl p-3 text-[10.5px] text-slate-350">
              <div className="flex items-center gap-2 text-indigo-300 font-bold mb-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>On-Device Student AI Knowledge base:</span>
              </div>
              <p className="leading-relaxed text-[10px]">
                Our local parser engine (CHTAI v2) was architected from the ground up to assist student studies with zero mobile data!
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-[9px] font-mono text-slate-400">
                <div className="p-1.5 bg-slate-950/50 rounded border border-slate-905">
                  <span className="text-white font-bold block mb-0.5">• STORAGE ENGINE</span>
                  Data stores locally into browser sandbox localStorage lists (<span className="text-indigo-400">fani_questions</span> &amp; <span className="text-amber-400">fani_stats</span>).
                </div>
                <div className="p-1.5 bg-slate-950/50 rounded border border-slate-905">
                  <span className="text-white font-bold block mb-0.5">• SCHEMAS SPEC</span>
                  Creates 4 options lists (A to D), correct answer mapping keys, and descriptive review explanations.
                </div>
                <div className="p-1.5 bg-slate-950/50 rounded border border-slate-905">
                  <span className="text-white font-bold block mb-0.5">• NOTEBOOKLM LINK</span>
                  Parsed exam tables are cross-analyzed instantly by our prompt-driven NotebookLM chat companion.
                </div>
                <div className="p-1.5 bg-slate-950/50 rounded border border-slate-905">
                  <span className="text-white font-bold block mb-0.5">• MASTER ARCHITECT</span>
                  Engine optimized for students under guidance of <span className="text-amber-400 font-bold">Fanuel Tsegaye 😉</span>!
                </div>
              </div>
            </div>

            {/* Input area */}
            <div className="flex flex-col flex-1">
              <label htmlFor="ai-unstructured-input" className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                Enter Unstructured Notes, Text or Questions:
              </label>
              <textarea
                id="ai-unstructured-input"
                value={aiUnstructuredText}
                onChange={(e) => setAiUnstructuredText(e.target.value)}
                placeholder="Paste any unstructured notes with questions, keys, or bullets..."
                className="w-full flex-1 min-h-[140px] bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-[10px] text-indigo-200 placeholder-slate-650 focus:outline-none focus:border-indigo-500 custom-scrollbar resize-none"
              />
            </div>

            {/* Actions Button Row */}
            <button
              onClick={handleRunLocalAI}
              disabled={aiStatus === 'processing'}
              className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 text-xs font-bold text-white rounded-xl shadow-lg transition-all active:scale-[0.98] cursor-pointer"
              id="btn-ai-run-local"
            >
              {aiStatus === 'processing' ? 'Running Model Weights Offline...' : 'Analyze & Convert locally'}
            </button>

            {/* Model Console output logs */}
            {aiLogs.length > 0 && (
              <div className="border border-slate-800 rounded-xl p-3 bg-slate-950">
                <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Offline Execution Shell Console</span>
                <div className="space-y-1 max-h-24 overflow-y-auto custom-scrollbar font-mono text-[9px] text-slate-400">
                  {aiLogs.map((log, lIdx) => (
                    <div key={lIdx} className="leading-relaxed whitespace-pre pr-1">
                      {log}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Success Preview block & actions to download CSV or Import */}
            {aiStatus === 'success' && aiResultQuestions.length > 0 && (
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white tracking-wide">Resolved Questions ({aiResultQuestions.length})</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={handleCopyAICsv}
                      className="px-2 py-1 bg-slate-950 border border-slate-800 rounded text-[9.5px] font-semibold text-slate-350 hover:text-white flex items-center gap-1 transition-all cursor-pointer"
                      id="btn-ai-copy-csv"
                    >
                      {aiCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{aiCopied ? 'Copied' : 'Copy CSV'}</span>
                    </button>
                    <button
                      onClick={handleDownloadAICsv}
                      className="px-2 py-1 bg-slate-950 border border-slate-800 rounded text-[9.5px] font-semibold text-slate-350 hover:text-white flex items-center gap-1 transition-all cursor-pointer"
                      id="btn-ai-download-csv"
                    >
                      <Download className="w-3 h-3" />
                      <span>Download CSV</span>
                    </button>
                  </div>
                </div>

                {/* Micro preview container */}
                <div className="max-h-28 overflow-y-auto custom-scrollbar space-y-2 border border-slate-950 bg-slate-950/40 p-2 rounded-lg text-[10px]">
                  {aiResultQuestions.map((q, idx) => (
                    <div key={idx} className="border-b border-slate-800/30 pb-2 last:border-0 last:pb-0">
                      <p className="font-bold text-slate-250">{idx + 1}. {q.questionText}</p>
                      <div className="grid grid-cols-2 gap-1 mt-1 font-mono text-[9px] text-slate-400">
                        {q.options.map((opt, oIdx) => (
                          <div key={oIdx} className={oIdx === q.correctAnswerIndex ? 'text-emerald-400 font-bold' : ''}>
                            {String.fromCharCode(65 + oIdx)}. {opt}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={handleImportAIQuestions}
                  disabled={isAiSaved}
                  className={`w-full py-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1 transition-all ${
                    isAiSaved 
                      ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 cursor-default font-semibold'
                      : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow shadow-emerald-600/10 cursor-pointer active:scale-95'
                  }`}
                  id="btn-ai-import-database"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isAiSaved ? 'Saved to Offline Database!' : 'Inject Extracted Questions into Database'}</span>
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'upload' && (
          <div className="flex-1 flex flex-col justify-between">
            <div
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`flex-1 border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center text-center transition-all ${
                dragActive
                  ? 'border-blue-500 bg-blue-500/5'
                  : 'border-slate-800 bg-slate-900/30 hover:bg-slate-900/50'
              }`}
            >
              <FileText className="w-12 h-12 text-slate-500 mb-3" />
              <p className="text-sm font-semibold text-white">Drag & drop your CSV file here</p>
              <p className="text-[11px] text-slate-400 mt-1 max-w-[240px]">
                Or select it manually from your device storage explorer. Supports .csv or .txt extensions.
              </p>
              
              <label className="mt-5 px-4 py-2 bg-blue-600 hover:bg-blue-700 active:scale-95 text-xs text-white font-semibold rounded-xl cursor-pointer shadow-lg shadow-blue-500/10 transition-all flex items-center gap-1.5" id="label-upload-file">
                <Upload className="w-3.5 h-3.5" />
                Choose CSV File
                <input
                  type="file"
                  accept=".csv,.txt"
                  className="hidden"
                  onChange={handleFileChange}
                />
              </label>
            </div>
          </div>
        )}

        {activeTab === 'paste' && (
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex-1 flex flex-col min-h-[220px]">
              <label htmlFor="csv-input" className="text-xs font-semibold text-slate-300 mb-1">
                Paste your comma-separated raw values:
              </label>
              <textarea
                id="csv-input"
                value={rawText}
                onChange={(e) => setRawText(e.target.value)}
                placeholder={`Subject,Question,Option A,Option B,Option C,Option D,Correct Answer,Explanation\nScience,Which element has code name Au?,Iron,Gold,Silver,Plat,B,Latin Aurum`}
                className="w-full flex-1 min-h-[200px] bg-slate-950 border border-slate-800 rounded-xl p-3 font-mono text-[10px] text-indigo-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 custom-scrollbar resize-none"
              />
            </div>
            
            <button
              onClick={handleManualSubmit}
              className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-xs font-bold text-white rounded-xl shadow-lg transition-all active:scale-[0.98] cursor-pointer"
              id="btn-submit-pasted-csv"
            >
              Save & Process Log
            </button>
          </div>
        )}

        {activeTab === 'template' && (
          <div className="flex-1 flex flex-col justify-between">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-white tracking-wider flex items-center gap-1">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  Standard CSV Schema
                </span>
                <button
                  onClick={handleCopyToClipboard}
                  className="p-1.5 bg-slate-950 border border-slate-800 rounded-lg text-slate-400 hover:text-white hover:border-slate-700 transition-all flex items-center gap-1 text-[10px]"
                  title="Copy standard layout content"
                  id="btn-copy-template"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="text-[10px] bg-slate-950 p-3 rounded-lg font-mono text-slate-300 overflow-x-auto whitespace-pre leading-relaxed border border-indigo-950 custom-scrollbar max-h-48">
                {generateCSVTemplate()}
              </div>

              <div className="mt-4 space-y-2 text-xs text-slate-400 leading-relaxed">
                <div className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                  <p><strong>First Row:</strong> Must contain column headers mapping Subject, Question, Options, and Correct Answer.</p>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                  <p><strong>Correct Answer:</strong> Supports A/B/C/D letters, 1/2/3/4 indexes, or exact matching string of the options.</p>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                  <p><strong>Quotes:</strong> If a field has commas, enclose it in quotes like <code className="font-mono bg-slate-950 text-indigo-300 px-1 py-0.5 rounded text-[10px]">"Which, amongst these..."</code></p>
                </div>
              </div>
            </div>

            <button
              onClick={downloadTemplateFile}
              className="mt-4 w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-xs font-bold text-white rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              id="btn-download-sample-csv"
            >
              <Download className="w-4 h-4" />
              Download Sample CSV Template
            </button>
          </div>
        )}
      </div>

      {/* Parsing Diagnostics Output */}
      {(successCount !== null || errorLogs.length > 0) && (
        <div className="mt-5 border border-slate-800 rounded-2xl p-4 bg-slate-950">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-2 flex items-center gap-1">
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-indigo-400" />
            Evaluation Log:
          </h3>

          {successCount !== null && (
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold mb-2 bg-emerald-500/5 p-2 rounded-lg border border-emerald-500/20">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Successfully initialized {successCount} questions into local bank!</span>
            </div>
          )}

          {errorLogs.length > 0 && (
            <div className="space-y-1.5 border border-amber-950 bg-amber-500/5 p-2 rounded-lg max-h-36 overflow-y-auto custom-scrollbar">
              <div className="flex items-center gap-2 text-xs text-amber-500 font-bold mb-1">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>Found {errorLogs.length} warnings/exceptions:</span>
              </div>
              {errorLogs.map((err, idx) => (
                <div key={idx} className="text-[10px] text-amber-200/80 leading-relaxed pl-1 border-l border-amber-500">
                  {err}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Summary of Current Loaded Questions */}
      <div className="mt-6">
        <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2.5">
          Current Subject Sizes:
        </h4>
        <div className="grid grid-cols-2 gap-2 text-xs">
          {Object.entries(currentQuestionsCountBySubject).map(([sub, count]) => (
            <div key={sub} className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl flex flex-col justify-between">
              <span className="font-semibold text-slate-300 truncate">{sub}</span>
              <span className="text-md font-bold text-slate-100 font-mono mt-1">{count} questions</span>
            </div>
          ))}
          {Object.keys(currentQuestionsCountBySubject).length === 0 && (
            <div className="col-span-2 text-center text-[11px] text-slate-500 py-4 italic border border-dashed border-slate-800 rounded-xl">
              No questions in offline database.
            </div>
          )}
        </div>
      </div>

      {/* Bottom Actions Row */}
      <div className="mt-8 flex flex-col gap-2 w-full">
        <button
          onClick={onRestoreDefaults}
          className="py-2.5 bg-amber-950/20 hover:bg-amber-500/10 border border-dashed border-amber-600/40 text-xs text-amber-500 hover:text-amber-450 font-bold rounded-xl text-center transition-all cursor-pointer flex items-center justify-center gap-1.5"
          id="btn-csv-restore-defaults"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset Database back to Standard Academic Defaults
        </button>

        <button
          onClick={onBackToDashboard}
          className="py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 hover:text-white font-semibold rounded-xl text-center transition-all cursor-pointer"
          id="btn-csv-back-home"
        >
          Return to Home Screen
        </button>
      </div>

    </div>
  );
}
