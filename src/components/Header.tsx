import React from 'react';
import { AppTab } from '../types';
import { Volume2, VolumeX, Keyboard, Gamepad2, Award } from 'lucide-react';

interface HeaderProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  soundEnabled,
  setSoundEnabled,
}) => {
  return (
    <header className="h-16 px-4 sm:px-8 flex items-center justify-between bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo & Title */}
        <div 
          onClick={() => setActiveTab('practice')}
          className="flex items-center space-x-3 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-xl shadow-md shadow-blue-200 group-hover:bg-blue-700 transition-colors">
            S
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-black tracking-tight uppercase text-slate-800">
              Shani Typing <span className="text-blue-600">Master</span>
            </h1>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest hidden sm:block">
              샤니맘의 타자타자 • High Density
            </p>
          </div>
        </div>

        {/* Mode Navigation Tabs (High Density Pill Style) */}
        <div className="flex items-center bg-slate-100 rounded-full p-1 border border-slate-200">
          <button
            onClick={() => setActiveTab('practice')}
            className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'practice'
                ? 'bg-white shadow-xs border border-slate-200 text-blue-600'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Keyboard className="w-3.5 h-3.5" />
            <span>PRACTICE</span>
          </button>

          <button
            onClick={() => setActiveTab('game')}
            className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'game'
                ? 'bg-white shadow-xs border border-slate-200 text-blue-600'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>CHALLENGE</span>
          </button>

          <button
            onClick={() => setActiveTab('stats')}
            className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'stats'
                ? 'bg-white shadow-xs border border-slate-200 text-blue-600'
                : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            <Award className="w-3.5 h-3.5" />
            <span>STATS</span>
          </button>
        </div>

        {/* Server Status & Sound Toggle */}
        <div className="flex items-center space-x-4">
          <div className="hidden lg:flex items-center space-x-2">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
              Engine Online
            </span>
          </div>

          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-lg border transition-all cursor-pointer ${
              soundEnabled
                ? 'bg-slate-50 border-slate-200 text-blue-600 hover:bg-slate-100'
                : 'bg-slate-100 border-slate-200 text-slate-400 hover:bg-slate-200'
            }`}
            title={soundEnabled ? 'Sound FX On' : 'Sound FX Muted'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </header>
  );
};

