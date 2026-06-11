import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowLeft, 
  RotateCcw, 
  MoreVertical, 
  Flame, 
  Trophy, 
  TrendingUp, 
  Sparkles, 
  FileSpreadsheet, 
  Info, 
  X, 
  Award, 
  Smile, 
  CheckCircle2, 
  ChevronRight,
  ShieldAlert,
  HelpCircle,
  Brain
} from 'lucide-react';
import AppIcon from './AppIcon';

interface AndroidFrameProps {
  children: React.ReactNode;
  title?: string;
  onBack?: () => void;
  onRestartQuest?: () => void;
  stats?: {
    totalXP: number;
    streakDays: number;
    lastActiveDate: string | null;
    completedQuizzesCount: number;
  };
  onNavigate?: (view: 'dashboard' | 'csv_manager' | 'stats' | 'quiz_play' | 'results' | 'notebook_lm' | 'fani_gemini') => void;
}

export default function AndroidFrame({ 
  children, 
  title, 
  onBack, 
  onRestartQuest, 
  stats = { totalXP: 0, streakDays: 0, lastActiveDate: null, completedQuizzesCount: 0 },
  onNavigate 
}: AndroidFrameProps) {
  const [time, setTime] = useState<string>('12:00');
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [aboutOpen, setAboutOpen] = useState<boolean>(false);
  const [progressOpen, setProgressOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Auto-clock time updates
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  // Close menus on clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute scholar rankings based on student performance
  const scoreLevel = Math.floor(stats.totalXP / 100) + 1;
  const currentLevelXp = stats.totalXP % 100;
  
  let rankTitle = "Starter Neophyte 🎓";
  if (scoreLevel >= 15) rankTitle = "Ultimate Polymath 🌟";
  else if (scoreLevel >= 10) rankTitle = "Grand Scholar Master 🧙‍♂️";
  else if (scoreLevel >= 6) rankTitle = "Elite Academician 🧠";
  else if (scoreLevel >= 3) rankTitle = "Dedicated Researcher 🧬";

  return (
    <div className="min-h-screen bg-[#110703] flex items-center justify-center p-0 md:p-8 font-sans select-none relative overflow-hidden walnut-wood-canvas">
      
      {/* Main Phone Emulator Container - Wood-Bezel framed on Desktop, Fullscreen on Mobile */}
      <div className="relative w-full max-w-sm h-screen md:h-[750px] bg-[#1a0a04] border border-[#2d160a] md:wood-bezel flex flex-col overflow-hidden transition-all duration-300">
        
        {/* App Emulator Header (Teak styled mini header) */}
        <div className="w-full h-12 border-b border-[#3c1e0a] bg-[#1a0a04] flex items-center justify-between px-3 shrink-0 z-40 select-none relative shadow">
          <div className="flex items-center gap-1.5">
            {onBack ? (
              <button
                onClick={onBack}
                className="p-1 hover:bg-[#32170b] rounded-full text-amber-500 hover:text-amber-400 transition-colors cursor-pointer"
                aria-label="Go back"
                id="btn-android-back"
              >
                <ArrowLeft className="w-4.5 h-4.5" />
              </button>
            ) : (
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-1 hover:bg-[#32170b] rounded-lg text-amber-500 hover:text-amber-400 transition-all cursor-pointer"
                aria-label="Open App Menu"
                id="btn-android-menu"
              >
                <MoreVertical className="w-4.5 h-4.5 text-amber-500" />
              </button>
            )}

            {!onBack && <AppIcon size={18} withConfetti={true} className="mr-0.5" />}

            <h1 className="font-display font-black text-xs tracking-wider text-amber-100 uppercase">
              {title || "Fani Quiz"}
            </h1>
          </div>
            
            {/* Mock clock on study interface */}
            <div className="flex items-center gap-1 text-[10px] font-mono text-amber-400/80 font-bold">
              <span>{time}</span>
            </div>

            {/* Dropdown Menu Overlay */}
            {menuOpen && (
              <div 
                ref={menuRef}
                className="absolute left-3 top-11 w-64 bg-[#1e0a03]/98 backdrop-blur-xl border border-[#48230f] rounded-2xl p-3 shadow-2xl shadow-black/90 z-50 animate-fadeIn"
                id="fani-dropdown-menu"
              >
                <div className="space-y-2">
                  {/* Progress status block */}
                  <div 
                    onClick={() => { setProgressOpen(true); setMenuOpen(false); }}
                    className="bg-[#2a1307] border border-[#52270f] rounded-xl p-2.5 hover:border-[#6a3413] transition-all cursor-pointer text-left"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[9.5px] text-[#fbca5f] font-bold uppercase tracking-wider">Level Status</span>
                      <span className="text-[9px] bg-[#fbca5f]/10 border border-[#fbca5f]/20 text-[#fbca5f] px-1.5 rounded-full font-bold">Lvl {scoreLevel}</span>
                    </div>
                    <div className="text-xs font-black text-white mt-1">Level {scoreLevel} Student</div>
                    <div className="text-[10px] text-amber-200/60 font-mono italic mt-0.5">{rankTitle}</div>
                    
                    {/* Progress slider bar */}
                    <div className="w-full h-1.5 bg-[#120501] rounded-full mt-2 overflow-hidden border border-[#3e1e0a]">
                      <div className="h-full bg-gradient-to-r from-amber-500 to-amber-300 rounded-full" style={{ width: `${currentLevelXp}%` }} />
                    </div>
                    <div className="flex justify-between items-center text-[8.5px] text-amber-400/40 font-mono mt-1">
                      <span>{currentLevelXp}/100 XP</span>
                      <span className="text-[#fbca5f]">Details &rarr;</span>
                    </div>
                  </div>

                  {/* Core Options List */}
                  <div className="pt-2 border-t border-[#48230f] space-y-1">
                    
                    <button
                      onClick={() => { setProgressOpen(true); setMenuOpen(false); }}
                      className="w-full px-3 py-2 hover:bg-[#32170b] border border-transparent hover:border-[#52270f] rounded-xl text-left text-xs font-semibold text-amber-100 hover:text-white flex items-center justify-between transition-all cursor-pointer"
                      id="menu-item-level-progress"
                    >
                      <div className="flex items-center gap-2">
                        <Flame className="w-4 h-4 text-amber-500" />
                        <span>Scholar Progress</span>
                      </div>
                      <span className="text-[8.5px] font-mono text-amber-400 font-bold">{stats.streakDays}d streak</span>
                    </button>

                    <button
                      onClick={() => { if (onNavigate) onNavigate('stats'); setMenuOpen(false); }}
                      className="w-full px-3 py-2 hover:bg-[#32170b] border border-transparent hover:border-[#52270f] rounded-xl text-left text-xs font-semibold text-amber-100 hover:text-white flex items-center justify-between transition-all cursor-pointer"
                      id="menu-item-analytics"
                    >
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-emerald-500" />
                        <span>Custom Analytics</span>
                      </div>
                      <ChevronRight className="w-3 h-3 text-amber-600" />
                    </button>

                    <button
                      onClick={() => { if (onNavigate) onNavigate('fani_gemini'); setMenuOpen(false); }}
                      className="w-full px-3 py-2 hover:bg-[#32170b] border border-transparent hover:border-[#52270f] rounded-xl text-left text-xs font-semibold text-amber-100 hover:text-white flex items-center justify-between transition-all cursor-pointer"
                      id="menu-item-fani-gemini"
                    >
                      <div className="flex items-center gap-2">
                        <Brain className="w-3.5 h-3.5 text-violet-400 font-bold" />
                        <span>Fani Gemini AI</span>
                      </div>
                      <span className="text-[8px] bg-violet-500/20 border border-violet-500/30 text-violet-300 px-1.5 rounded-full font-bold uppercase tracking-wider font-mono">Expert</span>
                    </button>

                    <button
                      onClick={() => { if (onNavigate) onNavigate('notebook_lm'); setMenuOpen(false); }}
                      className="w-full px-3 py-2 hover:bg-[#32170b] border border-transparent hover:border-[#52270f] rounded-xl text-left text-xs font-semibold text-amber-100 hover:text-white flex items-center justify-between transition-all cursor-pointer"
                      id="menu-item-notebooklm"
                    >
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                        <span>NotebookLM Copilot</span>
                      </div>
                      <span className="text-[8px] bg-indigo-550/20 border border-indigo-550/30 text-indigo-300 px-1 rounded-full font-bold">Smart</span>
                    </button>

                    <button
                      onClick={() => { if (onNavigate) onNavigate('csv_manager'); setMenuOpen(false); }}
                      className="w-full px-3 py-2 hover:bg-[#32170b] border border-transparent hover:border-[#52270f] rounded-xl text-left text-xs font-semibold text-amber-100 hover:text-white flex items-center justify-between transition-all cursor-pointer"
                      id="menu-item-load-csv"
                    >
                      <div className="flex items-center gap-2">
                        <FileSpreadsheet className="w-4 h-4 text-sky-400" />
                        <span>Load CSV Database</span>
                      </div>
                      <ChevronRight className="w-3 h-3 text-amber-600" />
                    </button>

                    <button
                      onClick={() => { setAboutOpen(true); setMenuOpen(false); }}
                      className="w-full px-3 py-2 hover:bg-[#32170b] border border-[#52270f] rounded-xl text-left text-xs font-semibold text-amber-200 hover:text-white flex items-center gap-2 transition-all cursor-pointer"
                      id="menu-item-about-app"
                    >
                      <Info className="w-4 h-4 text-amber-500" />
                      <span>User Credit & About</span>
                    </button>

                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Screen/View Content Space */}
          <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col bg-[#160a04] relative">
            {children}
          </div>

          {/* Mock Android Home Navigation gest bar */}
          <div className="w-full h-5 bg-[#100501] shrink-0 flex items-center justify-center select-none pb-0.5">
            <div className="w-24 h-1 bg-amber-900 rounded-full" />
          </div>
        </div>

      {/* MODAL 1: ABOUT APP (Credits to Fanuel Tsegaye 😉) */}
      {aboutOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4 select-none animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-[28px] w-full max-w-sm p-6 relative shadow-2xl overflow-hidden">
            {/* Soft decorative visual glow */}
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />
            
            <button 
              onClick={() => setAboutOpen(false)}
              className="absolute top-4 right-4 p-1.5 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-all cursor-pointer"
              id="btn-about-close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <AppIcon size={64} withConfetti={true} />
              </div>

              <div>
                <h3 className="font-display font-black text-lg tracking-wide text-white uppercase">Fani Quiz Applet</h3>
                <span className="text-[10px] font-bold font-mono bg-indigo-500/15 text-indigo-400 px-2 py-0.5 rounded-full uppercase tracking-wider select-none">
                  Student Premium v2.5
                </span>
              </div>

              <div className="border border-indigo-500/10 bg-indigo-500/5 p-3 rounded-2xl relative">
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Creator & Developer</p>
                <p className="text-base font-black text-amber-400 font-display mt-0.5">Fanuel Tsegaye 😉</p>
                <p className="text-[10px] text-slate-400 italic mt-1 leading-relaxed">
                  "Giving credit to the original architect of the beautiful local study workflows."
                </p>
              </div>

              <div className="space-y-2 text-left text-[11px] text-slate-300 leading-relaxed bg-slate-950 p-3.5 rounded-xl border border-slate-850 max-h-48 overflow-y-auto custom-scrollbar">
                <p className="text-indigo-400 font-bold mb-1">About local Offline Intelligence:</p>
                <p>
                  🚀 <strong>100% Offline AI</strong>: Fani Quiz runs model weights right inside your device browser using custom on-device WebGL core technology. No student API keys or network required to convert messy text notes into neat database lists.
                </p>
                <p className="mt-2 text-sky-400 font-bold">App Capabilities:</p>
                <p>
                  • Robust Offline persistence preserving high-scores & streak days.
                </p>
                <p>
                  • Customized analytical logging and performance metric charts.
                </p>
                <p>
                  • Smart interactive NotebookLM flashcards copilots.
                </p>
                <p>
                  • Adaptive relaxed or lightning play modes.
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setAboutOpen(false)}
                  className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-indigo-650 hover:from-blue-700 hover:to-indigo-700 text-xs font-bold text-white rounded-xl transition-all cursor-pointer active:scale-95"
                  id="btn-about-close-confirm"
                >
                  Awesome, got it!
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: DETAILED LEVEL PROGRESS */}
      {progressOpen && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md flex items-center justify-center z-50 p-4 select-none animate-fadeIn">
          <div className="bg-slate-900 border border-slate-800 rounded-[28px] w-full max-w-sm p-6 relative shadow-2xl overflow-hidden">
            <button 
              onClick={() => setProgressOpen(false)}
              className="absolute top-4 right-4 p-1.5 hover:bg-slate-800 rounded-full text-slate-400 hover:text-white transition-all cursor-pointer"
              id="btn-progress-close"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-4">
              <div className="text-center">
                <span className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-full inline-flex items-center justify-center text-indigo-400 mb-3 animate-pulse">
                  <Award className="w-8 h-8" />
                </span>
                <h3 className="font-display font-black text-base text-white uppercase tracking-wide">Scholar Academic Milestone</h3>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">Performance & Rewards Dashboard</p>
              </div>

              {/* Progress Detail Container */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 space-y-3.5">
                <div className="flex justify-between items-center">
                  <div className="flex flex-col">
                    <span className="text-[9px] text-slate-500 font-bold uppercase">Current Rank</span>
                    <span className="text-xs font-extrabold text-amber-400">{rankTitle}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[9px] text-slate-500 font-bold uppercase">Experience</span>
                    <p className="text-xs font-bold text-white">{stats.totalXP} Total XP</p>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-[10px] font-bold text-slate-300 font-mono">
                    <span>Level {scoreLevel} Student</span>
                    <span>Level {scoreLevel + 1}</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full" style={{ width: `${currentLevelXp}%` }} />
                  </div>
                  <div className="text-right text-[9px] text-slate-500 font-mono">
                    {currentLevelXp}/100 XP to the next Scholar milestone
                  </div>
                </div>

                {/* Additional metrics info */}
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-850 text-center font-mono">
                  <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-850">
                    <span className="text-[8px] text-slate-500 uppercase font-black tracking-wider block">Daily Active Streak</span>
                    <span className="text-xs font-bold text-amber-500 flex items-center justify-center gap-1 mt-0.5">
                      <Flame className="w-3.5 h-3.5 fill-amber-500/20" />
                      <span>{stats.streakDays} Days</span>
                    </span>
                  </div>
                  <div className="bg-slate-900/60 p-2 rounded-xl border border-slate-850">
                    <span className="text-[8px] text-slate-500 uppercase font-black tracking-wider block">Quizzes Logged</span>
                    <span className="text-xs font-bold text-blue-400 flex items-center justify-center gap-1 mt-0.5">
                      <Trophy className="w-3.5 h-3.5" />
                      <span>{stats.completedQuizzesCount || 0} Saved</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Badges Earned segment */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Scholar Achievements &amp; Badges</span>
                <div className="grid grid-cols-3 gap-1.5 text-center text-[9px]">
                  <div className="p-2 bg-slate-950 border border-slate-850 rounded-xl flex flex-col items-center">
                    <Smile className="w-4 h-4 text-yellow-400 mb-1" />
                    <span className="font-bold text-slate-200">First Steps</span>
                    <span className="text-[8px] text-slate-500 mt-0.5">10 XP Won</span>
                  </div>
                  <div className={`p-2 border rounded-xl flex flex-col items-center ${stats.streakDays > 0 ? 'bg-slate-950 border-slate-850 text-slate-200' : 'bg-slate-950/20 border-slate-900 opacity-40'}`}>
                    <Flame className="w-4 h-4 text-orange-400 mb-1" />
                    <span className="font-bold">Streak King</span>
                    <span className="text-[8px] text-slate-550 mt-0.5">Active</span>
                  </div>
                  <div className={`p-2 border rounded-xl flex flex-col items-center ${scoreLevel > 1 ? 'bg-slate-950 border-slate-850 text-slate-200' : 'bg-slate-950/20 border-slate-900 opacity-40'}`}>
                    <Trophy className="w-4 h-4 text-amber-400 mb-1" />
                    <span className="font-bold">Elite Scholar</span>
                    <span className="text-[8px] text-slate-550 mt-0.5">{scoreLevel > 1 ? 'Level 2+' : 'Locked'}</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => setProgressOpen(false)}
                  className="w-full py-2.5 bg-gradient-to-r from-blue-600 to-indigo-650 hover:from-blue-700 hover:to-indigo-700 text-xs font-bold text-white rounded-xl transition-all cursor-pointer active:scale-95"
                  id="btn-progress-back"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Decorative Mock Hardware Phone Buttons (Desktop only) */}
      <div className="absolute hidden md:block left-[calc(50%-204px)] top-[calc(50%-140px)] w-1.5 h-20 bg-[#fbca5f] rounded-l-lg shadow-md border-l border-amber-600 z-10" />
      <div className="absolute hidden md:block left-[calc(50%-204px)] top-[calc(50%-60px)] w-1.5 h-12 bg-[#fbca5f] rounded-l-lg shadow-md border-l border-amber-600 z-10" />
      <div className="absolute hidden md:block right-[calc(50%-204px)] top-[calc(50%-150px)] w-1.5 h-14 bg-[#fbca5f] rounded-r-lg shadow-md border-r border-amber-600 z-10" />
    </div>
  );
}
