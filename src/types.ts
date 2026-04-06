export type CategoryType = 'Sejarah' | 'Aqidah' | 'Fiqih' | 'Akhlak' | 'Muamalah';

export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  hint: string;
}

export interface Level {
  id: number;
  title: string;
  description: string;
  difficulty: 'Mudah' | 'Sedang' | 'Sulit';
  questions: Question[];
  keyTakeaways: string[];
  icon?: string;
}

export interface Category {
  id: CategoryType;
  title: string;
  description: string;
  levels: Level[];
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface UserProgress {
  completedLevels: Record<string, number>; // categoryId: maxCompletedLevelId
  coins: number;
  achievements: string[]; // IDs of unlocked achievements
  lastPlayDate?: string;
  streak: number;
  totalQuestionsAnswered: number;
  perfectScores: number;
}

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  showResult: boolean;
  selectedAnswer: string | null;
  isCorrect: boolean | null;
  gameState: 'start' | 'category-select' | 'level-path' | 'quiz' | 'end' | 'learning';
  selectedCategory: CategoryType | null;
  selectedLevelId: number | null;
  progress: UserProgress;
  hintUsed: boolean;
  showHint: boolean;
  showIntro: boolean;
  showExitConfirm: boolean;
  showAchievements: boolean;
  newlyUnlockedAchievements: string[];
  categorySort: 'default' | 'alpha' | 'levels';
  showShareToast: boolean;
}
