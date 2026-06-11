import React, { useState, useEffect, useRef } from 'react';
import {
  Sparkles,
  Plus,
  Trash,
  Headphones,
  MessageSquare,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  BookOpen,
  FileText,
  Clock,
  ArrowLeft,
  X,
  PlusCircle,
  HelpCircle,
  Send,
  Sparkle,
  Copy,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { NotebookSource, ChatMessage, PodcastNode, Question } from '../types';
import { getApiUrl } from '../apiConfig';

interface NotebookLMProps {
  questions: Question[];
  onBackToDashboard: () => void;
}

export default function NotebookLM({ questions, onBackToDashboard }: NotebookLMProps) {
  // Navigation Tabs for Notebook
  const [notebookTab, setNotebookTab] = useState<'chat' | 'audio_overview'>('chat');

  // local sources state
  const [sources, setSources] = useState<NotebookSource[]>([]);
  const [selectedSourceIds, setSelectedSourceIds] = useState<string[]>([]);
  const [isAddingSource, setIsAddingSource] = useState(false);
  
  // adding active drawer form variables
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [sourceType, setSourceType] = useState<'text' | 'quiz'>('text');
  const [selectedQuizSubject, setSelectedQuizSubject] = useState('');

  // active chat messages list
  const [chatLog, setChatLog] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Hi! I am your personal NotebookLM study assistant. Upload or compile custom documents, choose your active sources, and ask me any questions or generate your personalized Audio Overview Podcast!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  // podcast states
  const [podcastScript, setPodcastScript] = useState<PodcastNode[]>([]);
  const [isGeneratingPodcast, setIsGeneratingPodcast] = useState(false);
  const [currentNodeIndex, setCurrentNodeIndex] = useState<number>(-1);
  const [isPlayingPodcast, setIsPlayingPodcast] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [selectedAlexVoice, setSelectedAlexVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [selectedSophiaVoice, setSelectedSophiaVoice] = useState<SpeechSynthesisVoice | null>(null);

  // visual feedback
  const chatsEndRef = useRef<HTMLDivElement | null>(null);
  const transcriptRefs = useRef<(HTMLDivElement | null)[]>([]);

  // load saved sources on mount
  useEffect(() => {
    const savedSources = localStorage.getItem('fani_notebook_sources');
    if (savedSources) {
      try {
        const parsed = JSON.parse(savedSources) as NotebookSource[];
        setSources(parsed);
        if (parsed.length > 0) {
          setSelectedSourceIds(parsed.map((s) => s.id));
        }
      } catch (e) {
        // default
      }
    } else {
      // populate with one sample source explaining Fani Quiz database
      const defaultSource: NotebookSource = {
        id: 'sample-source',
        title: 'Fani Quiz Premium Overview',
        content: `Fani Quiz is an Android-focused Premium Study Engine. It offers customized quizzes in structured academic categories, and saves historic logs directly in low-latency offline storage.
Subjects include Science (covering Chemistry, Anatomy, and Physics), Geography (focusing on Capital cities, Rivers, and Global Continents), Sports (featuring Olympic and modern athletic records), and History (surveying the Roman Empire, World War protocols, and ancient civilizations).
With low-latency local state storage, students can test themselves on a 50-question database per subject, supporting either relaxed learning formats or timed challenges.`,
        createdAt: new Date().toISOString(),
      };
      setSources([defaultSource]);
      setSelectedSourceIds([defaultSource.id]);
      localStorage.setItem('fani_notebook_sources', JSON.stringify([defaultSource]));
    }

    // load browser voices for synthesis
    const loadVoices = () => {
      const voices = window.speechSynthesis?.getVoices() || [];
      // Attempt to find a suitable male/female voice for Alex and Sophia
      const engVoices = voices.filter((v) => v.lang.startsWith('en'));
      
      // select standard voices
      const googleMale = engVoices.find((v) => v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('google'));
      const googleFemale = engVoices.find((v) => v.name.toLowerCase().includes('female') || v.name.toLowerCase().includes('natural'));
      
      setSelectedAlexVoice(googleMale || engVoices[0] || null);
      setSelectedSophiaVoice(googleFemale || engVoices[1] || engVoices[0] || null);
    };

    loadVoices();
    if (window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // scroll chat to bottom
  useEffect(() => {
    chatsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatLog, isChatLoading]);

  // save sources on change
  const saveSources = (updated: NotebookSource[]) => {
    setSources(updated);
    localStorage.setItem('fani_notebook_sources', JSON.stringify(updated));
  };

  // select subject names available
  const availableQuizSubjects = Array.from(new Set(questions.map((q) => q.subject)));

  // Add source logic
  const handleAddNewSource = () => {
    let title = newTitle.trim();
    let content = newContent.trim();

    if (sourceType === 'quiz') {
      if (!selectedQuizSubject) {
        alert('Please choose an academic subject to compile questions from.');
        return;
      }
      const filtered = questions.filter((q) => q.subject.toLowerCase() === selectedQuizSubject.toLowerCase());
      if (filtered.length === 0) {
        alert('No questions exist in your database for this subject. Try importing a CSV first!');
        return;
      }
      title = `${selectedQuizSubject} Question Bank (${filtered.length} Qs)`;
      content = `This document summarizes the quiz question database compiled for ${selectedQuizSubject}. Use these questions to test concepts: \n\n` +
        filtered.map((q, idx) => `QUESTION ${idx + 1}: ${q.questionText}\nOPTIONS:\n- A) ${q.options[0]}\n- B) ${q.options[1]}\n- C) ${q.options[2]}\n- D) ${q.options[3]}\nAnswer: Option index ${q.correctAnswerIndex + 1} (${q.options[q.correctAnswerIndex]})\nExplanation: ${q.explanation || 'No standard explanation is logged.'}`).join('\n\n---\n\n');
    }

    if (!title || !content) {
      alert('Title and document body are required. Enter them manually or pick an academic subject.');
      return;
    }

    const added: NotebookSource = {
      id: `source-${Date.now()}`,
      title,
      content,
      createdAt: new Date().toISOString(),
    };

    const updated = [...sources, added];
    saveSources(updated);
    setSelectedSourceIds((prev) => [...prev, added.id]);

    // reset
    setNewTitle('');
    setNewContent('');
    setIsAddingSource(false);
  };

  const handleDeleteSource = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm('Delete this source document completely from NotebookLM?')) {
      const updated = sources.filter((s) => s.id !== id);
      saveSources(updated);
      setSelectedSourceIds((prev) => prev.filter((currId) => currId !== id));
    }
  };

  const toggleSelectSource = (id: string) => {
    setSelectedSourceIds((prev) =>
      prev.includes(id) ? prev.filter((currId) => currId !== id) : [...prev, id]
    );
  };

  // Active Sources contents for grounding
  const getActiveSources = () => {
    return sources.filter((s) => selectedSourceIds.includes(s.id));
  };

  // call grounded chat API
  const handleSendChatMessage = async (overridePrompt?: string) => {
    const textToSend = (overridePrompt || chatInput).trim();
    if (!textToSend) return;

    if (isChatLoading) return;

    // add user message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setChatLog((prev) => [...prev, userMsg]);
    if (!overridePrompt) setChatInput('');
    setIsChatLoading(true);

    try {
      const activeSourcesList = getActiveSources();
      
      const response = await fetch(getApiUrl('/api/notebooklm/chat'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: textToSend,
          sources: activeSourcesList,
          history: chatLog.filter(c => c.id !== 'welcome'),
        }),
      });

      const data = await response.json();
      if (data?.error) {
        throw new Error(data.error);
      }

      const botMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'Sorry, I couldn’t analyze that. Please check your network and try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setChatLog((prev) => [...prev, botMsg]);
    } catch (e: any) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `⚠️ Failed to query Gemini API: ${e?.message || 'Check your internet connection or server configurations.'}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setChatLog((prev) => [...prev, errorMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // generate Podcast script via server-side Gemini
  const handleGeneratePodcastOverview = async () => {
    const activeSourcesList = getActiveSources();
    if (activeSourcesList.length === 0) {
      alert('Please toggle/select at least one active source document to generate your audio overview podcast.');
      return;
    }

    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingPodcast(false);
    setCurrentNodeIndex(-1);
    setIsGeneratingPodcast(true);

    try {
      const response = await fetch(getApiUrl('/api/notebooklm/podcast'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sources: activeSourcesList,
        }),
      });

      const data = await response.json();
      if (data?.error) {
        throw new Error(data.error);
      }

      if (Array.isArray(data.script) && data.script.length > 0) {
        setPodcastScript(data.script);
        setCurrentNodeIndex(0);
      } else {
        throw new Error('Script returned is invalid or empty.');
      }
    } catch (e: any) {
      alert(`Podcast generation failed: ${e?.message || 'Check connection'}`);
    } finally {
      setIsGeneratingPodcast(false);
    }
  };

  // HTML5 Synthesis speech player
  const speakNode = (index: number) => {
    if (!window.speechSynthesis || index < 0 || index >= podcastScript.length) {
      setIsPlayingPodcast(false);
      return;
    }

    window.speechSynthesis.cancel(); // Stop playing anything active

    const node = podcastScript[index];
    const utterance = new SpeechSynthesisUtterance(node.text);
    
    // speed multiplier
    utterance.rate = playbackSpeed;

    // style speaker voice & pitch
    if (node.speaker.toLowerCase() === 'alex') {
      utterance.voice = selectedAlexVoice;
      utterance.pitch = 0.95; // slightly lower
    } else {
      utterance.voice = selectedSophiaVoice;
      utterance.pitch = 1.15; // slightly higher
    }

    utterance.onend = () => {
      const nextIndex = index + 1;
      if (nextIndex < podcastScript.length) {
        setCurrentNodeIndex(nextIndex);
        speakNode(nextIndex);
      } else {
        setIsPlayingPodcast(false);
        setCurrentNodeIndex(-1);
      }
    };

    utterance.onerror = (e) => {
      console.warn('Speech synthesis mistake:', e);
      // Fallback: Skip/continue normally to avoid locking UI
      const nextIndex = index + 1;
      if (nextIndex < podcastScript.length) {
        setTimeout(() => {
          setCurrentNodeIndex(nextIndex);
          speakNode(nextIndex);
        }, 1000);
      } else {
        setIsPlayingPodcast(false);
      }
    };

    // Highlight tracking & autoscrolltranscript
    setCurrentNodeIndex(index);
    transcriptRefs.current[index]?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });

    window.speechSynthesis.speak(utterance);
  };

  const handlePlayPodcast = () => {
    if (podcastScript.length === 0) return;
    
    setIsPlayingPodcast(true);
    let targetIndex = currentNodeIndex;
    if (targetIndex === -1 || targetIndex >= podcastScript.length) {
      targetIndex = 0;
    }
    speakNode(targetIndex);
  };

  const handlePausePodcast = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.pause();
    }
    setIsPlayingPodcast(false);
  };

  const handleResumePodcast = () => {
    if (window.speechSynthesis && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
      setIsPlayingPodcast(true);
    } else {
      handlePlayPodcast();
    }
  };

  const handleResetPodcast = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsPlayingPodcast(false);
    setCurrentNodeIndex(0);
  };

  // quick prompts list
  const QUICK_PROMPTS = [
    { label: '📝 Summarize Sources', text: 'Generate an executive summary breaking down the top 3 critical points from my sources.' },
    { label: '❓ Create FAQ List', text: 'Analyze these sources and output an FAQ (Frequently Asked Questions) list with thorough answers.' },
    { label: '👶 Explain like I\'m 5', text: 'Explain the core message of these sources in plain kids terms with a relatable cartoon analogy.' },
    { label: '⭐ Write Study Outline', text: 'Generate a highly structured chapter outline with definitions based strictly on these uploaded sources.' },
  ];

  return (
    <div className="flex-1 flex flex-col p-5 text-slate-100 select-none max-h-full overflow-hidden">
      
      {/* Mini Title bar */}
      <div className="flex items-center justify-between mb-4 shrink-0">
        <div className="flex items-center gap-1.5 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span className="text-[10px] uppercase font-black tracking-widest font-sans">Co-Pilot Engine</span>
        </div>
        <button
          onClick={onBackToDashboard}
          className="text-slate-400 hover:text-white flex items-center gap-1 text-[11px] font-bold cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Home Dashboard
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 flex-1 overflow-hidden min-h-0">
        
        {/* LEFT COLUMN: ACTIVE SOURCES PANEL (SPAN 4) */}
        <div className="md:col-span-4 bg-slate-900/60 border border-slate-800/85 rounded-2xl p-4 flex flex-col overflow-hidden min-h-0">
          <div className="flex items-center justify-between mb-3 shrink-0">
            <div>
              <h2 className="text-sm font-black text-white font-display">Study Notebook</h2>
              <p className="text-[10px] text-slate-500">Toggle active sources for chat grounding</p>
            </div>
            
            <button
              onClick={() => setIsAddingSource(true)}
              className="p-1 px-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-[10px] font-bold flex items-center gap-1 transition-all shadow-md shadow-indigo-600/15 cursor-pointer"
              id="btn-add-notebook-source"
            >
              <Plus className="w-3 h-3" />
              Add
            </button>
          </div>

          {/* Active Documents List scrolling block */}
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 py-1 custom-scrollbar">
            {sources.map((src) => {
              const isSelected = selectedSourceIds.includes(src.id);
              return (
                <div
                  key={src.id}
                  onClick={() => toggleSelectSource(src.id)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer relative overflow-hidden group ${
                    isSelected
                      ? 'bg-indigo-950/45 border-indigo-500/60 text-slate-100'
                      : 'bg-slate-950/40 border-slate-850 hover:bg-slate-910 text-slate-400 hover:border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                        isSelected ? 'bg-indigo-500/10 text-indigo-400' : 'bg-slate-900 text-slate-500'
                      }`}>
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 pr-4">
                        <h4 className="text-xs font-bold text-slate-200 truncate leading-snug">{src.title}</h4>
                        <span className="text-[9px] font-mono text-slate-500 block mt-0.5">
                          {src.content.length.toLocaleString()} characters
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={(e) => handleDeleteSource(src.id, e)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:bg-red-500 hover:text-white rounded transition-all cursor-pointer"
                      title="Delete document"
                    >
                      <Trash className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Subtle checklist circle in top corner */}
                  <div className={`absolute top-2 right-2 w-2 h-2 rounded-full ${
                    isSelected ? 'bg-indigo-400' : 'bg-slate-800'
                  }`} />
                </div>
              );
            })}

            {sources.length === 0 && (
              <div className="text-center py-10 border border-dashed border-slate-800 rounded-xl text-slate-500 px-3">
                <BookOpen className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                <p className="text-[11px] italic">No sources created yet.</p>
                <button
                  onClick={() => setIsAddingSource(true)}
                  className="text-[10px] font-black text-indigo-400 hover:underline mt-1 cursor-pointer block mx-auto"
                >
                  Create notebook source +
                </button>
              </div>
            )}
          </div>

          <div className="mt-3 bg-slate-950 p-2.5 rounded-lg border border-slate-850 text-[10px] text-slate-400">
            <strong>Grounding Status:</strong> {selectedSourceIds.length} of {sources.length} sources active.
          </div>
        </div>

        {/* RIGHT COLUMN: CORE INTERACTIVE TABS (SPAN 8) */}
        <div className="md:col-span-8 flex flex-col overflow-hidden min-h-0">
          
          {/* Main Top Header Selector Navigation */}
          <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-850 mb-3 shrink-0">
            <button
              onClick={() => setNotebookTab('chat')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
                notebookTab === 'chat' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              Grounded Co-Pilot Chat
            </button>
            <button
              onClick={() => setNotebookTab('audio_overview')}
              className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer ${
                notebookTab === 'audio_overview' ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Headphones className="w-3.5 h-3.5" />
              Podcast Audio Overview
            </button>
          </div>

          <div className="flex-1 flex flex-col overflow-hidden min-h-0">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: COPILOT STUDY CHAT */}
              {notebookTab === 'chat' && (
                <motion.div
                  key="chat"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="flex-1 flex flex-col overflow-hidden min-h-0"
                >
                  {/* Chat scrolling log */}
                  <div className="flex-1 overflow-y-auto space-y-3 p-4 bg-slate-950 border border-slate-900 rounded-2xl custom-scrollbar mb-3 min-h-0">
                    {chatLog.map((c) => {
                      const isMe = c.role === 'user';
                      return (
                        <div
                          key={c.id}
                          className={`flex ${isMe ? 'justify-end' : 'justify-start'} animate-fadeIn`}
                        >
                          <div className={`max-w-[85%] rounded-2xl p-3 shadow text-xs ${
                            isMe
                              ? 'bg-blue-600 text-white rounded-tr-none'
                              : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                          }`}>
                            <div className="font-bold text-[9px] text-slate-400 uppercase tracking-widest mb-1 select-none">
                              {isMe ? 'Student' : 'NotebookLM'}
                            </div>
                            <p className="leading-relaxed whitespace-pre-wrap font-sans font-medium">{c.content}</p>
                            <span className="text-[8px] text-slate-500 block text-right mt-1.5 select-none">{c.timestamp}</span>
                          </div>
                        </div>
                      );
                    })}

                    {isChatLoading && (
                      <div className="flex justify-start">
                        <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-none p-3 max-w-[85%] text-xs shadow flex items-center gap-2 text-slate-400">
                          <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin shrink-0" />
                          <span>NotebookLM is reviewing your sources to formulate response...</span>
                        </div>
                      </div>
                    )}
                    <div ref={chatsEndRef} />
                  </div>

                  {/* Study Prompts list */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-1.5 shrink-0 mb-3">
                    {QUICK_PROMPTS.map((qp, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSendChatMessage(qp.text)}
                        className="p-2 border border-slate-850 hover:bg-slate-900 rounded-xl text-left bg-slate-950 text-[10px] text-slate-400 hover:text-slate-100 transition-all truncate cursor-pointer disabled:opacity-50"
                        disabled={isChatLoading || selectedSourceIds.length === 0}
                        title={qp.text}
                      >
                        <span className="font-bold block text-slate-200 mb-0.5">{qp.label}</span>
                        <span className="opacity-70">{qp.text}</span>
                      </button>
                    ))}
                  </div>

                  {/* Input bar */}
                  <div className="flex gap-2 shrink-0 border border-slate-850 bg-slate-950 p-1.5 rounded-xl">
                    <input
                      type="text"
                      id="input-notebook-chat"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSendChatMessage();
                      }}
                      placeholder={selectedSourceIds.length === 0 ? "⚠️ Toggle sources in outline first" : "Ask questions grounded in your study guide..."}
                      disabled={isChatLoading || selectedSourceIds.length === 0}
                      className="flex-1 bg-transparent px-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:ring-0"
                    />
                    <button
                      onClick={() => handleSendChatMessage()}
                      disabled={!chatInput.trim() || isChatLoading || selectedSourceIds.length === 0}
                      className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-500 active:scale-95 transition-all outline-none border-none cursor-pointer disabled:opacity-40 disabled:pointer-events-none flex items-center justify-center shrink-0"
                      id="btn-notebook-send"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: AUDIO OVERVIEW PODCAST PLAYER */}
              {notebookTab === 'audio_overview' && (
                <motion.div
                  key="audio"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="flex-1 flex flex-col overflow-hidden min-h-0"
                >
                  <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-4 overflow-hidden min-h-0">
                    
                    {/* Podcast player widget (span 5) */}
                    <div className="md:col-span-5 bg-gradient-to-tr from-slate-950 to-slate-900 border border-slate-850 rounded-2xl p-4 flex flex-col justify-between overflow-hidden min-h-0">
                      
                      {/* Podcast branding header */}
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center text-indigo-400">
                          <Sparkle className="w-4 h-4 animate-spin-slow" />
                        </div>
                        <div>
                          <h3 className="text-xs font-extrabold text-indigo-400 tracking-wider">AUDIO BRIEFING</h3>
                          <p className="text-[9px] text-slate-500">Live dual-speaker overview</p>
                        </div>
                      </div>

                      {/* Animated avatar widget container */}
                      <div className="flex justify-around items-center py-6 select-none relative">
                        {/* Alex Profile */}
                        <div className={`flex flex-col items-center transition-all duration-300 ${
                          currentNodeIndex !== -1 && podcastScript[currentNodeIndex]?.speaker?.toLowerCase() === 'alex'
                            ? 'scale-105 filter drop-shadow-[0_0_12px_rgba(59,130,246,0.35)]'
                            : 'opacity-50 scale-95'
                        }`}>
                          <div className="w-16 h-16 rounded-[22px] bg-gradient-to-tr from-blue-600 to-sky-500 flex items-center justify-center text-white border-2 border-slate-800 text-lg font-black font-display relative shadow-xl">
                            A
                            {/* Speaking wave bouncing overlay */}
                            {isPlayingPodcast && currentNodeIndex !== -1 && podcastScript[currentNodeIndex]?.speaker?.toLowerCase() === 'alex' && (
                              <div className="absolute -bottom-2 flex items-center justify-center gap-0.5">
                                <span className="h-4 w-1 rounded bg-blue-400 animate-bounce" style={{ animationDelay: '0.1s' }} />
                                <span className="h-6 w-1 rounded bg-blue-300 animate-bounce" style={{ animationDelay: '0.3s' }} />
                                <span className="h-3 w-1 rounded bg-blue-400 animate-bounce" style={{ animationDelay: '0.5s' }} />
                              </div>
                            )}
                          </div>
                          <span className="text-xs font-bold text-slate-200 mt-3 block">Alex</span>
                          <span className="text-[9px] font-medium text-slate-500 block uppercase block mt-0.5">Witty Host</span>
                        </div>

                        {/* Sophia Profile */}
                        <div className={`flex flex-col items-center transition-all duration-300 ${
                          currentNodeIndex !== -1 && podcastScript[currentNodeIndex]?.speaker?.toLowerCase() === 'sophia'
                            ? 'scale-105 filter drop-shadow-[0_0_12px_rgba(139,92,246,0.35)]'
                            : 'opacity-50 scale-95'
                        }`}>
                          <div className="w-16 h-16 rounded-[22px] bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white border-2 border-slate-800 text-lg font-black font-display relative shadow-xl">
                            S
                            {/* Speaking wave bouncing overlay */}
                            {isPlayingPodcast && currentNodeIndex !== -1 && podcastScript[currentNodeIndex]?.speaker?.toLowerCase() === 'sophia' && (
                              <div className="absolute -bottom-2 flex items-center justify-center gap-0.5">
                                <span className="h-3 w-1 rounded bg-purple-400 animate-bounce" style={{ animationDelay: '0.2s' }} />
                                <span className="h-6 w-1 rounded bg-purple-300 animate-bounce" style={{ animationDelay: '0.4s' }} />
                                <span className="h-4 w-1 rounded bg-purple-400 animate-bounce" style={{ animationDelay: '0.1s' }} />
                              </div>
                            )}
                          </div>
                          <span className="text-xs font-bold text-slate-200 mt-3 block">Sophia</span>
                          <span className="text-[9px] font-medium text-slate-500 block uppercase block mt-0.5">Expert Analyst</span>
                        </div>
                      </div>

                      {/* Control buttons & widgets row */}
                      <div className="space-y-4">
                        {/* Interactive speed config */}
                        <div className="flex items-center justify-between text-[10px] text-slate-500 font-mono">
                          <span>Playback Feed Speed</span>
                          <div className="flex gap-2">
                            {[0.75, 1.0, 1.25, 1.5].map((speed) => (
                              <button
                                key={speed}
                                onClick={() => setPlaybackSpeed(speed)}
                                className={`px-1.5 py-0.5 rounded ${
                                  playbackSpeed === speed ? 'bg-indigo-650 text-white font-black' : 'hover:text-slate-350'
                                }`}
                              >
                                {speed}x
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Render active dialogue brief if script created */}
                        {podcastScript.length > 0 && currentNodeIndex !== -1 && (
                          <div className="bg-slate-950 p-3 rounded-xl border border-indigo-950 flex flex-col text-left">
                            <span className={`text-[9px] uppercase font-bold tracking-wider font-mono ${
                              podcastScript[currentNodeIndex].speaker.toLowerCase() === 'alex' ? 'text-blue-400' : 'text-purple-400'
                            }`}>
                              {podcastScript[currentNodeIndex].speaker} ({podcastScript[currentNodeIndex].feeling}):
                            </span>
                            <span className="text-slate-300 text-[11px] leading-relaxed line-clamp-3 mt-1 italic">
                              "{podcastScript[currentNodeIndex].text}"
                            </span>
                          </div>
                        )}

                        {/* Button control triggers container */}
                        <div className="space-y-2">
                          {podcastScript.length === 0 ? (
                            <button
                              onClick={handleGeneratePodcastOverview}
                              disabled={isGeneratingPodcast || selectedSourceIds.length === 0}
                              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 font-bold text-xs text-white rounded-xl shadow-lg shadow-indigo-600/15 text-center cursor-pointer transition-all disabled:opacity-40"
                              id="btn-trigger-overview"
                            >
                              {isGeneratingPodcast ? (
                                <span className="flex items-center justify-center gap-2">
                                  <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin shrink-0" />
                                  Writing dialogue script...
                                </span>
                              ) : (
                                'Generate Audio Overview (2-min dynamic brief)'
                              )}
                            </button>
                          ) : (
                            <div className="flex gap-2.5">
                              {isPlayingPodcast ? (
                                <button
                                  onClick={handlePausePodcast}
                                  className="flex-1 py-2.5 bg-amber-600 hover:bg-amber-700 font-bold text-center text-xs text-white rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
                                  id="btn-podcast-pause"
                                >
                                  <Pause className="w-4 h-4" />
                                  Pause Overview
                                </button>
                              ) : (
                                <button
                                  onClick={handleResumePodcast}
                                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 font-bold text-center text-xs text-white rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer"
                                  id="btn-podcast-play"
                                >
                                  <Play className="w-4 h-4 text-white" />
                                  Play Overview
                                </button>
                              )}

                              <button
                                onClick={handleResetPodcast}
                                className="p-2.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-400 hover:text-slate-200 rounded-xl transition-all flex items-center justify-center cursor-pointer"
                                title="Reset conversation to start"
                                id="btn-podcast-restart"
                              >
                                <RotateCcw className="w-4 h-4" />
                              </button>

                              <button
                                onClick={handleGeneratePodcastOverview}
                                disabled={isGeneratingPodcast || selectedSourceIds.length === 0}
                                className="p-2.5 bg-slate-900 border border-slate-800 rounded-xl hover:text-white transition-all text-[11px] font-bold shrink-0 cursor-pointer text-indigo-400"
                                title="Regenerate new voice brief"
                                id="btn-podcast-regenerate"
                              >
                                Regenerate
                              </button>
                            </div>
                          )}

                          {podcastScript.length > 0 && (
                            <div className="text-[9px] text-slate-500 font-mono text-center">
                              Podcast Nodes: {currentNodeIndex + 1 <= 0 ? 0 : currentNodeIndex + 1} / {podcastScript.length} lines spoke.
                            </div>
                          )}
                        </div>

                      </div>

                    </div>

                    {/* Dialogue detailed transcript log list (span 7) */}
                    <div className="md:col-span-7 bg-slate-950 border border-slate-900 rounded-2xl p-4 flex flex-col justify-between overflow-hidden min-h-0">
                      <div className="shrink-0 mb-3 border-b border-slate-850 pb-2">
                        <h3 className="text-xs font-black text-white font-display">Audio Brief Script</h3>
                        <p className="text-[10px] text-slate-500">Tap any line below to sync audio playback directly there</p>
                      </div>

                      {/* Log Scroller */}
                      <div className="flex-grow overflow-y-auto space-y-3 pr-1 custom-scrollbar min-h-0">
                        {podcastScript.map((node, index) => {
                          const isActive = index === currentNodeIndex;
                          const isAlex = node.speaker.toLowerCase() === 'alex';
                          return (
                            <div
                              key={index}
                              ref={(el) => { transcriptRefs.current[index] = el; }}
                              onClick={() => {
                                speakNode(index);
                                if (!isPlayingPodcast) setIsPlayingPodcast(true);
                              }}
                              className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                                isActive
                                  ? 'bg-indigo-950/20 border-indigo-500 shadow-md text-slate-100 scale-[1.01]'
                                  : 'bg-slate-900/30 border-transparent hover:border-slate-850 text-slate-400 hover:text-slate-350'
                              }`}
                            >
                              <div className="flex flex-col">
                                <span className={`text-[9px] font-bold uppercase tracking-wider font-mono ${
                                  isAlex ? 'text-blue-400' : 'text-purple-400'
                                }`}>
                                  {node.speaker} <span className="opacity-60">({node.feeling})</span>
                                </span>
                                <p className="text-[11px] leading-relaxed mt-1">{node.text}</p>
                              </div>
                            </div>
                          );
                        })}

                        {podcastScript.length === 0 && (
                          <div className="text-center py-20 text-slate-500 px-3">
                            <Headphones className="w-10 h-10 text-slate-700 mx-auto mb-2.5" />
                            <p className="text-xs italic leading-relaxed">No Audio Overview generated yet.</p>
                            <p className="text-[10px] text-slate-605 mt-1">Select source documents and tap 'Generate Audio Overview' in the player card on the left.</p>
                          </div>
                        )}
                      </div>

                    </div>

                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </div>

      </div>

      {/* OVERLAY PANEL DRAWER: ADD ACTIVE NOTEBOOK SOURCE FORM */}
      <AnimatePresence>
        {isAddingSource && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddingSource(false)}
              className="absolute inset-0 bg-slate-950/80 z-[110] cursor-pointer"
            />

            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="absolute left-0 right-0 bottom-0 bg-slate-900 border-t border-slate-800 rounded-t-[32px] p-5 z-[120] text-slate-100 max-h-[82%] flex flex-col focus:outline-none select-none overflow-y-auto"
            >
              {/* Header Bar Indicator */}
              <div
                className="w-12 h-1.5 bg-slate-700 rounded-full mx-auto mb-5 cursor-pointer"
                onClick={() => setIsAddingSource(false)}
              />

              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-black text-white font-display">Create Source Material</h3>
                  <p className="text-[10px] text-indigo-400">Add documents to NotebookLM database</p>
                </div>
                <button
                  onClick={() => setIsAddingSource(false)}
                  className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Source compilation origin choice */}
              <div className="grid grid-cols-2 bg-slate-950 p-1 rounded-xl border border-slate-800 mb-4 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setSourceType('text')}
                  className={`py-2 rounded-lg text-center cursor-pointer transition-all ${
                    sourceType === 'text' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400'
                  }`}
                >
                  📝 Custom Paste / Text block
                </button>
                <button
                  type="button"
                  onClick={() => setSourceType('quiz')}
                  className={`py-2 rounded-lg text-center cursor-pointer transition-all ${
                    sourceType === 'quiz' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400'
                  }`}
                >
                  🎓 Import Active quiz database Qs
                </button>
              </div>

              {sourceType === 'text' ? (
                <div className="space-y-4">
                  <div className="space-y-1 text-left">
                    <label htmlFor="source-title-input" className="text-xs font-semibold text-slate-300">Document Title</label>
                    <input
                      type="text"
                      id="source-title-input"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g. Mitochondria study notes or WWII Briefing"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-indigo-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div className="space-y-1 text-left">
                    <label htmlFor="source-content-input" className="text-xs font-semibold text-slate-300">Content / Study body text</label>
                    <textarea
                      id="source-content-input"
                      value={newContent}
                      onChange={(e) => setNewContent(e.target.value)}
                      placeholder="Copy paste raw summaries, outlines, texts, or paragraphs to feed the study partner..."
                      className="w-full h-44 bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-indigo-200 placeholder-slate-600 focus:outline-none focus:border-indigo-500 custom-scrollbar resize-none font-mono"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4 text-left">
                  <span className="text-xs text-slate-400 leading-relaxed block bg-slate-950 p-3 rounded-xl border border-slate-800 mb-2">
                    Note: This action automatically compiles all loaded academic quiz questions, options, correct answers, and explanations of the selected subject into one unified reference guide.
                  </span>

                  <div className="space-y-2">
                    <label htmlFor="subject-select" className="text-xs font-bold text-slate-200 block">Select active database subject:</label>
                    <select
                      id="subject-select"
                      value={selectedQuizSubject}
                      onChange={(e) => setSelectedQuizSubject(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-indigo-200 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="">-- Choose academic subject --</option>
                      {availableQuizSubjects.map((subName) => (
                        <option key={subName} value={subName}>{subName}</option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Submit triggers */}
              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleAddNewSource}
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/15 cursor-pointer text-white"
                >
                  Compile & Save to Notebook
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>

    </div>
  );
}
