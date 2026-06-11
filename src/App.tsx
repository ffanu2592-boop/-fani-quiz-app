import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Atom,
  Compass,
  Trophy,
  Brain,
  Award,
  Flame,
  Zap,
  Clock,
  Play,
  RotateCcw,
  Plus,
  FileSpreadsheet,
  AlertCircle,
  HelpCircle,
  ChevronRight,
  TrendingUp,
  X,
  Sparkles,
  BookOpen,
  CheckCircle,
  ChevronLeft,
  Trash2
} from 'lucide-react';

import { Question, Subject, QuizSession, UserStats } from './types';
import { DEFAULT_SUBJECTS, DEFAULT_QUESTIONS } from './data/defaultQuestions';
import AndroidFrame from './components/AndroidFrame';
import CSVManager from './components/CSVManager';
import StatsDashboard from './components/StatsDashboard';
import NotebookLM from './components/NotebookLM';
import FaniGemini from './components/FaniGemini';
import AppIcon from './components/AppIcon';

const COLOR_PRESETS = [
  { name: 'Ocean Blue', value: 'from-blue-650 to-indigo-550 bg-blue-600' },
  { name: 'Emerald Teal', value: 'from-emerald-650 to-teal-550 bg-emerald-600' },
  { name: 'Warm Amber', value: 'from-amber-650 to-orange-550 bg-amber-600' },
  { name: 'Cosmic Purple', value: 'from-purple-650 to-pink-550 bg-purple-600' },
  { name: 'Sunset Rose', value: 'from-rose-650 to-pink-650 bg-rose-600' },
  { name: 'Golden Sunset', value: 'from-yellow-600 to-amber-600 bg-amber-500' },
];

const ICON_PRESETS = ['Brain', 'Atom', 'Compass', 'Trophy', 'BookOpen', 'HelpCircle', 'Zap', 'Award', 'Sparkles', 'Flame'];

