export interface Flashcard {
  question: string;
  answer: string;
}

export interface SessionState {
  round: 1 | 2;
  flashcards: Flashcard[];
  currentIndex: number;
  correctCount: number;
  incorrectCount: number;
  isComplete: boolean;
  failedQuestions: Flashcard[];
}

export interface SessionResult {
  round: 1 | 2;
  total: number;
  correct: number;
  incorrect: number;
  failedQuestions: Flashcard[];
}
