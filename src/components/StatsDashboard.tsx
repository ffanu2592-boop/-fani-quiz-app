import React, { useState } from 'react';
import { Award, Flame, Zap, Clock, ChevronDown, ChevronUp, Trash2, Calendar, Smile, AlertTriangle, ArrowRight, HelpCircle } from 'lucide-react';
import { QuizSession, UserStats } from '../types';

interface StatsDashboardProps {
  history: QuizSession[];
  stats: UserStats;
  subjectAverages: Record<string, { total: number; correct: number }>;
  onClearHistory: () => void;
  onBackToDashboard: () => void;
}

export default function StatsDashboard({
  history,
  stats,
  subjectAverages,
  onClearHistory,
  onBackToDashboard,
}: StatsDashboardProps) {
  const [expandedSessionId, setExpandedSessionId] = useState<string | null>(null);

  const toggleSession = (id: string) => {
    setExpandedSessionId(expandedSessionId === id ? null : id);
  };

  const getAccuracyColor = (acc: number) => {
    if (acc >= 80) return 'text-emerald-400';
    if (acc >= 50) return 'text-amber-400';
    return 'text-red-400';
  };

  const getAccuracyBg = (acc: number) => {
    if (acc >= 80) return 'bg-emerald-500/10 border-emerald-500/20';
    if (acc >= 50) return 'bg-amber-500/10 border-amber-500/20';
    return 'bg-red-500/10 border-red-500/20';
  };

  // Math calculated stats
  const averageAccuracy = history.length > 0
    ? Math.round((history.reduce((acc, sess) => acc + (sess.score / sess.totalQuestions), 0) / history.length) * 100)
    : 0;

  const totalQuestionsAnswered = history.reduce((acc, sess) => acc + sess.totalQuestions, 0);
  const totalCorrectAnswered = history.reduce((acc, sess) => acc + sess.score, 0);

  return (
    <div className="flex flex-col flex-1 p-5 text-slate-100 select-none">
      
      {/* XP & Streak Top Metrics */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex flex-col items-center justify-center text-center">
          <Award className="w-6 h-6 text-yellow-400 mb-1" />
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Total XP</span>
          <span className="text-sm font-bold text-slate-50 font-mono mt-0.5">{stats.totalXP}</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex flex-col items-center justify-center text-center">
          <Flame className="w-6 h-6 text-amber-500 animate-bounce mb-1" />
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Streak</span>
          <span className="text-sm font-bold text-slate-50 font-mono mt-0.5">{stats.streakDays} Day{stats.streakDays !== 1 ? 's' : ''}</span>
        </div>
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-3 flex flex-col items-center justify-center text-center">
          <Zap className="w-6 h-6 text-blue-400 mb-1" />
          <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">Avg Acc</span>
          <span className={`text-sm font-bold font-mono mt-0.5 ${getAccuracyColor(averageAccuracy)}`}>
            {history.length > 0 ? `${averageAccuracy}%` : 'N/A'}
          </span>
        </div>
      </div>

      {/* Aggregate Stats Bar Cards */}
      <div className="space-y-3 bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-5">
        <h3 className="text-xs font-bold text-slate-200 uppercase tracking-widest flex items-center gap-1.5">
          <Smile className="w-4 h-4 text-indigo-400" />
          Accuracy by Domain
        </h3>

        {Object.keys(subjectAverages).length === 0 ? (
          <p className="text-xs text-slate-500 py-2 italic text-center">No subject analytics logged yet. Complete a quiz to see stats.</p>
        ) : (
          <div className="space-y-3.5 pt-2">
            {Object.entries(subjectAverages).map(([sub, data]) => {
              const acc = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
              return (
                <div key={sub} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-slate-300">
                    <span className="truncate max-w-[190px]">{sub}</span>
                    <span className="font-mono">{acc}% ({data.correct}/{data.total})</span>
                  </div>
                  <div className="w-full h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-805">
                    <div
                      className={`h-full rounded-full transition-all duration-500 bg-gradient-to-r ${
                        acc >= 80 ? 'from-emerald-500 to-teal-400' : acc >= 50 ? 'from-amber-500 to-orange-400' : 'from-red-500 to-pink-500'
                      }`}
                      style={{ width: `${acc}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Custom responsive SVG history chart block */}
      {history.length >= 2 && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-5- no-margin">
          <h3 className="text-xs font-bold text-slate-200 uppercase tracking-widest mb-3 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-emerald-400" />
            Accuracy Timeline
          </h3>
          <div className="w-full h-32 flex items-end justify-between px-3 pt-5 pb-1 relative">
            {/* Grid background rails */}
            <div className="absolute left-0 right-0 top-5 border-t border-slate-800/80 text-[8px] text-slate-600 font-semibold select-none">
              <span className="absolute -top-2.5">100% Accuracy</span>
            </div>
            <div className="absolute left-0 right-0 top-1/2 border-t border-slate-800/40 text-[8px] text-slate-600 font-semibold select-none">
              <span className="absolute -top-2.5">50%</span>
            </div>
            
            {/* Timeline markers */}
            {history.slice(-8).map((sess, idx) => {
              const acc = Math.round((sess.score / sess.totalQuestions) * 100);
              const barHeight = Math.max(10, acc);
              return (
                <div key={sess.id} className="flex-1 flex flex-col items-center justify-end h-full group px-1 relative z-10">
                  <span className="text-[8px] font-bold font-mono text-indigo-400 mb-1 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950 px-1 border border-slate-800 rounded absolute -top-4">
                    {acc}%
                  </span>
                  <div
                    className={`w-full rounded-t-md cursor-pointer transition-all hover:scale-105 duration-300 ${
                      acc >= 80 ? 'bg-emerald-500/80 hover:bg-emerald-400' : acc >= 50 ? 'bg-amber-500/80 hover:bg-amber-400' : 'bg-red-500/80 hover:bg-red-400'
                    }`}
                    style={{ height: `${barHeight}%` }}
                    onClick={() => toggleSession(sess.id)}
                    title={`Subject: ${sess.subject}`}
                  />
                  <span className="text-[8px] font-semibold text-slate-500 truncate max-w-[40px] mt-1.5 select-none font-mono">
                    #{history.length - history.slice(-8).length + idx + 1}
                  </span>
                </div>
              );
            })}
          </div>
          <p className="text-[10px] text-center text-slate-400 italic mt-3">Hover over bars to view individual scores. Click to review questions.</p>
        </div>
      )}

      {/* History Log Feed Section */}
      <div className="flex-1 mt-5 flex flex-col">
        <div className="flex items-center justify-between mb-3 text-xs tracking-wider font-bold">
          <span className="text-slate-400 uppercase">Quiz Sessions ({history.length})</span>
          {history.length > 0 && (
            <button
              onClick={onClearHistory}
              className="text-red-400 hover:text-red-300 flex items-center gap-1 hover:underline transition-colors cursor-pointer"
              id="btn-clear-history"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Log</span>
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 border border-dashed border-slate-800 rounded-2xl bg-slate-900/10 text-center select-none text-slate-500">
            <Award className="w-10 h-10 text-slate-600 mb-2" />
            <p className="text-xs font-semibold">No finished quizzes logged yet.</p>
            <p className="text-[10px] mt-0.5">Your finished quiz grades will populate this dashboard.</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar pr-1">
            {history.slice().reverse().map((sess, idx) => {
              const actualIdx = history.length - idx;
              const acc = Math.round((sess.score / sess.totalQuestions) * 100);
              const isExpanded = expandedSessionId === sess.id;
              return (
                <div key={sess.id} className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800 rounded-xl overflow-hidden transition-colors">
                  <button
                    onClick={() => toggleSession(sess.id)}
                    className="w-full p-3.5 text-left flex items-center justify-between gap-1 cursor-pointer focus:outline-none"
                    id={`btn-toggle-session-${sess.id}`}
                  >
                    <div className="flex-1 pr-2">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-bold bg-slate-950 border border-slate-800 px-1.5 py-0.5 text-slate-400 rounded">
                          Session #{actualIdx}
                        </span>
                        <span className="text-[9px] font-semibold text-slate-500 font-mono flex items-center gap-1">
                          <Calendar className="w-2.5 h-2.5" />
                          {new Date(sess.dateTime).toLocaleDateString([], { month: 'short', day: '2-digit' })}
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-white mt-1.5 truncate max-w-[180px]">{sess.subject}</h4>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-xs font-bold text-slate-100 font-mono">
                          {sess.score} / {sess.totalQuestions}
                        </div>
                        <div className={`text-[10px] font-bold font-mono mt-0.5 ${getAccuracyColor(acc)}`}>
                          {acc}% Score
                        </div>
                      </div>
                      
                      {isExpanded ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />}
                    </div>
                  </button>

                  {/* Expanded Session Q&A Review */}
                  {isExpanded && (
                    <div className="px-4 pb-4 pt-1 bg-slate-950 border-t border-slate-800/60 divide-y divide-slate-900">
                      <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-400 py-2.5 mb-2.5">
                        <div className="flex items-center gap-1">
                          <span className="text-slate-500">Mode:</span>
                          <span className="font-semibold text-indigo-400 capitalize">{sess.mode}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-slate-500">Duration:</span>
                          <span className="font-semibold text-slate-200">{sess.durationSeconds}s</span>
                        </div>
                      </div>

                      {sess.answers.map((ans, qIdx) => (
                        <div key={qIdx} className="py-3 first:pt-1 last:pb-1">
                          <div className="flex items-start gap-1.5 justify-between">
                            <h5 className="text-[11px] font-semibold text-slate-300 leading-relaxed pr-2">
                              {qIdx + 1}. {ans.questionText}
                            </h5>
                            <span className="shrink-0 mt-0.5">
                              {ans.isCorrect ? (
                                <span className="text-[9px] bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-1.5 py-0.5 rounded-full font-bold">Passed</span>
                              ) : (
                                <span className="text-[9px] bg-red-400/10 border border-red-500/30 text-red-400 px-1.5 py-0.5 rounded-full font-bold">Failed</span>
                              )}
                            </span>
                          </div>

                          <div className="mt-2.5 space-y-1">
                            {ans.options.map((opt, oIdx) => {
                              const isUsersChoice = oIdx === ans.userChoiceIndex;
                              const isCorrectAns = oIdx === ans.correctAnswerIndex;
                              let statusClass = "text-slate-400 bg-slate-900 border-transparent";
                              if (isCorrectAns) {
                                statusClass = "text-emerald-400 bg-emerald-500/5 border-emerald-500/15";
                              } else if (isUsersChoice) {
                                statusClass = "text-red-400 bg-red-500/5 border-red-500/15";
                              }

                              return (
                                <div key={oIdx} className={`text-[10px] p-2 rounded-lg border flex items-center justify-between ${statusClass}`}>
                                  <span className="truncate max-w-[190px]">{opt}</span>
                                  {isCorrectAns && <span className="text-[8px] uppercase tracking-wider font-bold">Correct</span>}
                                  {!isCorrectAns && isUsersChoice && <span className="text-[8px] uppercase tracking-wider font-bold">Your Selection</span>}
                                </div>
                              );
                            })}
                          </div>

                          {ans.explanation && (
                            <div className="mt-2.5 bg-blue-600/15 border border-blue-500/20 p-2 rounded-lg flex items-start gap-1.5 text-[10px] shadow-sm">
                              <HelpCircle className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
                              <div className="text-slate-300 leading-relaxed text-left">
                                <strong className="text-blue-300 font-bold">Explanation:</strong>{' '}
                                <span className="text-white font-extrabold">{ans.explanation}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom Nav Action Row */}
      <button
        onClick={onBackToDashboard}
        className="mt-6 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-xs text-slate-300 hover:text-white font-semibold rounded-xl text-center transition-all cursor-pointer flex items-center justify-center gap-1"
        id="btn-stats-back"
      >
        <span>Back to Home View</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

    </div>
  );
}
