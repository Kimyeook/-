import React, { useState, useEffect, useRef } from 'react';
import { Language, PracticeModeType, PracticeHistoryItem } from '../types';
import { TYPING_DATA } from '../data/typingData';
import { KeyboardVisualizer } from './KeyboardVisualizer';
import { sounds } from '../utils/audio';
import { Play, RotateCcw, Sparkles, CheckCircle2, FileText, ChevronRight, Volume2, Type } from 'lucide-react';

interface PracticeModeProps {
  onSaveHistory: (item: Omit<PracticeHistoryItem, 'id' | 'date'>) => void;
}

export const PracticeMode: React.FC<PracticeModeProps> = ({ onSaveHistory }) => {
  const [lang, setLang] = useState<Language>('ko');
  const [mode, setMode] = useState<PracticeModeType>('short');
  
  // Custom user sentence
  const [customText, setCustomText] = useState<string>('');
  const [isCustomModalOpen, setIsCustomModalOpen] = useState<boolean>(false);
  const [customInputTemp, setCustomInputTemp] = useState<string>('');

  // Target text & User typed input
  const [targetText, setTargetText] = useState<string>('준비되었습니다!');
  const [currentTitle, setCurrentTitle] = useState<string>('');
  const [userInput, setUserInput] = useState<string>('');

  // Real-time metrics
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [cpm, setCpm] = useState<number>(0);
  const [accuracy, setAccuracy] = useState<number>(100);
  const [completedCount, setCompletedCount] = useState<number>(0);

  // Active key press visualizer state
  const [activeKey, setActiveKey] = useState<string>('');
  const [showKeyboard, setShowKeyboard] = useState<boolean>(false);

  // Completion modal state
  const [showCompletionModal, setShowCompletionModal] = useState<boolean>(false);
  const [lastStats, setLastStats] = useState<{ cpm: number; accuracy: number; time: number } | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Focus input automatically on mount or mode change
  useEffect(() => {
    resetApp();
  }, [lang, mode]);

  // Handle timer
  useEffect(() => {
    if (startTime) {
      timerRef.current = setInterval(() => {
        const now = Date.now();
        const seconds = Math.max(1, (now - startTime) / 1000);
        setElapsedSeconds(seconds);

        // Update CPM and Accuracy
        const typedCount = userInput.length;
        const minutes = seconds / 60;
        const calculatedCpm = Math.floor(typedCount / minutes) || 0;
        setCpm(calculatedCpm);

        let correct = 0;
        for (let i = 0; i < userInput.length; i++) {
          if (userInput[i] === targetText[i]) {
            correct++;
          }
        }
        const acc = typedCount > 0 ? Math.floor((correct / typedCount) * 100) : 100;
        setAccuracy(acc);
      }, 100);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [startTime, userInput, targetText]);

  // Load new text
  const loadNewText = () => {
    if (mode === 'custom' && customText.trim()) {
      setTargetText(customText.trim());
      setCurrentTitle('사용자 지정 문장');
    } else {
      const dataset = TYPING_DATA[lang][mode === 'custom' ? 'short' : mode];
      if (Array.isArray(dataset) && dataset.length > 0) {
        const randomIndex = Math.floor(Math.random() * dataset.length);
        const item = dataset[randomIndex];
        if (typeof item === 'string') {
          setTargetText(item);
          setCurrentTitle('');
        } else {
          setTargetText(item.text);
          setCurrentTitle(item.title || '');
        }
      }
    }
    setUserInput('');
    setStartTime(null);
    setElapsedSeconds(0);
    setCpm(0);
    setAccuracy(100);
    setTimeout(() => {
      inputRef.current?.focus();
    }, 50);
  };

  const resetApp = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    loadNewText();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;

    // Start timer on first character
    if (!startTime && val.length > 0) {
      setStartTime(Date.now());
    }

    // Play keypress audio feedback
    if (val.length > userInput.length) {
      const lastCharIndex = val.length - 1;
      if (lastCharIndex < targetText.length && val[lastCharIndex] === targetText[lastCharIndex]) {
        sounds.playKeypress();
      } else {
        sounds.playError();
      }
    }

    setUserInput(val);

    // Check sentence completion
    if (val === targetText && targetText.length > 0) {
      sounds.playSuccess();

      const finalTime = Math.max(1, (Date.now() - (startTime || Date.now())) / 1000);
      const minutes = finalTime / 60;
      const finalCpm = Math.floor(val.length / minutes) || 0;

      let correct = 0;
      for (let i = 0; i < val.length; i++) {
        if (val[i] === targetText[i]) correct++;
      }
      const finalAcc = val.length > 0 ? Math.floor((correct / val.length) * 100) : 100;

      const resultStats = { cpm: finalCpm, accuracy: finalAcc, time: Math.round(finalTime) };
      setLastStats(resultStats);
      setShowCompletionModal(true);

      onSaveHistory({
        lang,
        mode,
        title: currentTitle || targetText.slice(0, 15) + '...',
        cpm: finalCpm,
        accuracy: finalAcc,
        durationSeconds: Math.round(finalTime)
      });

      setCompletedCount((prev) => prev + 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    setActiveKey(e.key);
  };

  const handleKeyUp = () => {
    setActiveKey('');
  };

  const handleApplyCustomText = () => {
    if (customInputTemp.trim()) {
      setCustomText(customInputTemp.trim());
      setMode('custom');
      setIsCustomModalOpen(false);
      setTargetText(customInputTemp.trim());
      setCurrentTitle('사용자 지정 연습');
      setUserInput('');
      setStartTime(null);
      setCpm(0);
      setAccuracy(100);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  };

  const currentTargetChar = targetText[userInput.length] || '';

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Mode Selection Toolbar */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 mb-6 flex flex-col gap-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Language Selector */}
          <div>
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
              LANGUAGE
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => { setLang('ko'); }}
                className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all border cursor-pointer flex items-center justify-center gap-2 ${
                  lang === 'ko'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span>🇰🇷 KOREAN</span>
              </button>
              <button
                onClick={() => { setLang('en'); }}
                className={`py-2.5 px-4 rounded-xl text-xs font-bold transition-all border cursor-pointer flex items-center justify-center gap-2 ${
                  lang === 'en'
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span>🇺🇸 ENGLISH</span>
              </button>
            </div>
          </div>

          {/* Mode/Length Selector */}
          <div>
            <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">
              PRACTICE MODE
            </h3>
            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => setMode('short')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                  mode === 'short'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                SHORT
              </button>
              <button
                onClick={() => setMode('long')}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                  mode === 'long'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                LONG
              </button>
              <button
                onClick={() => setIsCustomModalOpen(true)}
                className={`py-2.5 px-3 rounded-xl text-xs font-bold transition-all border cursor-pointer flex items-center justify-center gap-1 ${
                  mode === 'custom'
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                <Type className="w-3.5 h-3.5" />
                <span>CUSTOM</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Realtime Live Stats Grid - High Density Theme */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        {/* Speed Card (Primary Accent) */}
        <div className="bg-blue-600 rounded-2xl p-4 flex flex-col justify-center items-center text-white shadow-lg shadow-blue-200">
          <span className="text-[9px] font-black uppercase opacity-75 tracking-wider">SPEED</span>
          <span className="text-3xl font-mono font-bold leading-none mt-1">{cpm}</span>
          <span className="text-[9px] font-bold mt-1 tracking-widest uppercase opacity-90">CPM</span>
        </div>

        {/* Accuracy Card */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-col justify-center items-center shadow-xs">
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">ACCURACY</span>
          <span className="text-3xl font-mono font-bold text-slate-800 leading-none mt-1">{accuracy}</span>
          <span className="text-[9px] font-bold text-slate-400 mt-1">%</span>
        </div>

        {/* Time Elapsed Card */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-col justify-center items-center shadow-xs">
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">ELAPSED TIME</span>
          <span className="text-3xl font-mono font-bold text-slate-800 leading-none mt-1">
            {Math.floor(elapsedSeconds)}
          </span>
          <span className="text-[9px] font-bold text-slate-400 mt-1 uppercase">SECONDS</span>
        </div>

        {/* Completed Card */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200 flex flex-col justify-center items-center shadow-xs">
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">COMPLETED</span>
          <span className="text-3xl font-mono font-bold text-slate-800 leading-none mt-1">{completedCount}</span>
          <span className="text-[9px] font-bold text-slate-400 mt-1 uppercase">SENTENCES</span>
        </div>
      </div>

      {/* Main Typing Box */}
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-md relative overflow-hidden flex flex-col justify-between">
        {/* Title Tag if present */}
        {currentTitle && (
          <div className="mb-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-bold">
            <FileText className="w-3.5 h-3.5 text-blue-600" />
            <span>{currentTitle}</span>
          </div>
        )}

        {/* Character Overlay Typing Box */}
        <div
          onClick={() => inputRef.current?.focus()}
          className="relative min-h-[140px] sm:min-h-[180px] bg-slate-50/70 rounded-xl border border-slate-200 p-6 sm:p-8 font-serif text-2xl sm:text-3xl md:text-4xl leading-relaxed tracking-normal flex items-center justify-center text-center cursor-text select-none group hover:border-blue-300 transition-colors"
        >
          {/* Background Target Layer */}
          <div className="absolute inset-0 p-6 sm:p-8 flex items-center justify-center pointer-events-none w-full h-full">
            <div className="text-slate-300 opacity-60 w-full text-center whitespace-pre-wrap break-all">
              {[...targetText].map((char, index) => {
                const isActive = index === userInput.length;
                return (
                  <span
                    key={index}
                    className={`inline-block relative transition-all ${
                      isActive ? 'active-cursor text-slate-400 opacity-100' : ''
                    }`}
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Foreground Typed Layer */}
          <div className="absolute inset-0 p-6 sm:p-8 flex items-center justify-center pointer-events-none w-full h-full z-10">
            <div className="w-full text-center whitespace-pre-wrap break-all">
              {[...targetText].map((targetChar, index) => {
                const typedChar = userInput[index];
                if (typedChar === undefined) {
                  return (
                    <span key={index} className="inline-block text-transparent">
                      {targetChar === ' ' ? '\u00A0' : targetChar}
                    </span>
                  );
                }

                const isCorrect = typedChar === targetChar;
                return (
                  <span
                    key={index}
                    className={`inline-block font-semibold transition-colors ${
                      isCorrect ? 'text-blue-600' : 'text-red-500 bg-red-50 border-b-2 border-red-400'
                    }`}
                  >
                    {targetChar === ' ' ? '\u00A0' : targetChar}
                  </span>
                );
              })}
              {/* Pulsing cursor at current position */}
              {userInput.length <= targetText.length && (
                <span className="inline-block w-1.5 h-8 sm:h-9 bg-blue-500 animate-pulse align-middle mx-0.5 rounded-full" />
              )}
            </div>
          </div>

          {/* Hidden Real Input Field */}
          <input
            ref={inputRef}
            type="text"
            value={userInput}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
            autoFocus
            autoComplete="off"
            spellCheck="false"
            className="absolute opacity-0 inset-0 w-full h-full cursor-text"
          />
        </div>

        {/* Restart Shortcut Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <div className="flex items-center space-x-2 text-slate-400 font-mono text-xs">
            <kbd className="px-2 py-1 bg-slate-100 border border-slate-200 rounded text-slate-500 font-bold">Esc</kbd>
            <span className="text-xs">+</span>
            <kbd className="px-2 py-1 bg-slate-100 border border-slate-200 rounded text-slate-500 font-bold">R</kbd>
            <span className="text-xs ml-2 uppercase font-sans font-bold tracking-widest text-slate-400">TO RESTART SESSION</span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={resetApp}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-blue-200 transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>NEXT SENTENCE</span>
            </button>

            <button
              onClick={() => {
                setUserInput('');
                setStartTime(null);
                inputRef.current?.focus();
              }}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider border border-slate-200 transition-all cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>RETRY</span>
            </button>
          </div>
        </div>

        {/* Virtual Keyboard Visualizer */}
        <KeyboardVisualizer
          language={lang}
          targetChar={currentTargetChar}
          activeKey={activeKey}
          showKeyboard={showKeyboard}
          onToggle={() => setShowKeyboard(!showKeyboard)}
        />
      </div>

      {/* Sentence Completion Modal */}
      {showCompletionModal && lastStats && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 sm:p-8 max-w-sm w-full text-center shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
            <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4 border border-blue-100">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-1 uppercase tracking-tight">Session Completed</h3>
            <p className="text-xs text-slate-500 mb-6">연습 결과가 정상적으로 등록되었습니다.</p>

            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 grid grid-cols-2 gap-3 mb-6">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">CPM</span>
                <span className="text-2xl font-mono font-bold text-blue-600">{lastStats.cpm}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">ACCURACY</span>
                <span className="text-2xl font-mono font-bold text-slate-800">{lastStats.accuracy}%</span>
              </div>
            </div>

            <button
              onClick={() => {
                setShowCompletionModal(false);
                loadNewText();
              }}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-blue-200 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>CONTINUE TO NEXT</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Custom Sentence Modal */}
      {isCustomModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-slate-200">
            <h3 className="text-sm font-black text-slate-900 uppercase tracking-widest mb-2 flex items-center gap-2">
              <Type className="w-4 h-4 text-blue-600" />
              <span>CUSTOM PRACTICE INPUT</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              연습하고 싶은 나만의 문장이나 프로그래밍 코드를 입력하세요.
            </p>

            <textarea
              value={customInputTemp}
              onChange={(e) => setCustomInputTemp(e.target.value)}
              placeholder="예: 소년은 개울가에서 소녀를 보자..."
              rows={4}
              className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm font-mono mb-4 resize-none"
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setIsCustomModalOpen(false)}
                className="px-4 py-2 rounded-xl text-slate-600 bg-slate-100 hover:bg-slate-200 font-bold text-xs uppercase tracking-wider cursor-pointer"
              >
                CANCEL
              </button>
              <button
                onClick={handleApplyCustomText}
                className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-blue-200 cursor-pointer"
              >
                APPLY &amp; START
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
