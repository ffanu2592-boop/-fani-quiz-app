export interface Question {
  id: string;
  subject: string;
  questionText: string;
  options: string[]; // Standardized to 4 options
  correctAnswerIndex: number; // 0, 1, 2, or 3
  explanation?: string;
}

export interface Subject {
  name: string;
  icon: string; // Lucide icon name
  description: string;
  color: string; // Tailwind color classes (e.g., 'from-blue-500 to-indigo-600')
}

export interface QuizSession {
  id: string;
  dateTime: string;
  subject: string;
  totalQuestions: number;
  score: number; // Number of correct answers
  mode: 'timed' | 'relaxed';
  durationSeconds: number;
  answers: {
    questionText: string;
    options: string[];
    correctAnswerIndex: number;
    userChoiceIndex: number;
    isCorrect: boolean;
    explanation?: string;
  }[];
}

export interface UserStats {
  totalXP: number;
  streakDays: number;
  lastActiveDate: string | null;
  completedQuizzesCount: number;
}

export interface NotebookSource {
  id: string;
  title: string;
  content: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export interface PodcastNode {
  speaker: string;
  text: string;
  feeling: string;
}

