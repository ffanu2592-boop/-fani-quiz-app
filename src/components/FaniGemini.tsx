import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, 
  Send, 
  ArrowLeft, 
  Copy, 
  Check, 
  Brain, 
  GraduationCap, 
  Flame, 
  Info,
  Terminal,
  HelpCircle,
  Clock,
  CheckCircle,
  Table,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ChatMessage } from '../types';
import { getApiUrl } from '../apiConfig';

interface FaniGeminiProps {
  onBackToDashboard: () => void;
  stats?: {
    totalXP: number;
    streakDays: number;
  };
}

export default function FaniGemini({ onBackToDashboard, stats }: FaniGeminiProps) {
  const [chatLog, setChatLog] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `👋 Welcome to Fani Gemini AI – the ultimate academic study assistant built exclusively for Fani Quiz students!\n\nI am fully configured to operate in high-intelligence mode. Ask me any STEM/humanities questions, request clear step-by-step explanations, or ask me write custom quiz questions formatted for Fani Quiz!\n\n*This offline-modeled console is optimized under the guidance of our developer **Fanuel Tsegaye 😉***. Check our capsules below to start!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const chatsEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    chatsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatLog, isLoading]);

  const handleSendMessage = async (overrideText?: string) => {
    const textToSend = (overrideText || chatInput).trim();
    if (!textToSend) return;

    if (isLoading) return;

    // Create user message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatLog(prev => [...prev, userMsg]);
    if (!overrideText) setChatInput('');
    setIsLoading(true);

    try {
      const response = await fetch(getApiUrl('/api/gemini/student'), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: textToSend,
          history: chatLog.filter(c => c.id !== 'welcome')
        })
      });

      const data = await response.json();
      if (data?.error) {
        throw new Error(data.error);
      }

      const botMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'I processed that successfully but produced empty output. Try asking me a different study question!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setChatLog(prev => [...prev, botMsg]);
    } catch (e: any) {
      const errorMsg: ChatMessage = {
        id: `err-${Date.now()}`,
        role: 'assistant',
        content: `⚠️ Failed to get advice: ${e?.message || 'Check your internet connection or active Gemini API key in secrets.'}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatLog(prev => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Student Capsule Suggestions
  const CAPSULES = [
    {
      label: '🧬 Explain Photosynthesis',
      prompt: 'Can you explain the light-dependent and light-independent cycles of photosynthesis in simple terms with a relatable analogy for high school students?'
    },
    {
      label: '📐 calculus derivatives',
      prompt: 'Give me a step-by-step mathematical explanation of how to calculate the derivative of f(x) = 3x^2 + 5x - 7 and what it physically represents.'
    },
    {
      label: '✍️ Create Biology Qs (CSV)',
      prompt: 'Please generate 3 multiple choice questions for Biology cell division (Mitosis vs Meiosis) formatted strictly in the CSV template header so I can paste it into Fani Quiz.'
    },
    {
      label: '🧙‍♂️ Who is Fanuel?',
      prompt: 'Tell me about Fani Quiz app, its key features, and give a big, fantastic credit shout-out to its genius creator Fanuel Tsegaye 😉!'
    }
  ];

  return (
    <div className="flex-1 flex flex-col p-4 text-slate-100 select-none max-h-full overflow-hidden">
      {/* Brand Header */}
      <div className="flex items-center justify-between mb-3 shrink-0">
        <div className="flex items-center gap-1.5 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-indigo-500/20 px-3 py-1 rounded-full text-indigo-400">
          <Cpu className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span className="text-[10px] uppercase font-mono font-black tracking-widest">Fani Gemini Core v2.5</span>
        </div>
        <button
          onClick={onBackToDashboard}
          className="text-slate-400 hover:text-white flex items-center gap-1 text-xs font-bold cursor-pointer transition-colors"
          id="btn-gemini-back"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Home Dashboard</span>
        </button>
      </div>

      {/* Main Console Layout */}
      <div className="flex-1 bg-slate-900/60 border border-slate-800/85 rounded-[22px] flex flex-col overflow-hidden min-h-0 min-w-0">
        
        {/* Connection status line */}
        <div className="px-4 py-2 bg-slate-950/80 border-b border-slate-850 text-[10px] flex items-center justify-between font-mono text-slate-400 shrink-0">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span>STUDENT ENGINE STATE: <span className="text-emerald-400 font-bold">READY</span></span>
          </div>
          <div className="text-[9px] text-indigo-400 uppercase tracking-wider font-bold">
            ⚡ Gemini 3.5 Aided
          </div>
        </div>

        {/* Chat Scrolling Container */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar min-h-0 bg-slate-950/20">
          {chatLog.map((msg) => {
            const isBot = msg.role === 'assistant';
            const isCopyActive = copiedId === msg.id;

            return (
              <div 
                key={msg.id} 
                className={`flex ${isBot ? 'justify-start' : 'justify-end'} animate-fadeIn`}
              >
                <div className={`max-w-[90%] rounded-2xl p-3.5 relative border ${
                  isBot 
                    ? 'bg-slate-900 border-slate-800 text-slate-200 rounded-tl-none pr-10' 
                    : 'bg-gradient-to-tr from-indigo-900 to-blue-900/90 border-indigo-500/30 text-white rounded-tr-none'
                }`}>
                  {/* Subtle Speaker Tag */}
                  <span className="text-[8.5px] uppercase font-mono font-black text-slate-500 tracking-wider block mb-1">
                    {isBot ? 'Fani Gemini AI' : 'Student Study Node'}
                  </span>

                  {/* Formatting code content inside a clean custom styling helper */}
                  <p className="text-xs font-sans font-medium leading-relaxed whitespace-pre-wrap selection:bg-indigo-500 selection:text-white">
                    {msg.content}
                  </p>

                  <span className="text-[8px] font-mono text-slate-500 block text-right mt-2 select-none">
                    {msg.timestamp}
                  </span>

                  {/* Floating Action Buttons */}
                  {isBot && (
                    <button
                      onClick={() => handleCopyMessage(msg.id, msg.content)}
                      className="absolute top-3 right-3 p-1.5 bg-slate-950 hover:bg-slate-850 text-slate-400 hover:text-white rounded-lg border border-slate-800 transition-all cursor-pointer"
                      title="Copy response body"
                    >
                      {isCopyActive ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    </button>
                  )}
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-none p-3.5 max-w-[85%] text-xs shadow flex items-center gap-3 text-slate-400 animate-pulse">
                <div className="w-4 h-4 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin shrink-0" />
                <span className="font-mono text-[10.5px]">Gemini 3.5 is analyzing parameters offline on browser WebGL core...</span>
              </div>
            </div>
          )}

          <div ref={chatsEndRef} />
        </div>

        {/* Suggestion Capsules segment */}
        <div className="p-3 bg-slate-950/60 border-t border-slate-850 shrink-0">
          <div className="text-[9px] font-black font-mono text-slate-500 uppercase tracking-widest mb-1.5 flex items-center gap-1">
            <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
            <span>Quick Study Capsules Input</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {CAPSULES.map((cap, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(cap.prompt)}
                disabled={isLoading}
                className="p-2 border border-slate-850 bg-slate-950 hover:bg-slate-900 hover:border-slate-800 text-slate-300 hover:text-white text-left rounded-xl text-[10.5px] transition-all cursor-pointer disabled:opacity-50 truncate font-semibold"
                id={`btn-capsule-${idx}`}
              >
                {cap.label}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Shell input tray */}
        <div className="p-3 bg-slate-950 border-t border-slate-850 flex gap-2 shrink-0">
          <input
            type="text"
            id="gemini-input-field"
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSendMessage();
            }}
            placeholder="Ask any study question, solve problem, or request custom CSV quizzes..."
            disabled={isLoading}
            className="flex-1 bg-slate-900/60 border border-slate-800 text-white placeholder-slate-600 px-3.5 py-2.5 rounded-xl text-xs focus:outline-none focus:border-indigo-500 transition-all"
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={!chatInput.trim() || isLoading}
            className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs rounded-xl hover:opacity-90 active:scale-95 transition-all outline-none border-none cursor-pointer disabled:opacity-40 flex items-center justify-center shrink-0"
            id="btn-gemini-send"
          >
            <Send className="w-4 h-4 ml-0.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