export default function App() {
  // --- OFFLINE STATES (STORAGE) ---
  const [questions, setQuestions] = useState<Question[]>([]);
  const [history, setHistory] = useState<QuizSession[]>([]);
  const [stats, setStats] = useState<UserStats>({
    totalXP: 0,
    streakDays: 0,
    lastActiveDate: null,
    completedQuizzesCount: 0,
  });

  const [customSubjects, setCustomSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('fani_custom_subjects');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const [isCreatingSubject, setIsCreatingSubject] = useState<boolean>(false);
  const [newSubjectName, setNewSubjectName] = useState<string>('');
  const [newSubjectDesc, setNewSubjectDesc] = useState<string>('');
  const [newSubjectIcon, setNewSubjectIcon] = useState<string>('Brain');
  const [newSubjectColor, setNewSubjectColor] = useState<string>('from-blue-650 to-indigo-550 bg-blue-600');

  // --- INTERACTIVE NAVIGATION STATES ---
  const [activeView, setActiveView] = useState<'dashboard' | 'csv_manager' | 'stats' | 'quiz_play' | 'results' | 'notebook_lm' | 'fani_gemini'>('dashboard');
  const [isIntroSplash, setIsIntroSplash] = useState<boolean>(true);
  const [showFirstTimeGuide, setShowFirstTimeGuide] = useState<boolean>(false);
  const [guideStep, setGuideStep] = useState<number>(0);
  const [csvInitialTab, setCsvInitialTab] = useState<'upload' | 'paste' | 'template' | 'ai_converter'>('upload');

  // --- QUIZ SELECTION CONFIGS ---
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);
  const [quizMode, setQuizMode] = useState<'timed' | 'relaxed'>('relaxed');
  const [questionLimit, setQuestionLimit] = useState<number | 'all'>(10);
  const [showConfigDrawer, setShowConfigDrawer] = useState<boolean>(false);

  // --- ACTIVE QUIZ SESSION ENGINE STATES ---
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedChoices, setSelectedChoices] = useState<number[]>([]); // indexes of selections
  const [lockedOption, setLockedOption] = useState<boolean>(false);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(30);
  const [showExpl, setShowExpl] = useState<boolean>(false);
  const [quizDurationGains, setQuizDurationGains] = useState<number>(0);
  const [hasFlagged, setHasFlagged] = useState<boolean[]>([]);

  // Timers Refs
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const durationIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // --- INITIAL LOAD & SYNCHRONIZATION ---
  useEffect(() => {
    // 1. Initial Load of Questions
    const savedQuestions = localStorage.getItem('fani_questions');
    if (savedQuestions) {
      try {
        setQuestions(JSON.parse(savedQuestions));
      } catch (e) {
        setQuestions(DEFAULT_QUESTIONS);
      }
    } else {
      setQuestions(DEFAULT_QUESTIONS);
      localStorage.setItem('fani_questions', JSON.stringify(DEFAULT_QUESTIONS));
    }

    // 2. Initial Load of History Logs
    const savedHistory = localStorage.getItem('fani_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) {
        setHistory([]);
      }
    }

    // 3. Initial Load of User Stats Summary
    const savedStats = localStorage.getItem('fani_stats');
    if (savedStats) {
      try {
        setStats(JSON.parse(savedStats));
      } catch (e) {
        // use default init
      }
    }

    // Dismiss splash timer
    const splashTimer = setTimeout(() => {
      setIsIntroSplash(false);
      const guideSeen = localStorage.getItem('fani_first_time_guide_seen');
      if (!guideSeen) {
        setShowFirstTimeGuide(true);
      }
    }, 1800);

    return () => clearTimeout(splashTimer);
  }, []);

  // --- COMPUTE STATISTICS ON CHANGED LOGS ---
  const getSubjectCount = (subName: string) => {
    return questions.filter((q) => q.subject.toLowerCase() === subName.toLowerCase()).length;
  };

  const allSubjects = [...DEFAULT_SUBJECTS, ...customSubjects];

  const currentQuestionsCountBySubject: Record<string, number> = {};
  allSubjects.forEach((sub) => {
    currentQuestionsCountBySubject[sub.name] = getSubjectCount(sub.name);
  });
  // Handle any custom subjects uploaded through CSV as well
  questions.forEach((q) => {
    if (!currentQuestionsCountBySubject[q.subject]) {
      currentQuestionsCountBySubject[q.subject] = 1;
    }
  });

  const getSubjectAverages = (): Record<string, { total: number; correct: number }> => {
    const averages: Record<string, { total: number; correct: number }> = {};
    history.forEach((sess) => {
      if (!averages[sess.subject]) {
        averages[sess.subject] = { total: 0, correct: 0 };
      }
      averages[sess.subject].total += sess.totalQuestions;
      averages[sess.subject].correct += sess.score;
    });
    return averages;
  };

  // --- ACTIONS: CUSTOM CSV UPLOAD PIPELINE ---
  const handleQuestionsLoaded = (newQuestions: Question[], overwrite: boolean) => {
    let updated: Question[];
    if (overwrite) {
      updated = newQuestions;
    } else {
      // Avoid exact ID collisions
      const existingIds = new Set(questions.map(q => q.id));
      const filteredNew = newQuestions.map((q, idx) => {
        if (existingIds.has(q.id)) {
          return { ...q, id: `csv-merge-${idx}-${Date.now()}` };
        }
        return q;
      });
      updated = [...questions, ...filteredNew];
    }
    setQuestions(updated);
    localStorage.setItem('fani_questions', JSON.stringify(updated));
  };

  const handleResetToDefaults = () => {
    if (window.confirm('Restore local database back to default subjects and questions? This wipes custom uploads.')) {
      setQuestions(DEFAULT_QUESTIONS);
      localStorage.setItem('fani_questions', JSON.stringify(DEFAULT_QUESTIONS));
      setCustomSubjects([]);
      localStorage.removeItem('fani_custom_subjects');
    }
  };

  const handleCreateSubject = () => {
    if (!newSubjectName.trim()) {
      alert('Subject name is required.');
      return;
    }
    const exists = allSubjects.some(
      (sub) => sub.name.trim().toLowerCase() === newSubjectName.trim().toLowerCase()
    );
    if (exists) {
      alert('A subject with this name already exists.');
      return;
    }

    const newSubject: Subject = {
      name: newSubjectName.trim(),
      description: newSubjectDesc.trim() || 'Custom user created subject study domain.',
      icon: newSubjectIcon,
      color: newSubjectColor
    };

    const updated = [...customSubjects, newSubject];
    setCustomSubjects(updated);
    localStorage.setItem('fani_custom_subjects', JSON.stringify(updated));

    // Reset fields
    setNewSubjectName('');
    setNewSubjectDesc('');
    setNewSubjectIcon('Brain');
    setNewSubjectColor('from-blue-650 to-indigo-550 bg-blue-600');
    setIsCreatingSubject(false);
  };

  // --- STREAK MANAGEMENT ---
  const computeUpdatedStatsWithNewQuiz = (scoreEarned: number, totalQCount: number): UserStats => {
    const todayStr = new Date().toDateString();
    const lastActive = stats.lastActiveDate;
    let newStreak = stats.streakDays;

    if (!lastActive) {
      newStreak = 1;
    } else {
      const lastActiveDate = new Date(lastActive);
      const todayDate = new Date(todayStr);
      const diffTime = Math.abs(todayDate.getTime() - lastActiveDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        newStreak += 1;
      } else if (diffDays > 1) {
        newStreak = 1; // broken
      }
    }

    const xpGained = scoreEarned * 15 + (newStreak > 1 ? newStreak * 5 : 0);

    const updated: UserStats = {
      totalXP: stats.totalXP + xpGained,
      streakDays: newStreak,
      lastActiveDate: todayStr,
      completedQuizzesCount: stats.completedQuizzesCount + 1,
    };

    setStats(updated);
    localStorage.setItem('fani_stats', JSON.stringify(updated));
    return updated;
  };

  // --- ENGINE: INIT QUIZ ---
  const startQuizSession = () => {
    if (!selectedSubject) return;

    // Filter questions matching subject
    const subjectPool = questions.filter(
      (q) => q.subject.toLowerCase() === selectedSubject.name.toLowerCase()
    );

    if (subjectPool.length === 0) {
      alert(`There are no questions preloaded for ${selectedSubject.name}. Go to CSV Manager to import!`);
      return;
    }

    // Shuffle pool
    const shuffled = [...subjectPool].sort(() => 0.5 - Math.random());

    // Slice based on questionLimit
    const limit = questionLimit === 'all' ? shuffled.length : Math.min(questionLimit, shuffled.length);
    const selected = shuffled.slice(0, limit);

    setQuizQuestions(selected);
    setCurrentQuestionIndex(0);
    setSelectedChoices([]);
    setLockedOption(false);
    setHasFlagged(new Array(selected.length).fill(false));
    setSecondsRemaining(30);
    setShowExpl(false);
    setQuizDurationGains(0);

    setShowConfigDrawer(false);
    setActiveView('quiz_play');

    // Start timer tickers
    setupTimers(selected.length);
  };

  const setupTimers = (totalQuestionsCount: number) => {
    stopTimers();

    // Overall duration ticker
    durationIntervalRef.current = setInterval(() => {
      setQuizDurationGains((prev) => prev + 1);
    }, 1000);

    // Timed Mode Per-Question Countdown
    if (quizMode === 'timed') {
      setSecondsRemaining(30);
      timerRef.current = setInterval(() => {
        setSecondsRemaining((prev) => {
          if (prev <= 1) {
            // Out of time trigger automatic wrong answer choice index -1
            handleAutoTimeout();
            return 30;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };

  const stopTimers = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (durationIntervalRef.current) clearInterval(durationIntervalRef.current);
  };

  const handleAutoTimeout = () => {
    // Lock response
    setLockedOption(true);
    setSelectedChoices((prev) => [...prev, -1]); // -1 represents timed out
    setShowExpl(true);
    
    // Pause timer ticker for explanation reading
    if (timerRef.current) clearInterval(timerRef.current);
  };

  // --- SELECT OPTION CALL ---
  const handleSelectOption = (optionIndex: number) => {
    if (lockedOption) return;

    setLockedOption(true);
    setSelectedChoices((prev) => [...prev, optionIndex]);
    setShowExpl(true);

    // Pause timer ticker
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const handleSkipQuestion = () => {
    if (lockedOption) return;

    setLockedOption(true);
    setSelectedChoices((prev) => [...prev, -2]); // -2 represents skipped
    setShowExpl(true);

    // Pause timer ticker
    if (timerRef.current) clearInterval(timerRef.current);
  };

  // --- ENGINE: PROGRESS TO NEXT QUESTION ---
  const handleNextQuestion = () => {
    setShowExpl(false);

    const isLastQuestion = currentQuestionIndex === quizQuestions.length - 1;
    if (isLastQuestion) {
      finishAndLogQuiz();
    } else {
      setCurrentQuestionIndex((prev) => prev + 1);
      setLockedOption(false);

      // Reset timer countdown
      if (quizMode === 'timed') {
        setSecondsRemaining(30);
        // Resume timer
        timerRef.current = setInterval(() => {
          setSecondsRemaining((prev) => {
            if (prev <= 1) {
              handleAutoTimeout();
              return 30;
            }
            return prev - 1;
          });
        }, 1000);
      }
    }
  };

  // --- FLAG / BOOKMARK QUESTION ---
  const toggleFlagActive = () => {
    setHasFlagged((prev) => {
      const copy = [...prev];
      copy[currentQuestionIndex] = !copy[currentQuestionIndex];
      return copy;
    });
  };

  // --- SCOREBOARD SYNCHRONIZATION ---
  const finishAndLogQuiz = () => {
    stopTimers();

    if (!selectedSubject) return;

    // Evaluate correct answers count
    let correctSum = 0;
    const finalAnswersMapped = quizQuestions.map((q, idx) => {
      const choice = selectedChoices[idx];
      const isCorrect = choice === q.correctAnswerIndex;
      if (isCorrect) correctSum++;

      return {
        questionText: q.questionText,
        options: q.options,
        correctAnswerIndex: q.correctAnswerIndex,
        userChoiceIndex: choice,
        isCorrect,
        explanation: q.explanation,
      };
    });

    const newSession: QuizSession = {
      id: `session-${Date.now()}`,
      dateTime: new Date().toISOString(),
      subject: selectedSubject.name,
      totalQuestions: quizQuestions.length,
      score: correctSum,
      mode: quizMode,
      durationSeconds: quizDurationGains,
      answers: finalAnswersMapped,
    };

    // Save in storage
    const updatedHistory = [...history, newSession];
    setHistory(updatedHistory);
    localStorage.setItem('fani_history', JSON.stringify(updatedHistory));

    // Update daily streak and XP
    computeUpdatedStatsWithNewQuiz(correctSum, quizQuestions.length);

    setActiveView('results');
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you absolute sure you want to permanent delete your historic performance logs? This cannot be undone.')) {
      setHistory([]);
      localStorage.removeItem('fani_history');
      setStats({
        totalXP: 0,
        streakDays: 0,
        lastActiveDate: null,
        completedQuizzesCount: 0,
      });
      localStorage.removeItem('fani_stats');
    }
  };

  // Clean trackers on unmount
  useEffect(() => {
    return () => {
      stopTimers();
    };
  }, []);

  // Subject Icon Map
  const getSubjectIconElement = (iconName: string, css: string) => {
    switch (iconName) {
      case 'Atom': return <Atom className={css} />;
      case 'Compass': return <Compass className={css} />;
      case 'Trophy': return <Trophy className={css} />;
      case 'Brain': return <Brain className={css} />;
      case 'BookOpen': return <BookOpen className={css} />;
      case 'HelpCircle': return <HelpCircle className={css} />;
      case 'Zap': return <Zap className={css} />;
      case 'Award': return <Award className={css} />;
      case 'Sparkles': return <Sparkles className={css} />;
      case 'Flame': return <Flame className={css} />;
      default: return <BookOpen className={css} />;
    }
  };

  // Get active selected subject current question count
  const getSelectedSubjectMaxQuestions = () => {
    if (!selectedSubject) return 0;
    return getSubjectCount(selectedSubject.name);
  };

  return (
    <AndroidFrame
      title={
        activeView === 'dashboard' ? 'Fani Quiz' : 
        activeView === 'fani_gemini' ? 'Fani Gemini AI' : 
        activeView === 'csv_manager' ? 'CSV Database' : 
        activeView === 'stats' ? 'Analytics Log' : 
        selectedSubject?.name || 'Fani Quiz'
      }
      stats={stats}
      onNavigate={(view) => {
        if (view === 'csv_manager') {
          setCsvInitialTab('upload');
        }
        setActiveView(view);
      }}
      onBack={
        activeView === 'dashboard'
          ? undefined
          : () => {
              stopTimers();
              setActiveView('dashboard');
            }
      }
      onRestartQuest={
        activeView === 'quiz_play'
          ? () => {
              if (window.confirm('Restart current session? Current answers will be lost.')) {
                startQuizSession();
              }
            }
          : undefined
      }
    >
      {/* Dynamic Animated Views */}
      <AnimatePresence mode="wait">
        
        {/* VIEW 1: INTRO SPLASH */}
        {isIntroSplash && (
          <motion.div
            key="splash"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
            className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center z-[100] text-center"
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 100 }}
              className="flex items-center justify-center relative"
            >
              <AppIcon size={96} withConfetti={true} className="filter drop-shadow-lg" />
            </motion.div>
            
            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="font-display font-black text-3xl tracking-tight text-white mt-6"
            >
              FANI QUIZ
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              transition={{ delay: 0.6 }}
              className="text-xs text-slate-400 font-medium tracking-widest uppercase mt-2"
            >
              Premium Offline Android Engine
            </motion.p>

            <div className="absolute bottom-12 flex flex-col items-center">
              <div className="w-5 h-5 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-[10px] text-slate-600 font-mono mt-3">Readying Local Tables...</span>
            </div>
          </motion.div>
        )}

         {/* VIEW 2: DASHBOARD */}
        {activeView === 'dashboard' && !isIntroSplash && (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col p-5 select-none"
          >
             {/* POWERFUL FANI GEMINI CO-PILOT BANNER */}
             <div 
               onClick={() => {
                 setActiveView('fani_gemini');
               }}
               className="bg-gradient-to-r from-violet-950/85 via-indigo-950/85 to-blue-950/85 border border-indigo-500/25 rounded-[22px] p-4.5 mb-5 shadow-xl relative overflow-hidden group hover:border-indigo-500/50 transition-all active:scale-[0.99] cursor-pointer"
               id="dashboard-fani-gemini-banner"
             >
               {/* Backlight glow */}
               <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-violet-500/15 to-transparent pointer-events-none blur-xl" />
               
               <div className="flex items-start gap-3">
                 <div className="p-2.5 bg-indigo-500/10 border border-indigo-505/25 rounded-xl text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white transition-all scale-100 group-hover:scale-105 duration-300">
                   <Brain className="w-5 h-5 text-indigo-300 group-hover:text-white" />
                 </div>
                 <div className="flex-1">
                   <div className="flex items-center gap-1.5">
                     <span className="text-[8.5px] font-mono bg-violet-500/20 text-violet-300 border border-violet-500/30 px-2 py-0.5 rounded-full font-bold uppercase tracking-wider animate-pulse">
                       ⚡ FANI GEMINI AI
                     </span>
                     <span className="text-[8.5px] font-mono text-emerald-400 font-bold">● ONLINE COPROCESSOR</span>
                   </div>
                   <h4 className="text-sm font-black text-white mt-1 group-hover:text-indigo-200 transition-colors">
                     Fani Gemini AI Study Partner
                   </h4>
                   <p className="text-[11px] text-slate-300 leading-relaxed mt-1">
                     Ask advanced academic questions, request step-by-step math setups, or generate copy-pasteable custom question banks! Created by Fanuel Tsegaye 😉
                   </p>
                   <div className="flex items-center gap-1 text-[10px] text-violet-400 font-bold mt-2.5 font-mono group-hover:translate-x-1 transition-transform duration-305">
                     <span>Launch Smart Copilot &rarr;</span>
                   </div>
                 </div>
               </div>
             </div>

            {/* Grid of Subject Cards Header */}
            <div className="flex items-center justify-between mb-3.5">
              <div className="flex items-center gap-1.5">
                <div className="flex flex-col select-none pr-1">
                  <span className="text-[9px] font-black leading-none text-[#fbca5f]/80 uppercase tracking-wider">Academic</span>
                  <span className="text-[9px] font-black leading-none text-[#fbca5f]/80 uppercase tracking-wider mt-0.5">Subjects</span>
                </div>
                <button
                  onClick={() => setIsCreatingSubject(true)}
                  className="px-2 py-1 bg-amber-100 hover:bg-amber-200 border border-amber-950/20 rounded-full text-[9px] font-black text-[#311504] flex items-center gap-1 transition-all cursor-pointer shadow-sm"
                  id="btn-trigger-add-subject"
                >
                  <Plus className="w-2.5 h-2.5 font-black" />
                  <span>Create New</span>
                </button>
              </div>
              <span className="text-[8.5px] font-mono text-[#fbca5f]/80 font-bold uppercase">Select subject to play &rarr;</span>
            </div>

            {/* Grid of Subject Cards */}
            <div className="space-y-3 flex-1">
              {allSubjects.map((sub) => {
                const loadedCount = getSubjectCount(sub.name);
                const isCustom = customSubjects.some(c => c.name.toLowerCase() === sub.name.toLowerCase());
                
                // Color mapper for subject backgrounds as in uploaded image
                const getSubjectBgColorClass = (subName: string) => {
                  switch (subName.toLowerCase()) {
                    case 'biology': return 'bg-[#30757a]';
                    case 'maths': return 'bg-[#2b5a8f]';
                    case 'chemistry': return 'bg-[#be692a]';
                    case 'physics': return 'bg-[#625ea4]';
                    default: return 'bg-[#a1742a]';
                  }
                };

                return (
                  <div
                    key={sub.name}
                    onClick={() => {
                       setSelectedSubject(sub);
                       setShowConfigDrawer(true);
                    }}
                    className="p-4 cork-card rounded-2xl w-full text-left transition-all hover:scale-[1.01] flex items-center justify-between group cursor-pointer relative overflow-hidden"
                  >
                    {/* Active hover wood inlay indicator */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#2b1407] opacity-0 group-hover:opacity-100 transition-opacity rounded-l-md" />

                    <div className="flex items-start gap-4">
                      {/* Robust wood border surrounding the brightly colored Solid Subject Square */}
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center shadow-md grow-0 shrink-0 border-2 border-[#48230f] overflow-hidden">
                        <div className={`w-full h-full flex items-center justify-center ${getSubjectBgColorClass(sub.name)}`}>
                          <span className="text-white">
                            {getSubjectIconElement(sub.icon, 'w-5 h-5')}
                          </span>
                        </div>
                      </div>
                      <div className="flex-1 pr-3">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <h4 className="text-sm font-black tracking-wide engraved-text-dark">{sub.name}</h4>
                          <span className="text-[9px] font-mono bg-[#2b1407] text-[#fbca5f] border border-[#52270f] px-1.5 py-0.5 rounded font-black">
                            {loadedCount} Loaded
                          </span>
                          {isCustom && (
                            <span className="text-[8px] font-mono bg-amber-950/20 text-amber-900 border border-amber-900/30 px-1.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                              Custom
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] leading-relaxed mt-1 line-clamp-2 max-w-[210px] engraved-text-subtle font-medium">{sub.description}</p>
                      </div>
                    </div>

                    <div className="flex items-center">
                      {isCustom && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (window.confirm(`Delete custom subject "${sub.name}"? This removes the subject structure but keeps preloaded questions until next reload.`)) {
                              const updated = customSubjects.filter(c => c.name.toLowerCase() !== sub.name.toLowerCase());
                              setCustomSubjects(updated);
                              localStorage.setItem('fani_custom_subjects', JSON.stringify(updated));
                            }
                          }}
                          className="p-1 px-1.5 hover:bg-red-950/20 text-red-950 hover:text-red-750 border border-transparent hover:border-red-900/10 rounded-xl mr-2 transition-all cursor-pointer relative z-20"
                          title="Delete custom subject"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        className="p-2 bg-[#2b1407]/60 hover:bg-[#3f1e0a] border border-[#52270f] rounded-full text-[#fbca5f] group-hover:bg-[#fbca5f] group-hover:text-[#311504] transition-all pointer-events-none"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Cork Styled Add Custom Subject Button Area */}
              <div
                onClick={() => setIsCreatingSubject(true)}
                className="p-4 border-2 border-dashed border-[#5a2e15] bg-[#dfb282]/45 hover:bg-[#dfb282]/85 cork-card rounded-2xl w-full text-center py-5 transition-all active:scale-[0.99] cursor-pointer group flex flex-col items-center justify-center select-none"
                id="btn-dashed-add-subject"
              >
                <div className="w-8 h-8 rounded-full bg-[#2b1407] border border-[#52270f] text-[#fbca5f] group-hover:text-white flex items-center justify-center mb-1.5 transition-colors shadow">
                  <Plus className="w-4 h-4 font-black" />
                </div>
                <span className="text-xs font-black engraved-text-dark transition-colors">Add Custom Subject</span>
                <span className="text-[10px] engraved-text-subtle mt-1 font-mono font-bold leading-normal">Formulate a custom study domain and load trivia modules</span>
              </div>
            </div>

            {/* Helpful Quick Tip Footer */}
            <div className="mt-6 border border-slate-800/80 bg-slate-900/30 p-3 rounded-2xl flex items-start gap-3">
              <AlertCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  <strong>Database Tip:</strong> Pre-populated with default academic questions. To fully enjoy <strong>50 questions per subject</strong>, select "Load CSV", grab our template, and feed the CSV uploader.
                </p>
              </div>
            </div>

            {/* CREATE SUBJECT OVERLAY */}
            <AnimatePresence>
              {isCreatingSubject && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-slate-950/80 backdrop-blur-md z-[60] flex items-end justify-center"
                  id="create-subject-modal-backdrop"
                >
                  <motion.div
                    initial={{ y: 200, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 200, opacity: 0 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                    className="bg-slate-900 border-t border-slate-800 w-full rounded-t-[28px] p-6 shadow-2xl overflow-y-auto max-h-[92%] select-none"
                    id="create-subject-modal-content"
                  >
                    <div className="flex items-center justify-between mb-4.5">
                      <div>
                        <h4 className="text-sm font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                          <Plus className="w-4 h-4 text-indigo-400" />
                          <span>New Study Domain</span>
                        </h4>
                        <p className="text-[10px] text-slate-400 mt-0.5 font-mono">Extend the database with a custom curriculum</p>
                      </div>
                      <button
                        onClick={() => {
                          setIsCreatingSubject(false);
                          setNewSubjectName('');
                          setNewSubjectDesc('');
                        }}
                        className="px-2 py-2 bg-slate-950 hover:bg-slate-850 border border-slate-800/80 text-slate-400 rounded-full cursor-pointer transition-all"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="space-y-4">
                      {/* Subject Name Input */}
                      <div>
                        <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5 font-bold">
                          Subject Name *
                        </label>
                        <input
                          type="text"
                          maxLength={25}
                          placeholder="e.g. History, Geography, Art"
                          value={newSubjectName}
                          onChange={(e) => setNewSubjectName(e.target.value)}
                          className="w-full bg-slate-950/65 border border-slate-800/80 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-indigo-500/50 transition-all font-semibold"
                        />
                      </div>

                      {/* Subject Description Input */}
                      <div>
                        <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5 font-bold">
                          Short Description
                        </label>
                        <textarea
                          maxLength={120}
                          placeholder="What topics are covered in this subject?"
                          value={newSubjectDesc}
                          onChange={(e) => setNewSubjectDesc(e.target.value)}
                          className="w-full bg-slate-950/65 border border-slate-800/80 rounded-xl px-4 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500/50 transition-all h-16 resize-none"
                        />
                      </div>

                      {/* Theme Colors Grid */}
                      <div>
                        <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5 font-bold">
                          Visual Theme Color
                        </label>
                        <div className="grid grid-cols-6 gap-2">
                          {COLOR_PRESETS.map((preset) => {
                            const isSelected = newSubjectColor === preset.value;
                            return (
                              <button
                                key={preset.name}
                                type="button"
                                onClick={() => setNewSubjectColor(preset.value)}
                                className={`h-8 rounded-lg bg-gradient-to-tr ${preset.value} relative border-2 transition-all flex items-center justify-center cursor-pointer ${
                                  isSelected ? 'border-indigo-400 scale-[1.04] shadow-md shadow-slate-950' : 'border-transparent opacity-65 hover:opacity-100'
                                }`}
                                title={preset.name}
                              >
                                {isSelected && (
                                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Icon presetter selection */}
                      <div>
                        <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest mb-1.5 font-bold">
                          Subject Symbol Icon
                        </label>
                        <div className="grid grid-cols-5 gap-2.5">
                          {ICON_PRESETS.map((ico) => {
                            const isSelected = newSubjectIcon === ico;
                            return (
                              <button
                                key={ico}
                                type="button"
                                onClick={() => setNewSubjectIcon(ico)}
                                className={`p-2 rounded-xl bg-slate-950 border transition-all cursor-pointer flex items-center justify-center ${
                                  isSelected
                                    ? 'border-indigo-500/80 bg-indigo-500/10 text-indigo-400 scale-[1.03]'
                                    : 'border-slate-800/60 text-slate-500 hover:text-slate-300 hover:border-slate-700'
                                }`}
                              >
                                {getSubjectIconElement(ico, 'w-4 h-4')}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Submit Actions Button Box */}
                      <div className="pt-2 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            setIsCreatingSubject(false);
                            setNewSubjectName('');
                            setNewSubjectDesc('');
                          }}
                          className="flex-1 bg-slate-950 hover:bg-slate-850 text-slate-400 hover:text-white border border-slate-850 font-black text-xs py-3 rounded-xl transition-all cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={handleCreateSubject}
                          className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-black text-xs py-3 rounded-xl transition-all shadow-md shadow-slate-950/50 cursor-pointer"
                        >
                          Save Subject
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* VIEW 3: CSV MANAGER */}
        {activeView === 'csv_manager' && (
          <motion.div
            key="csv_manager"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col"
          >
            <CSVManager
              onQuestionsLoaded={handleQuestionsLoaded}
              currentQuestionsCountBySubject={currentQuestionsCountBySubject}
              onBackToDashboard={() => setActiveView('dashboard')}
              onRestoreDefaults={handleResetToDefaults}
              initialTab={csvInitialTab}
            />
          </motion.div>
        )}

        {/* VIEW 3.5: NOTEBOOK_LM */}
        {activeView === 'notebook_lm' && (
          <motion.div
            key="notebook_lm"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col overflow-hidden min-h-0"
          >
            <NotebookLM
              questions={questions}
              onBackToDashboard={() => setActiveView('dashboard')}
            />
          </motion.div>
        )}

        {/* VIEW 3.8: FANI_GEMINI AI ASSISTANT */}
        {activeView === 'fani_gemini' && (
          <motion.div
            key="fani_gemini"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col overflow-hidden min-h-0"
          >
            <FaniGemini
              onBackToDashboard={() => setActiveView('dashboard')}
              stats={stats}
            />
          </motion.div>
        )}

        {/* VIEW 4: PERFORMANCE METRICS CENTER */}
        {activeView === 'stats' && (
          <motion.div
            key="stats"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex-1 flex flex-col"
          >
            <StatsDashboard
              history={history}
              stats={stats}
              subjectAverages={getSubjectAverages()}
              onClearHistory={handleClearHistory}
              onBackToDashboard={() => setActiveView('dashboard')}
            />
          </motion.div>
        )}

        {/* VIEW 5: QUIZ PLAY SCREEN */}
        {activeView === 'quiz_play' && quizQuestions.length > 0 && (
          <motion.div
            key="quiz_play"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col p-5 select-none scrollbar-none"
          >
            {/* Play Score & Health Hearts Bar */}
            <div className="flex items-center justify-between mb-4 text-xs">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    if (window.confirm('Leave active session? Current answers won\'t be logged.')) {
                      stopTimers();
                      setActiveView('dashboard');
                    }
                  }}
                  className="px-2.5 py-1 rounded-full border bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-100 font-bold text-[10px] flex items-center gap-1 transition-all active:scale-95 cursor-pointer"
                  id="btn-quiz-back-custom"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Quit</span>
                </button>
                <div className="flex items-center gap-1 bg-slate-900 border border-slate-800 px-3 py-1 rounded-full font-mono font-bold text-indigo-300">
                  <span>Progress:</span>
                  <span className="text-white">{currentQuestionIndex + 1}/{quizQuestions.length}</span>
                </div>
              </div>

              {/* Action Flag Trigger */}
              <button
                onClick={toggleFlagActive}
                className={`px-3 py-1 rounded-full border text-[10px] font-bold transition-all cursor-pointer ${
                  hasFlagged[currentQuestionIndex]
                    ? 'bg-amber-500/15 border-amber-500/40 text-amber-400'
                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
                id="btn-quiz-flag"
              >
                {hasFlagged[currentQuestionIndex] ? '★ Flagged' : '☆ Bookmark'}
              </button>
            </div>

            {/* Quiz Mode Timed Pressure Bar */}
            {quizMode === 'timed' && (
              <div className="mb-4">
                <div className="flex justify-between text-[10px] font-bold text-slate-400 mb-1.5 font-mono">
                  <span>Countdown Clock</span>
                  <span className={secondsRemaining <= 10 ? 'text-red-400 animate-pulse font-black' : 'text-slate-350'}>
                    {secondsRemaining}s
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-900 border border-slate-805 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-1000 rounded-full ${
                      secondsRemaining <= 10 ? 'bg-red-500' : secondsRemaining <= 20 ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${(secondsRemaining / 30) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* Overall session progress indicator line */}
            <div className="w-full h-1 bg-slate-900 rounded-full mb-5 overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / quizQuestions.length) * 100}%` }}
              />
            </div>

            {/* Question card */}
            <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-5 mb-5 relative">
              <span className="absolute -top-3 left-4 bg-blue-600/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-widest font-mono">
                Q.{currentQuestionIndex + 1}
              </span>
              <h2 className="text-sm font-semibold text-white leading-relaxed pt-2">
                {quizQuestions[currentQuestionIndex].questionText}
              </h2>
            </div>

            {/* Interactive Options list */}
            <div className="space-y-2.5 flex-1 select-none">
              {quizQuestions[currentQuestionIndex].options.map((opt, idx) => {
                const choiceAtThisIndex = selectedChoices[currentQuestionIndex];
                const isSelected = choiceAtThisIndex === idx;
                const isCorrect = idx === quizQuestions[currentQuestionIndex].correctAnswerIndex;
                const isLocked = lockedOption;

                // Dynamic style parameters
                let bgBorderTextClass = "bg-slate-900/70 border-slate-800/80 hover:bg-slate-900 text-slate-300 hover:text-white";
                
                if (isLocked) {
                  if (isCorrect) {
                     // highlighted positive
                     bgBorderTextClass = "bg-emerald-500/10 border-emerald-500/40 text-emerald-300 scale-[1.01]";
                  } else if (isSelected) {
                     // wrong selected
                     bgBorderTextClass = "bg-red-500/10 border-red-500/40 text-red-300 shake-anim";
                  } else {
                     // inactive option
                     bgBorderTextClass = "bg-slate-900/30 border-slate-850 text-slate-500 opacity-60";
                  }
                }

                return (
                  <button
                    key={idx}
                    disabled={isLocked}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full p-3.5 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition-all ${bgBorderTextClass} ${
                      !isLocked ? 'active:scale-[0.99] cursor-pointer' : ''
                    }`}
                    id={`btn-option-${idx}`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-lg bg-slate-950 font-mono text-[10px] font-black text-slate-400 flex items-center justify-center border border-slate-800 shrink-0 select-none">
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span className="leading-relaxed truncate max-w-[220px]">{opt}</span>
                    </div>

                    {isLocked && isCorrect && <span className="text-[8.5px] uppercase font-bold text-emerald-400 tracking-wider">Correct</span>}
                    {isLocked && isSelected && !isCorrect && <span className="text-[8.5px] uppercase font-bold text-red-400 tracking-wider">Wrong</span>}
                  </button>
                );
              })}
            </div>

            {/* Action Bottom Nav explanation container */}
            <div className="mt-5 shrink-0 min-h-24 flex flex-col justify-end">
              {showExpl ? (
                <div className="space-y-3">
                  {quizQuestions[currentQuestionIndex].explanation && (
                    <div className="bg-blue-600/15 border border-blue-500/30 p-3 rounded-xl flex items-start gap-2 animate-fadeIn shadow-md">
                      <HelpCircle className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                      <div className="text-slate-200 text-xs leading-relaxed text-left">
                        <strong className="text-blue-300 font-bold">Explanation:</strong>{' '}
                        <span className="text-white font-extrabold">{quizQuestions[currentQuestionIndex].explanation}</span>
                      </div>
                    </div>
                  )}

                  <button
                    onClick={handleNextQuestion}
                    className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/15 text-white text-center transition-all cursor-pointer flex items-center justify-center gap-1"
                    id="btn-quiz-next"
                  >
                    <span>{currentQuestionIndex === quizQuestions.length - 1 ? 'Finish Quiz Session' : 'Continue Next'}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <button
                    onClick={handleSkipQuestion}
                    className="w-full py-3 bg-slate-900 border border-slate-800 text-slate-300 hover:text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1 hover:bg-slate-850 active:scale-95"
                    id="btn-quiz-skip"
                  >
                    <span>Skip Question</span>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </button>
                  <p className="text-[9.5px] text-center text-slate-500 italic">Select an option above to answer, or skip to proceed.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* VIEW 6: RESULTS SUMMARY */}
        {activeView === 'results' && (
          <motion.div
            key="results"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex-1 flex flex-col p-5 text-slate-100 select-none"
          >
            {/* Visual celebration ring container */}
            <div className="flex flex-col items-center justify-center text-center mt-4">
              <div className="relative w-32 h-32 flex items-center justify-center">
                {/* SVG circular progress indicator */}
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    className="text-slate-800"
                    strokeWidth="8"
                    stroke="currentColor"
                    fill="transparent"
                    r="40"
                    cx="50"
                    cy="50"
                  />
                  <circle
                    className="text-emerald-400 transition-all duration-1000"
                    strokeWidth="8"
                    strokeDasharray={250}
                    strokeDashoffset={
                      250 - (250 * (history[history.length - 1]?.score || 0)) / (history[history.length - 1]?.totalQuestions || 1)
                    }
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="40"
                    cx="50"
                    cy="50"
                  />
                </svg>
                
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-2xl font-black font-mono text-white">
                    {Math.round(((history[history.length - 1]?.score || 0) / (history[history.length - 1]?.totalQuestions || 1)) * 100)}%
                  </span>
                  <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Correct</span>
                </div>
              </div>

              <h2 className="font-display font-black text-2xl text-white mt-5">Section Finished!</h2>
              <p className="text-[11px] text-slate-400 italic max-w-[220px] mt-1 leading-relaxed">
                Congrats! You completed the quiz. Feel free to review questions down below.
              </p>

              <div className="flex gap-2 text-[10px] bg-slate-900/60 border border-slate-800/50 px-3 py-1.5 rounded-full mt-3.5 font-semibold font-mono">
                <span className="text-emerald-400">{(history[history.length - 1]?.score || 0)} Correct</span>
                <span className="text-slate-600">•</span>
                <span className="text-red-400">{(history[history.length - 1]?.totalQuestions || 0) - (history[history.length - 1]?.score || 0) - (history[history.length - 1]?.answers.filter(a => a.userChoiceIndex === -2).length || 0)} Wrong</span>
                {((history[history.length - 1]?.answers.filter(a => a.userChoiceIndex === -2).length) || 0) > 0 && (
                  <>
                    <span className="text-slate-600">•</span>
                    <span className="text-amber-400">{(history[history.length - 1]?.answers.filter(a => a.userChoiceIndex === -2).length || 0)} Skipped</span>
                  </>
                )}
              </div>
            </div>

            {/* Stats Metrics Grid */}
            <div className="grid grid-cols-2 gap-2 mt-5 bg-slate-900 border border-slate-800 p-3 rounded-2xl">
              <div className="p-2 border border-slate-800/60 rounded-xl bg-slate-950/40">
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Completed</span>
                <span className="text-xs font-bold font-mono text-slate-100 block mt-1">
                  {history[history.length - 1]?.score} / {history[history.length - 1]?.totalQuestions} questions
                </span>
              </div>
              <div className="p-2 border border-slate-800/60 rounded-xl bg-slate-950/40">
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Duration</span>
                <span className="text-xs font-bold font-mono text-slate-100 block mt-1">
                  {history[history.length - 1]?.durationSeconds} seconds
                </span>
              </div>
              <div className="p-2 border border-slate-800/60 rounded-xl bg-slate-950/40">
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Streak Reward</span>
                <span className="text-xs font-bold font-mono text-amber-400 flex items-center gap-1 mt-1">
                  <Flame className="w-3.5 h-3.5 fill-amber-500/10" />
                  +{stats.streakDays > 1 ? stats.streakDays * 5 : 0} XP Bonus
                </span>
              </div>
              <div className="p-2 border border-slate-800/60 rounded-xl bg-slate-950/40">
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block">Total XP Gained</span>
                <span className="text-xs font-bold font-mono text-emerald-400 flex items-center gap-1 mt-1">
                  <Zap className="w-3.5 h-3.5 fill-emerald-500/10" />
                  +{(history[history.length - 1]?.score || 0) * 15} XP
                </span>
              </div>
            </div>

            {/* List of answers to review */}
            <div className="mt-5 flex-1">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Subject Performance Summary:</h3>
              <div className="space-y-2 max-h-[160px] overflow-y-auto custom-scrollbar">
                {history[history.length - 1]?.answers.map((ans, idx) => (
                  <div key={idx} className="bg-slate-900 border border-slate-800 p-3 rounded-xl">
                    <div className="flex items-start justify-between">
                      <p className="text-[11px] font-bold text-slate-200 leading-relaxed pr-2">
                        {idx + 1}. {ans.questionText}
                      </p>
                      {ans.isCorrect ? (
                        <span className="text-[8px] font-bold text-emerald-400 border border-emerald-500/20 bg-emerald-500/5 px-1.5 py-0.5 rounded">Passed</span>
                      ) : ans.userChoiceIndex === -2 ? (
                        <span className="text-[8px] font-bold text-amber-400 border border-amber-500/20 bg-amber-500/5 px-1.5 py-0.5 rounded">Skipped</span>
                      ) : (
                        <span className="text-[8px] font-bold text-red-400 border border-red-500/20 bg-red-500/5 px-1.5 py-0.5 rounded">Failed</span>
                      )}
                    </div>
                    {/* User chose vs correct option details */}
                    <div className="mt-2.5 space-y-1 text-[10px]">
                      <div className="flex items-center justify-between text-slate-300 bg-slate-950 p-2 rounded border border-slate-800">
                        <span>Your Reply:</span>
                        <span className={`font-semibold ${ans.isCorrect ? 'text-emerald-400' : ans.userChoiceIndex === -2 ? 'text-amber-400' : 'text-red-450'}`}>
                          {ans.userChoiceIndex === -1 ? 'Timed Out / Blank' : ans.userChoiceIndex === -2 ? 'Skipped' : ans.options[ans.userChoiceIndex]}
                        </span>
                      </div>
                      {!ans.isCorrect && (
                        <div className="flex items-center justify-between text-slate-300 bg-slate-950 p-2 rounded border border-slate-800">
                          <span>Correct key:</span>
                          <span className="font-semibold text-emerald-400">
                            {ans.options[ans.correctAnswerIndex]}
                          </span>
                        </div>
                      )}
                      {ans.explanation && (
                        <div className="mt-2 bg-blue-600/15 border border-blue-500/20 p-2 rounded-lg flex items-start gap-1.5 text-[10px]">
                          <HelpCircle className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                          <div className="text-slate-250 leading-relaxed text-left">
                            <strong className="text-blue-300 font-bold">Explanation:</strong>{' '}
                            <span className="text-white font-extrabold">{ans.explanation}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Actions Row */}
            <div className="mt-5 grid grid-cols-2 gap-3.5 shrink-0">
              <button
                onClick={startQuizSession}
                className="py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs font-bold text-slate-300 hover:text-white rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1"
                id="btn-retry-quiz"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Play Again</span>
              </button>
              <button
                onClick={() => setActiveView('dashboard')}
                className="py-2.5 bg-blue-600 hover:bg-blue-700 text-xs font-bold text-white rounded-xl shadow-lg transition-all cursor-pointer flex items-center justify-center gap-1"
                id="btn-results-home"
              >
                <span>Dashboard</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}

      </AnimatePresence>

      {/* OFFLINE DRAWER SELECTOR: QUICK CONFIGS */}
      <AnimatePresence>
        {showConfigDrawer && selectedSubject && (
          <>
            {/* Backdrop cover overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConfigDrawer(false)}
              className="absolute inset-0 bg-slate-950/80 z-40 cursor-pointer"
            />

            {/* Sliding cabinet body */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="absolute left-0 right-0 bottom-0 max-h-[92%] bg-slate-900 border-t border-slate-800 rounded-t-[32px] p-5 z-50 flex flex-col focus:outline-none select-none text-slate-100"
            >
              {/* Header Indicator */}
              <div className="w-12 h-1.5 bg-slate-700 rounded-full mx-auto mb-5 cursor-pointer" onClick={() => setShowConfigDrawer(false)} />
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${selectedSubject.color} flex items-center justify-center text-white`}>
                    {getSubjectIconElement(selectedSubject.icon, 'w-4 h-4')}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white font-display">{selectedSubject.name}</h3>
                    <p className="text-[10px] text-indigo-400 font-bold font-mono uppercase tracking-wider">{getSubjectCount(selectedSubject.name)} quiz questions loaded</p>
                  </div>
                </div>
                
                <button
                  onClick={() => setShowConfigDrawer(false)}
                  className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-slate-100"
                  id="btn-close-drawer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Mode Choosing Tabs Toggle */}
              <div className="space-y-2 mb-4">
                <label className="text-xs font-semibold text-slate-300">Choose Practice Mode</label>
                <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-950 rounded-xl border border-slate-800">
                  <button
                    onClick={() => setQuizMode('relaxed')}
                    className={`py-2 text-xs font-semibold rounded-lg text-center transition-all cursor-pointer ${
                      quizMode === 'relaxed' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                    id="btn-mode-relaxed"
                  >
                    Relaxed Practice
                  </button>
                  <button
                    onClick={() => setQuizMode('timed')}
                    className={`py-2 text-xs font-semibold rounded-lg text-center transition-all cursor-pointer ${
                      quizMode === 'timed' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-slate-200'
                    }`}
                    id="btn-mode-timed"
                  >
                    🚀 Timed Challenge (30s)
                  </button>
                </div>
              </div>

              {/* Question count constraints */}
              <div className="space-y-2 mb-6">
                <div className="flex justify-between text-xs font-semibold text-slate-300">
                  <label htmlFor="limit-select">Question Pool size</label>
                  <span className="text-[10px] text-slate-400">Total available: {getSelectedSubjectMaxQuestions()}</span>
                </div>
                
                <div className="grid grid-cols-4 gap-2">
                  {[5, 10, 20, 'all'].map((lim) => {
                    const isSelected = questionLimit === lim;
                    const maxQ = getSelectedSubjectMaxQuestions();
                    const valueToShow = lim === 'all' ? 'All' : lim;
                    
                    // Disable choices exceeding total available questions
                    const isDisabled = typeof lim === 'number' && lim > maxQ;

                    return (
                      <button
                        key={lim}
                        disabled={isDisabled}
                        onClick={() => setQuestionLimit(lim as number | 'all')}
                        className={`py-2 text-xs font-semibold font-mono rounded-lg border transition-all cursor-pointer text-center ${
                          isDisabled
                            ? 'opacity-30 border-slate-800 text-slate-600 line-through'
                            : isSelected
                              ? 'bg-blue-600/10 border-blue-500 text-blue-400'
                              : 'bg-slate-950 border-slate-850 hover:bg-slate-900 text-slate-400'
                        }`}
                        id={`btn-limit-${lim}`}
                      >
                        {valueToShow}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Launcher Play button */}
              <button
                onClick={startQuizSession}
                className="w-full py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/15 text-white flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer"
                id="btn-start-quiz-drawer"
              >
                <Play className="w-3.5 h-3.5" />
                Launch Session
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* INTERACTIVE WALKTHROUGH ONBOARDING GUIDE FOR FIRST TIME VISITOR */}
      {showFirstTimeGuide && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-slate-950/95 flex flex-col justify-between p-6 z-[120] select-none text-slate-100"
          id="fani-first-time-onboarding-modal"
        >
          {/* Top decorative header */}
          <div className="flex items-center justify-between shrink-0">
            <div className="flex items-center gap-1.5 font-mono text-[9px] font-black text-slate-500 uppercase tracking-widest">
              <Compass className="w-4 h-4 text-indigo-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>Onboarding Walkthrough • {guideStep + 1} of 5</span>
            </div>
            <button
              onClick={() => {
                localStorage.setItem('fani_first_time_guide_seen', 'true');
                setShowFirstTimeGuide(false);
              }}
              className="p-1 px-3 bg-slate-900 border border-slate-800 hover:border-red-500/20 text-slate-400 hover:text-red-400 rounded-xl text-[10px] font-bold tracking-wider transition-all cursor-pointer"
              id="btn-skip-onboarding-tour"
            >
              Skip Tour
            </button>
          </div>

          {/* Display Slide contents based on guideStep */}
          <div className="flex-1 flex flex-col justify-center items-center py-6 text-center select-none">
            <motion.div
              key={guideStep}
              initial={{ scale: 0.9, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: -15 }}
              transition={{ type: "spring", stiffness: 120, damping: 15 }}
              className="w-full flex flex-col items-center animate-fadeIn"
            >
              {/* Glowing ring icon container */}
              <div className="relative mb-5">
                <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-xl animate-pulse scale-125" />
                <div className="w-20 h-20 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center shadow-lg relative z-10">
                  {[
                    <Award className="w-10 h-10 text-amber-400" />,
                    <Brain className="w-10 h-10 text-violet-400" />,
                    <Flame className="w-10 h-10 text-orange-400 animate-pulse" />,
                    <FileSpreadsheet className="w-10 h-10 text-emerald-400" />,
                    <Sparkles className="w-10 h-10 text-indigo-400 animate-pulse" />
                  ][guideStep]}
                </div>
              </div>

              <span className="text-[10px] font-black font-mono tracking-widest text-indigo-400 uppercase bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-1 rounded-full mb-2">
                {[
                  "BY FANUEL TSEGAYE 😉",
                  "INTELLIGENT STUDY COPILOT",
                  "ACTIVE MILESTONES & LEVEL XP",
                  "BULK CSV PARSING & OFFLINE AI",
                  "SMART AUDIO SUMMARY PODCAST"
                ][guideStep]}
              </span>

              <h2 className="text-xl font-black text-white tracking-tight mb-2">
                {[
                  "Fani Quiz Student Hub",
                  "Fani Gemini AI Copilot",
                  "Scholar Progress & Streaks",
                  "Offline Student AI Parser",
                  "NotebookLM Dual Podcast"
                ][guideStep]}
              </h2>

              <p className="text-xs text-slate-300 leading-relaxed max-w-[280px] mb-6">
                {[
                  "Welcome to your complete premium academic companion on Android shell. Challenge yourself with timed exams, log performance curves, and import customized quizzes entirely offline!",
                  "Query formulas, ask detailed physics mechanisms, compute step-by-step math algorithms, or request Fani Gemini to write copy-pasteable exam modules instantly!",
                  "Tap the primary 3-dots app launcher button at the top header of your screen to review current study active streaks, ranking milestones, and total earned XP.",
                  "Manage your custom multiple-choice templates easily. Paste messy row structures, and let the local WebGL offline AI model extract questions with zero mobile data use!",
                  "Turn any database into an exciting, dual-speaker podcast conversation. Synthesize a simulated student-teacher podcast briefing of your subjects instantly!"
                ][guideStep]}
              </p>

              {/* Bullets outline of features */}
              <div className="w-full max-w-[280px] bg-slate-900/60 border border-slate-850 rounded-2xl p-3 text-left space-y-2">
                {[
                  [
                    "📚 Master dynamic subjects with clear feedback",
                    "⚡ Fully integrated local database matching",
                    "🔒 High security offline storage"
                  ],
                  [
                    "🤖 Enabled with direct text interactions console",
                    "🧬 Instant calculations and STEM answers",
                    "✨ Seamless copy & paste into CSV tool"
                  ],
                  [
                    "🔥 Maintain active daily streak triggers",
                    "🎯 Rank up from Starter Neophyte to ultimate Scholar",
                    "📈 Meticulous performance charts and logs"
                  ],
                  [
                    "📂 Bulk import, overwrite, or edit data lists",
                    "🧠 Local on-device NLP parser core",
                    "📋 Complete custom multiple choice formats supported"
                  ],
                  [
                    "🎙️ Multi-speaker simulated educational debates",
                    "💡 Synthesizes core parameters into sound brief",
                    "🎧 Elegant streaming revision overview podcast"
                  ]
                ][guideStep].map((feat, fIdx) => (
                  <div key={fIdx} className="flex items-center gap-2 text-[10.5px] text-slate-300 font-semibold select-none">
                    <CheckCircle className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom active progression buttons drawer */}
          <div className="space-y-4 shrink-0">
            {/* Stepper dots indicator */}
            <div className="flex justify-center gap-1.5 py-1">
              {[0, 1, 2, 3, 4].map((dotIndex) => (
                <button
                  key={dotIndex}
                  onClick={() => setGuideStep(dotIndex)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    guideStep === dotIndex ? 'w-5 bg-indigo-500' : 'w-1.5 bg-slate-800 hover:bg-slate-700'
                  }`}
                  aria-label={`Go to slide ${dotIndex + 1}`}
                />
              ))}
            </div>

            {/* Navigation Actions segment */}
            <div className="flex gap-2">
              {guideStep > 0 ? (
                <button
                  onClick={() => setGuideStep(prev => prev - 1)}
                  className="flex-1 py-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 hover:text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  id="btn-onboarding-prev"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Back
                </button>
              ) : null}

              {guideStep < 4 ? (
                <button
                  onClick={() => setGuideStep(prev => prev + 1)}
                  className="flex-2 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-indigo-600/10"
                  id="btn-onboarding-next"
                >
                  <span>Next Feature</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => {
                    localStorage.setItem('fani_first_time_guide_seen', 'true');
                    setShowFirstTimeGuide(false);
                  }}
                  className="flex-2 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black text-xs rounded-xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-emerald-600/15"
                  id="btn-onboarding-finish"
                >
                  <span>Begin Study Hub ✨</span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}

    </AndroidFrame>
  );
}
