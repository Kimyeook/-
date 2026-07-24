export type Language = 'ko' | 'en';
export type PracticeModeType = 'short' | 'long' | 'words' | 'custom';
export type AppTab = 'practice' | 'game' | 'stats';

export interface TypingStats {
  cpm: number; // Characters per minute
  wpm: number; // Words per minute
  accuracy: number; // Percentage
  typedChars: number;
  correctChars: number;
  mistakes: number;
  elapsedSeconds: number;
}

export interface PracticeHistoryItem {
  id: string;
  date: string;
  lang: Language;
  mode: PracticeModeType;
  title: string;
  cpm: number;
  accuracy: number;
  durationSeconds: number;
}

export interface GameWord {
  id: string;
  text: string;
  x: number; // Percentage or absolute X
  y: number; // Absolute Y
  speed: number;
  color?: string;
  isSpecial?: boolean; // Bonus word
}

export interface GameStats {
  score: number;
  level: number;
  lives: number;
  maxLives: number;
  highScore: number;
  combo: number;
  maxCombo: number;
  wordsCleared: number;
}
