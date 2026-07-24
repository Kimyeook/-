import React from 'react';
import { Language } from '../types';

interface KeyboardVisualizerProps {
  language: Language;
  targetChar?: string;
  activeKey?: string;
  showKeyboard: boolean;
  onToggle: () => void;
}

// Map Korean characters/jamos to English physical QWERTY key
const KOREAN_KEY_MAP: Record<string, string> = {
  'ㄱ': 'r', 'ㄲ': 'R', 'ㄴ': 's', 'ㄷ': 'e', 'ㄸ': 'E', 'ㄹ': 'f', 'ㅁ': 'a', 'ㅂ': 'q', 'ㅃ': 'Q',
  'ㅅ': 't', 'ㅆ': 'T', 'ㅇ': 'd', 'ㅈ': 'w', 'ㅉ': 'W', 'ㅊ': 'c', 'ㅋ': 'z', 'ㅌ': 'x', 'ㅍ': 'v', 'ㅎ': 'g',
  'ㅏ': 'k', 'ㅐ': 'o', 'ㅑ': 'i', 'ㅒ': 'O', 'ㅓ': 'l', 'ㅔ': 'p', 'ㅕ': 'u', 'ㅖ': 'P', 'ㅗ': 'h',
  'ㅛ': 'y', 'ㅜ': 'n', 'ㅠ': 'b', 'ㅡ': 'm', 'ㅣ': 'j'
};

const CHOSUNG = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];

function getPrimaryJamo(char: string): string {
  if (!char) return '';
  const code = char.charCodeAt(0);
  if (code >= 0xac00 && code <= 0xd7a3) {
    const choIdx = Math.floor((code - 0xac00) / (21 * 28));
    return CHOSUNG[choIdx] || '';
  }
  return char;
}

export const KeyboardVisualizer: React.FC<KeyboardVisualizerProps> = ({
  language,
  targetChar,
  activeKey,
  showKeyboard,
  onToggle
}) => {
  if (!showKeyboard) {
    return (
      <div className="flex justify-center mt-3 pt-3 border-t border-slate-100">
        <button
          onClick={onToggle}
          className="text-[10px] text-slate-500 hover:text-blue-600 font-bold uppercase tracking-wider flex items-center gap-1.5 py-1.5 px-3 rounded-xl border border-slate-200 hover:border-blue-300 transition-colors bg-slate-50 cursor-pointer"
        >
          <span>⌨️ SHOW KEYBOARD GUIDE</span>
        </button>
      </div>
    );
  }

  const primaryJamo = targetChar ? getPrimaryJamo(targetChar) : '';
  const highlightKey = language === 'ko'
    ? (KOREAN_KEY_MAP[primaryJamo] || KOREAN_KEY_MAP[targetChar || ''] || targetChar?.toLowerCase() || '')
    : (targetChar?.toLowerCase() || '');

  const rowsKo = [
    [
      { en: 'q', ko: 'ㅂ', shiftKo: 'ㅃ' },
      { en: 'w', ko: 'ㅈ', shiftKo: 'ㅉ' },
      { en: 'e', ko: 'ㄷ', shiftKo: 'ㄸ' },
      { en: 'r', ko: 'ㄱ', shiftKo: 'ㄲ' },
      { en: 't', ko: 'ㅅ', shiftKo: 'ㅆ' },
      { en: 'y', ko: 'ㅛ' },
      { en: 'u', ko: 'ㅕ' },
      { en: 'i', ko: 'ㅑ' },
      { en: 'o', ko: 'ㅐ', shiftKo: 'ㅒ' },
      { en: 'p', ko: 'ㅔ', shiftKo: 'ㅖ' }
    ],
    [
      { en: 'a', ko: 'ㅁ' },
      { en: 's', ko: 'ㄴ' },
      { en: 'd', ko: 'ㅇ' },
      { en: 'f', ko: 'ㄹ' },
      { en: 'g', ko: 'ㅎ' },
      { en: 'h', ko: 'ㅗ' },
      { en: 'j', ko: 'ㅓ' },
      { en: 'k', ko: 'ㅏ' },
      { en: 'l', ko: 'ㅣ' }
    ],
    [
      { en: 'z', ko: 'ㅋ' },
      { en: 'x', ko: 'ㅌ' },
      { en: 'c', ko: 'ㅊ' },
      { en: 'v', ko: 'ㅍ' },
      { en: 'b', ko: 'ㅠ' },
      { en: 'n', ko: 'ㅜ' },
      { en: 'm', ko: 'ㅡ' }
    ]
  ];

  return (
    <div className="mt-4 p-4 bg-slate-900 text-slate-100 rounded-xl shadow-lg border border-slate-800 transition-all">
      <div className="flex justify-between items-center mb-3">
        <span className="text-[10px] font-black tracking-widest text-slate-400 uppercase flex items-center gap-1.5">
          <span>⌨️</span> {language === 'ko' ? 'KOREAN 2-BUL LAYOUT GUIDE' : 'ENGLISH QWERTY LAYOUT GUIDE'}
        </span>
        <button
          onClick={onToggle}
          className="text-[10px] text-slate-400 hover:text-white font-bold uppercase tracking-wider px-2 py-0.5 rounded hover:bg-slate-800 transition-colors cursor-pointer"
        >
          CLOSE ✕
        </button>
      </div>

      <div className="flex flex-col gap-1.5 max-w-xl mx-auto select-none">
        {rowsKo.map((row, rIdx) => (
          <div key={rIdx} className="flex justify-center gap-1 sm:gap-1.5">
            {row.map((k) => {
              const isTarget = highlightKey === k.en || (targetChar && targetChar.toLowerCase() === k.en);
              const isPressed = activeKey?.toLowerCase() === k.en;

              return (
                <div
                  key={k.en}
                  className={`relative flex flex-col items-center justify-center w-8 h-10 sm:w-11 sm:h-12 rounded-lg font-mono text-sm transition-all border ${
                    isPressed
                      ? 'bg-amber-400 text-slate-900 border-amber-300 scale-95 shadow-inner font-bold'
                      : isTarget
                      ? 'bg-blue-600 text-white border-blue-400 ring-2 ring-blue-400 ring-offset-2 ring-offset-slate-900 font-bold animate-pulse'
                      : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700'
                  }`}
                >
                  <span className="text-xs sm:text-sm font-semibold">
                    {language === 'ko' ? k.ko : k.en.toUpperCase()}
                  </span>
                  {language === 'ko' && (
                    <span className="text-[9px] text-slate-400 font-sans leading-none opacity-80 uppercase">
                      {k.en}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        ))}

        {/* Space bar */}
        <div className="flex justify-center mt-1">
          <div
            className={`w-48 sm:w-64 h-8 rounded-lg border font-mono text-[10px] font-bold tracking-widest flex items-center justify-center transition-all ${
              targetChar === ' '
                ? 'bg-blue-600 text-white border-blue-400 ring-2 ring-blue-400 ring-offset-2 ring-offset-slate-900 font-bold animate-pulse'
                : activeKey === ' '
                ? 'bg-amber-400 text-slate-900 border-amber-300'
                : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
          >
            SPACE
          </div>
        </div>
      </div>
    </div>
  );
};
