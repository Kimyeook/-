import React, { useState, useEffect } from 'react';
import { AppTab, PracticeHistoryItem } from './types';
import { Header } from './components/Header';
import { PracticeMode } from './components/PracticeMode';
import { GameMode } from './components/GameMode';
import { StatsDrawer } from './components/StatsDrawer';
import { sounds } from './utils/audio';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('practice');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [history, setHistory] = useState<PracticeHistoryItem[]>([]);

  // Load persistent history & sound preference from LocalStorage
  useEffect(() => {
    const savedSound = localStorage.getItem('shani_typing_sound');
    if (savedSound !== null) {
      const isEnabled = savedSound === 'true';
      setSoundEnabled(isEnabled);
      sounds.enabled = isEnabled;
    }

    const savedHistory = localStorage.getItem('shani_typing_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch {
        // Ignore JSON error
      }
    }
  }, []);

  const handleSoundToggle = (enabled: boolean) => {
    setSoundEnabled(enabled);
    sounds.enabled = enabled;
    localStorage.setItem('shani_typing_sound', enabled.toString());
  };

  const handleSaveHistory = (newItem: Omit<PracticeHistoryItem, 'id' | 'date'>) => {
    const historyItem: PracticeHistoryItem = {
      ...newItem,
      id: Math.random().toString(),
      date: new Date().toLocaleString('ko-KR', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    setHistory((prev) => {
      const updated = [historyItem, ...prev].slice(0, 50); // Keep last 50 items
      localStorage.setItem('shani_typing_history', JSON.stringify(updated));
      return updated;
    });
  };

  const handleClearHistory = () => {
    setHistory([]);
    localStorage.removeItem('shani_typing_history');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800 antialiased">
      {/* Top Header */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        soundEnabled={soundEnabled}
        setSoundEnabled={handleSoundToggle}
      />

      {/* Main App Content View */}
      <main className="flex-1 pb-12">
        {activeTab === 'practice' && (
          <PracticeMode onSaveHistory={handleSaveHistory} />
        )}

        {activeTab === 'game' && (
          <GameMode />
        )}

        {activeTab === 'stats' && (
          <StatsDrawer
            history={history}
            onClearHistory={handleClearHistory}
          />
        )}
      </main>

      {/* Subtle High Density Footer */}
      <footer className="h-12 px-4 sm:px-8 flex items-center justify-between bg-white border-t border-slate-200 text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-auto">
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between">
          <p>© 2026 SHANI TYPING MASTER • ALL RIGHTS RESERVED</p>
          <div className="hidden sm:flex items-center space-x-4">
            <span>ENGINE: V1.0.42-STABLE</span>
            <span>•</span>
            <span>LAYOUT: QWERTY / 2-BUL</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
