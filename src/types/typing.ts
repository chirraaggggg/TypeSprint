export interface TypingStats {
  wpm: number; // Words per minute
  accuracy: number; // Accuracy percentage
  errors: number; // Number of errors made
  timeTaken: number; // Time taken in seconds
}

export interface TypingConfig {
  mode: 'normal' | 'practice' | 'test'; // Typing mode
  textSource: 'english' | 'code' | 'quotes'; // Source of text for typing
  duration: number; // Duration of the typing test in seconds
}

export interface TypingSession {
  stats: TypingStats; // Statistics for the current session
  config: TypingConfig; // Configuration for the current session
  isActive: boolean; // Indicates if the typing session is active
}