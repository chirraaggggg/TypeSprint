export type TypingStats = {
  wpm: number;
  accuracy: number;
  errors: number;
  timeTaken: number; // in seconds
};

export type TypingMode = 'normal' | 'practice' | 'test';

export type UserSettings = {
  theme: 'light' | 'dark';
  typingMode: TypingMode;
  textSource: 'english' | 'code' | 'quotes';
};

export type LeaderboardEntry = {
  username: string;
  score: number;
  date: string; // ISO date string
};