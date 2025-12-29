export interface Question {
  id: number;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface QuizState {
  currentQuestionIndex: number;
  answers: Record<number, 'A' | 'B' | 'C' | 'D' | null>; // User's selected answer per question ID
  isFinished: boolean;
}