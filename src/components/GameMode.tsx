import React, { useState, useEffect, useRef } from 'react';
import { Language, GameWord, GameStats } from '../types';
import { TYPING_DATA } from '../data/typingData';
import { sounds } from '../utils/audio';
import { Play, RotateCcw, Heart, Zap, Award, Flame, Volume2 } from 'lucide-react';

export const GameMode: React.FC = () => {
  const [lang, setLang] = useState<Language>('ko');
  const [gameSpeed, setGameSpeed] = useState<number>(1.0);
  const [inputVal, setInputVal] = useState<string>('');
  
  const [stats, setStats] = useState<GameStats>({
    score: 0,
    level: 1,
    lives: 5,
    maxLives: 5,
    highScore: 0,
    combo: 0,
    maxCombo: 0,
    wordsCleared: 0
  });

  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const gameWordsRef = useRef<GameWord[]>([]);
  const requestRef = useRef<number | null>(null);
  const lastSpawnRef = useRef<number>(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Load High Score from LocalStorage
  useEffect(() => {
    const saved = localStorage.getItem('shani_typing_highscore');
    if (saved) {
      setStats((prev) => ({ ...prev, highScore: parseInt(saved, 10) || 0 }));
    }
  }, []);

  // Handle Game Loop
  useEffect(() => {
    if (!isPlaying || isGameOver) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Resize canvas
    canvas.width = canvas.offsetWidth;
    canvas.height = 420;

    let lastTime = performance.now();

    const loop = (time: number) => {
      const delta = (time - lastTime) / 1000;
      lastTime = time;

      // Clear canvas with sleek dark gradient
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background decorative grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Danger line at bottom
      const dangerY = canvas.height - 40;
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.4)';
      ctx.lineWidth = 2;
      ctx.setLineDash([8, 4]);
      ctx.beginPath();
      ctx.moveTo(0, dangerY);
      ctx.lineTo(canvas.width, dangerY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Spawn word periodically
      if (time - lastSpawnRef.current > Math.max(800, 3200 / gameSpeed)) {
        spawnWord(canvas.width);
        lastSpawnRef.current = time;
      }

      // Update and draw words
      const words = gameWordsRef.current;
      for (let i = words.length - 1; i >= 0; i--) {
        const w = words[i];
        w.y += (40 + gameSpeed * 25) * delta;

        // Draw falling word
        ctx.font = 'bold 22px "Nanum Gothic Coding", monospace';
        ctx.textAlign = 'center';

        // Glow effect
        ctx.shadowColor = w.isSpecial ? '#f59e0b' : '#38bdf8';
        ctx.shadowBlur = 10;
        ctx.fillStyle = w.isSpecial ? '#fbbf24' : '#f8fafc';

        ctx.fillText(w.text, w.x, w.y);
        ctx.shadowBlur = 0; // Reset shadow

        // Check floor hit
        if (w.y >= dangerY) {
          sounds.playError();
          words.splice(i, 1);

          setStats((prev) => {
            const nextLives = prev.lives - 1;
            if (nextLives <= 0) {
              sounds.playGameOver();
              setIsGameOver(true);
              setIsPlaying(false);

              // Check highscore
              if (prev.score > prev.highScore) {
                localStorage.setItem('shani_typing_highscore', prev.score.toString());
              }
            }
            return {
              ...prev,
              lives: Math.max(0, nextLives),
              combo: 0
            };
          });
        }
      }

      requestRef.current = requestAnimationFrame(loop);
    };

    requestRef.current = requestAnimationFrame(loop);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isPlaying, isGameOver, gameSpeed]);

  const spawnWord = (canvasWidth: number) => {
    const list = TYPING_DATA[lang].words;
    const wordText = list[Math.floor(Math.random() * list.length)];
    const isSpecial = Math.random() < 0.2; // 20% chance for bonus word

    const newWord: GameWord = {
      id: Math.random().toString(),
      text: wordText,
      x: Math.random() * (canvasWidth - 160) + 80,
      y: 20,
      speed: gameSpeed,
      isSpecial
    };

    gameWordsRef.current.push(newWord);
  };

  const startGame = () => {
    gameWordsRef.current = [];
    setIsPlaying(true);
    setIsGameOver(false);
    setStats((prev) => ({
      ...prev,
      score: 0,
      level: 1,
      lives: 5,
      combo: 0,
      wordsCleared: 0
    }));
    setInputVal('');
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isPlaying || isGameOver || !inputVal.trim()) return;

    const trimmed = inputVal.trim();
    const words = gameWordsRef.current;
    const matchIndex = words.findIndex((w) => w.text === trimmed);

    if (matchIndex !== -1) {
      const word = words[matchIndex];
      words.splice(matchIndex, 1);
      sounds.playPop();

      setStats((prev) => {
        const nextCombo = prev.combo + 1;
        const comboBonus = nextCombo > 3 ? nextCombo * 5 : 0;
        const points = (word.isSpecial ? 30 : 10) + comboBonus;
        const newScore = prev.score + points;
        const newHigh = Math.max(newScore, prev.highScore);

        if (newHigh > prev.highScore) {
          localStorage.setItem('shani_typing_highscore', newHigh.toString());
        }

        return {
          ...prev,
          score: newScore,
          highScore: newHigh,
          combo: nextCombo,
          maxCombo: Math.max(nextCombo, prev.maxCombo),
          wordsCleared: prev.wordsCleared + 1
        };
      });
    } else {
      sounds.playError();
      setStats((prev) => ({ ...prev, combo: 0 }));
    }

    setInputVal('');
  };

  const adjustSpeed = (delta: number) => {
    setGameSpeed((prev) => Math.min(3.5, Math.max(0.5, parseFloat((prev + delta).toFixed(1)))));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Game Control Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-sm border border-slate-200 mb-4 flex flex-wrap items-center justify-between gap-4">
        {/* Language selector */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">LANGUAGE:</span>
          <button
            onClick={() => setLang('ko')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
              lang === 'ko' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            KOREAN
          </button>
          <button
            onClick={() => setLang('en')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
              lang === 'en' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
            }`}
          >
            ENGLISH
          </button>
        </div>

        {/* Speed Adjustment */}
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">SPEED:</span>
          <button
            onClick={() => adjustSpeed(-0.2)}
            className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm cursor-pointer border border-slate-200"
          >
            -
          </button>
          <span className="font-mono font-bold text-sm text-blue-600 w-12 text-center">
            {gameSpeed.toFixed(1)}x
          </span>
          <button
            onClick={() => adjustSpeed(0.2)}
            className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm cursor-pointer border border-slate-200"
          >
            +
          </button>
        </div>

        {/* Lives & Score */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            {[...Array(stats.maxLives)].map((_, i) => (
              <Heart
                key={i}
                className={`w-5 h-5 ${
                  i < stats.lives ? 'text-red-500 fill-red-500 animate-pulse' : 'text-slate-300'
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 font-mono text-sm font-bold text-white bg-blue-600 px-3 py-1 rounded-xl shadow-xs shadow-blue-200">
            <Award className="w-4 h-4 text-blue-100" />
            <span>{stats.score} PTS</span>
          </div>
        </div>
      </div>

      {/* Game Canvas Box */}
      <div className="relative bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-xl">
        <canvas ref={canvasRef} className="w-full h-[420px] block" />

        {/* Combo Indicator */}
        {stats.combo > 2 && (
          <div className="absolute top-4 right-4 bg-amber-500/90 backdrop-blur-md text-slate-900 font-black px-4 py-1.5 rounded-full shadow-lg border border-amber-300 flex items-center gap-1.5 animate-bounce">
            <Flame className="w-4 h-4 fill-slate-900" />
            <span className="text-xs uppercase tracking-wider">{stats.combo} COMBO!</span>
          </div>
        )}

        {/* Start Game Overlay if not active */}
        {!isPlaying && !isGameOver && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white">
            <div className="w-14 h-14 rounded-2xl bg-blue-600/30 border border-blue-400 text-blue-400 flex items-center justify-center mb-4 shadow-lg shadow-blue-900/50">
              <Zap className="w-7 h-7" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-black mb-2 uppercase tracking-tight">산성비 단어 게임</h2>
            <p className="text-slate-400 text-xs max-w-sm mb-6">
              위에서 내려오는 단어가 바닥에 닿기 전에 신속하게 입력하고 Enter를 누르세요!
            </p>
            <button
              onClick={startGame}
              className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-xl shadow-blue-600/30 transition-all cursor-pointer flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>START CHALLENGE</span>
            </button>
          </div>
        )}

        {/* Game Over Overlay */}
        {isGameOver && (
          <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-xs flex flex-col items-center justify-center p-6 text-center text-white">
            <h2 className="text-3xl font-black text-red-500 mb-2 tracking-tight uppercase">GAME OVER</h2>
            <p className="text-slate-400 text-xs mb-6">단어가 바닥에 모두 내려왔습니다.</p>

            <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-800 grid grid-cols-2 gap-4 max-w-xs w-full mb-6 text-center">
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block mb-1">SCORE</span>
                <span className="text-2xl font-mono font-bold text-blue-400">{stats.score}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block mb-1">BEST</span>
                <span className="text-2xl font-mono font-bold text-amber-400">{stats.highScore}</span>
              </div>
            </div>

            <button
              onClick={startGame}
              className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs uppercase tracking-wider shadow-xl shadow-blue-600/30 transition-all cursor-pointer flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              <span>PLAY AGAIN</span>
            </button>
          </div>
        )}
      </div>

      {/* Typing Form Input */}
      <form onSubmit={handleInputSubmit} className="mt-4">
        <div className="flex gap-2">
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            disabled={!isPlaying || isGameOver}
            placeholder={isPlaying ? '단어를 입력하고 Enter를 누르세요!' : '게임 시작 버튼을 누르세요'}
            className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 focus:outline-none text-base font-bold font-mono text-center shadow-inner disabled:bg-slate-100 disabled:text-slate-400"
          />
          <button
            type="submit"
            disabled={!isPlaying || isGameOver}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold text-xs uppercase tracking-wider shadow-md shadow-blue-200 transition-all cursor-pointer"
          >
            SUBMIT
          </button>
        </div>
      </form>
    </div>
  );
};
