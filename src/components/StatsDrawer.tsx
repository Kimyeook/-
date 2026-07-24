import React from 'react';
import { PracticeHistoryItem } from '../types';
import { Award, Zap, Target, Clock, Trash2, Calendar, FileText } from 'lucide-react';

interface StatsDrawerProps {
  history: PracticeHistoryItem[];
  onClearHistory: () => void;
}

export const StatsDrawer: React.FC<StatsDrawerProps> = ({ history, onClearHistory }) => {
  const totalSessions = history.length;
  const avgCpm = totalSessions > 0
    ? Math.round(history.reduce((acc, h) => acc + h.cpm, 0) / totalSessions)
    : 0;
  const maxCpm = totalSessions > 0
    ? Math.max(...history.map((h) => h.cpm))
    : 0;
  const avgAccuracy = totalSessions > 0
    ? Math.round(history.reduce((acc, h) => acc + h.accuracy, 0) / totalSessions)
    : 100;

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Title */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight flex items-center gap-2">
            <Award className="w-5 h-5 text-blue-600" />
            <span>PERFORMANCE LOGS &amp; STATS</span>
          </h2>
          <p className="text-xs text-slate-500">
            그동안 연습한 타수, 정확도 및 학습 세션 기록입니다.
          </p>
        </div>

        {totalSessions > 0 && (
          <button
            onClick={onClearHistory}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>CLEAR LOGS</span>
          </button>
        )}
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        <div className="bg-blue-600 text-white p-5 rounded-2xl shadow-lg shadow-blue-200 flex flex-col justify-center items-center text-center">
          <span className="text-[9px] font-black uppercase opacity-75 tracking-wider mb-1">MAX CPM</span>
          <span className="text-3xl font-mono font-bold leading-none">{maxCpm}</span>
          <span className="text-[9px] font-bold tracking-widest uppercase opacity-90 mt-1">BEST SPEED</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-center items-center text-center">
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">AVG CPM</span>
          <span className="text-3xl font-mono font-bold text-slate-800 leading-none">{avgCpm}</span>
          <span className="text-[9px] font-bold text-slate-400 mt-1">SPEED</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-center items-center text-center">
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">AVG ACCURACY</span>
          <span className="text-3xl font-mono font-bold text-slate-800 leading-none">{avgAccuracy}%</span>
          <span className="text-[9px] font-bold text-slate-400 mt-1">ACCURACY</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-center items-center text-center">
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider mb-1">SESSIONS</span>
          <span className="text-3xl font-mono font-bold text-slate-800 leading-none">{totalSessions}</span>
          <span className="text-[9px] font-bold text-slate-400 mt-1">COMPLETED</span>
        </div>
      </div>

      {/* History List Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 bg-slate-50 flex items-center justify-between">
          <h3 className="text-xs font-black text-slate-700 uppercase tracking-widest">PRACTICE HISTORY LOGS</h3>
          <span className="text-xs text-slate-400 font-mono font-bold">{history.length} ENTRIES</span>
        </div>

        {history.length === 0 ? (
          <div className="p-12 text-center text-slate-400">
            <Calendar className="w-8 h-8 mx-auto mb-2 opacity-40 text-slate-400" />
            <p className="text-xs font-bold uppercase tracking-wider">No Practice History Found</p>
            <p className="text-xs mt-1 text-slate-400">타자 연습을 마치면 이곳에 기록이 추가됩니다.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100 max-h-[400px] overflow-y-auto">
            {history.map((item) => (
              <div
                key={item.id}
                className="p-4 flex flex-wrap items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-base p-2 bg-slate-100 rounded-lg border border-slate-200">
                    {item.lang === 'ko' ? '🇰🇷' : '🇺🇸'}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm line-clamp-1">{item.title}</h4>
                    <span className="text-[10px] text-slate-400 font-mono font-semibold uppercase tracking-wider">
                      {item.date} • {item.mode === 'short' ? 'SHORT' : item.mode === 'long' ? 'LONG' : 'CUSTOM'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-right font-mono">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">CPM</span>
                    <span className="font-black text-blue-600 text-sm">{item.cpm}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">ACCURACY</span>
                    <span className="font-bold text-slate-800 text-sm">{item.accuracy}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">TIME</span>
                    <span className="font-medium text-slate-600 text-sm">{item.durationSeconds}s</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
