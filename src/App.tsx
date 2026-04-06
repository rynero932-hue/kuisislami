import React, { useState, useMemo, useEffect, useCallback, Component } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  Trophy, 
  RotateCcw, 
  ChevronRight, 
  Moon, 
  Star,
  Info,
  ArrowLeft,
  Lock,
  Share2,
  Check,
  History,
  ShieldCheck,
  Heart,
  Sparkles,
  Eye,
  Lightbulb,
  MapPin,
  Droplets,
  Clock,
  Map,
  Users,
  Flame,
  X
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { CATEGORIES, ACHIEVEMENTS } from './constants';
import { QuizState, CategoryType, UserProgress, Question } from './types';

const STORAGE_KEY = 'kuis-islami-pintar-progress';

const CoinDisplay = ({ coins }: { coins: number }) => {
  return (
    <div className="flex items-center gap-2 bg-amber-100 px-3 py-1.5 rounded-full border border-amber-200 shadow-sm">
      <motion.div
        key={coins}
        initial={{ scale: 1.5, rotate: 20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 15 }}
      >
        <Sparkles className="w-4 h-4 text-amber-600 fill-current" />
      </motion.div>
      <motion.span 
        key={`text-${coins}`}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="font-bold text-amber-700 text-sm"
      >
        {coins}
      </motion.span>
    </div>
  );
};

const getIcon = (iconName: string) => {
  switch (iconName) {
    case 'Trophy': return <Trophy className="w-6 h-6" />;
    case 'Star': return <Star className="w-6 h-6" />;
    case 'Clock': return <Clock className="w-6 h-6" />;
    case 'History': return <History className="w-6 h-6" />;
    case 'ShieldCheck': return <ShieldCheck className="w-6 h-6" />;
    case 'BookOpen': return <BookOpen className="w-6 h-6" />;
    case 'Users': return <Users className="w-6 h-6" />;
    case 'Heart': return <Heart className="w-6 h-6" />;
    case 'Lightbulb': return <Lightbulb className="w-6 h-6" />;
    case 'MapPin': return <MapPin className="w-6 h-6" />;
    case 'Droplets': return <Droplets className="w-6 h-6" />;
    case 'Map': return <Map className="w-6 h-6" />;
    case 'Sparkles': return <Sparkles className="w-6 h-6" />;
    case 'Flame': return <Flame className="w-6 h-6" />;
    default: return <Trophy className="w-6 h-6" />;
  }
};

const StreakDisplay = ({ streak }: { streak: number }) => {
  return (
    <div className="flex items-center gap-2 bg-rose-100 px-3 py-1.5 rounded-full border border-rose-200 shadow-sm">
      <motion.div
        key={streak}
        initial={{ scale: 1.5, y: 5 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 15 }}
      >
        <Flame className="w-4 h-4 text-rose-600 fill-current" />
      </motion.div>
      <span className="font-bold text-rose-700 text-sm">
        {streak} Hari
      </span>
    </div>
  );
};

const AchievementsModal = ({ 
  unlockedIds, 
  onClose 
}: { 
  unlockedIds: string[], 
  onClose: () => void 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-emerald-50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-xl">
              <Trophy className="w-6 h-6 text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-800">Pencapaian</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-emerald-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-slate-400" />
          </button>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
          {ACHIEVEMENTS.map(achievement => {
            const isUnlocked = unlockedIds.includes(achievement.id);
            return (
              <div 
                key={achievement.id}
                className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all ${
                  isUnlocked 
                    ? 'bg-emerald-50 border-emerald-100' 
                    : 'bg-slate-50 border-slate-100 opacity-60 grayscale'
                }`}
              >
                <div className={`p-3 rounded-xl ${
                  isUnlocked ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'
                }`}>
                  {getIcon(achievement.icon)}
                </div>
                <div className="flex-grow">
                  <h3 className={`font-bold ${isUnlocked ? 'text-emerald-900' : 'text-slate-500'}`}>
                    {achievement.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-tight">
                    {achievement.description}
                  </p>
                </div>
                {isUnlocked && (
                  <div className="bg-emerald-500 text-white p-1 rounded-full">
                    <Check className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="p-6 bg-slate-50 text-center">
          <p className="text-sm text-slate-500">
            Selesaikan lebih banyak kuis untuk membuka semua lencana!
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Error Boundary Component
interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState;
  public props: ErrorBoundaryProps;

  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
    this.props = props;
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 text-center">
          <div className="bg-white p-8 rounded-3xl shadow-xl max-w-sm w-full space-y-6">
            <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
              <XCircle className="w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">Oops! Terjadi Kesalahan</h2>
            <p className="text-slate-500">Aplikasi mengalami masalah teknis. Silakan muat ulang halaman.</p>
            <button 
              onClick={() => window.location.reload()}
              className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all"
            >
              Muat Ulang
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

function App() {
  const [state, setState] = useState<QuizState>({
    currentQuestionIndex: 0,
    score: 0,
    showResult: false,
    selectedAnswer: null,
    isCorrect: null,
    gameState: 'start',
    selectedCategory: null,
    selectedLevelId: null,
    progress: { 
      completedLevels: {}, 
      coins: 100,
      achievements: [],
      streak: 0,
      totalQuestionsAnswered: 0,
      perfectScores: 0
    },
    hintUsed: false,
    showHint: false,
    showIntro: false,
    showExitConfirm: false,
    showAchievements: false,
    newlyUnlockedAchievements: [],
    categorySort: 'default',
    showShareToast: false
  });

  const [isShared, setIsShared] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const today = new Date().toISOString().split('T')[0];

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        let newStreak = parsed.streak || 0;
        const lastPlay = parsed.lastPlayDate;

        if (lastPlay) {
          const lastDate = new Date(lastPlay);
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];

          if (lastPlay === yesterdayStr) {
            newStreak += 1;
          } else if (lastPlay !== today) {
            newStreak = 1;
          }
        } else {
          newStreak = 1;
        }

        const updatedProgress = {
          ...parsed,
          streak: newStreak,
          lastPlayDate: today,
          coins: typeof parsed.coins === 'number' ? parsed.coins : 100,
          achievements: parsed.achievements || [],
          totalQuestionsAnswered: parsed.totalQuestionsAnswered || 0,
          perfectScores: parsed.perfectScores || 0
        };

        // Check for streak achievement
        if (newStreak >= 3 && !updatedProgress.achievements.includes('streak_3')) {
          updatedProgress.achievements.push('streak_3');
          updatedProgress.coins += 100;
          setTimeout(() => {
            triggerConfetti();
            setState(prev => ({ 
              ...prev, 
              newlyUnlockedAchievements: ['streak_3']
            }));
          }, 1000);
        }

        setState(prev => ({ 
          ...prev, 
          progress: updatedProgress
        }));
        
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedProgress));
      } catch (e) {
        console.error("Failed to load progress", e);
      }
    } else {
      const initialProgress = {
        completedLevels: {},
        coins: 100,
        achievements: [],
        streak: 1,
        lastPlayDate: today,
        totalQuestionsAnswered: 0,
        perfectScores: 0
      };
      setState(prev => ({ ...prev, progress: initialProgress }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialProgress));
    }
  }, []);

  // Save progress to localStorage
  const saveProgress = (newProgress: UserProgress) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newProgress));
    setState(prev => ({ ...prev, progress: newProgress }));
  };

  const currentCategory = useMemo(() => 
    CATEGORIES.find(c => c.id === state.selectedCategory), 
  [state.selectedCategory]);

  const sortedCategories = useMemo(() => {
    const cats = [...CATEGORIES];
    if (state.categorySort === 'alpha') {
      return cats.sort((a, b) => a.title.localeCompare(b.title));
    }
    if (state.categorySort === 'levels') {
      return cats.sort((a, b) => b.levels.length - a.levels.length);
    }
    return cats;
  }, [state.categorySort]);

  const currentLevel = useMemo(() => 
    currentCategory?.levels.find(l => l.id === state.selectedLevelId),
  [currentCategory, state.selectedLevelId]);

  const questions = currentLevel?.questions || [];
  const currentQuestion = questions[state.currentQuestionIndex];

  const triggerConfetti = useCallback(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  }, []);

  const goToCategorySelect = () => setState(prev => ({ ...prev, gameState: 'category-select' }));
  
  const selectCategory = (catId: CategoryType) => {
    setState(prev => ({ ...prev, selectedCategory: catId, gameState: 'level-path' }));
  };

  const startLearning = (levelId: number) => {
    const level = currentCategory?.levels.find(l => l.id === levelId);
    if (!level) return;

    setState(prev => ({
      ...prev,
      selectedLevelId: levelId,
      currentQuestionIndex: 0,
      gameState: 'learning'
    }));
  };

  const startLevel = (levelId: number) => {
    if (!state.selectedCategory) return;
    
    const categoryProgress = Number(state.progress.completedLevels[state.selectedCategory]) || 0;
    if (levelId > categoryProgress + 1) return; // Locked

    const level = currentCategory?.levels.find(l => l.id === levelId);
    if (!level) return;

    setState(prev => ({
      ...prev,
      selectedLevelId: levelId,
      currentQuestionIndex: 0,
      score: 0,
      selectedAnswer: null,
      isCorrect: null,
      gameState: 'quiz',
      showIntro: true,
      hintUsed: false,
      showHint: false,
      showExitConfirm: false
    }));
  };

  const repeatLevel = (levelId: number) => {
    startLevel(levelId);
  };

  const startQuiz = () => {
    setState(prev => ({ ...prev, showIntro: false }));
  };

  const requestExitQuiz = () => {
    if (state.gameState === 'quiz' || state.gameState === 'learning') {
      setState(prev => ({ ...prev, showExitConfirm: true }));
    } else {
      resetToPath();
    }
  };

  const confirmExitQuiz = () => {
    setState(prev => ({ 
      ...prev, 
      gameState: 'level-path', 
      showExitConfirm: false,
      selectedLevelId: null,
      currentQuestionIndex: 0,
      score: 0,
      selectedAnswer: null,
      isCorrect: null,
      newlyUnlockedAchievements: []
    }));
  };

  const cancelExitQuiz = () => {
    setState(prev => ({ ...prev, showExitConfirm: false }));
  };

  const handleAnswer = (answer: string) => {
    if (state.selectedAnswer) return;
    const isCorrect = answer === currentQuestion.correctAnswer;
    
    setState(prev => ({
      ...prev,
      selectedAnswer: answer,
      isCorrect,
      score: isCorrect ? prev.score + 1 : prev.score
    }));
  };

  const useHint = () => {
    if (state.showHint || state.progress.coins < 20 || state.selectedAnswer) return;
    
    const newProgress = {
      ...state.progress,
      coins: state.progress.coins - 20
    };
    saveProgress(newProgress);
    
    setState(prev => ({
      ...prev,
      showHint: true,
      hintUsed: true
    }));
  };

  const nextQuestion = () => {
    if (state.currentQuestionIndex + 1 < questions.length) {
      setState(prev => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        selectedAnswer: null,
        isCorrect: null,
        showHint: false,
        hintUsed: false
      }));
    } else {
      // Finish Level
      const scorePercentage = (state.score / questions.length) * 100;
      const isPassed = scorePercentage >= 70;
      const isPerfect = scorePercentage === 100;
      
      let newProgress = { ...state.progress };
      const newAchievements = [...newProgress.achievements];
      const newlyUnlocked: string[] = [];
      
      // Update total questions answered
      newProgress.totalQuestionsAnswered += state.score;
      
      if (isPassed) {
        const currentMax = state.progress.completedLevels[state.selectedCategory!] || 0;
        if (state.selectedLevelId! > currentMax) {
          newProgress = {
            ...newProgress,
            completedLevels: {
              ...newProgress.completedLevels,
              [state.selectedCategory!]: state.selectedLevelId!
            },
            coins: newProgress.coins + 50
          };
        }
        
        if (isPerfect) {
          newProgress.perfectScores += 1;
          if (!newAchievements.includes('perfect_score')) {
            newAchievements.push('perfect_score');
            newlyUnlocked.push('perfect_score');
            newProgress.coins += 100;
          }
        }
        
        // Check for first_step
        if (!newAchievements.includes('first_step')) {
          newAchievements.push('first_step');
          newlyUnlocked.push('first_step');
          newProgress.coins += 50;
        }
        
        // Check for category completion
        const category = CATEGORIES.find(c => c.id === state.selectedCategory);
        if (category && newProgress.completedLevels[category.id] === category.levels.length) {
          const achievementId = `category_${category.id.toLowerCase()}`;
          if (!newAchievements.includes(achievementId)) {
            newAchievements.push(achievementId);
            newlyUnlocked.push(achievementId);
            newProgress.coins += 200;
          }
        }
      }
      
      // Check for knowledge_seeker
      if (newProgress.totalQuestionsAnswered >= 50 && !newAchievements.includes('knowledge_seeker')) {
        newAchievements.push('knowledge_seeker');
        newlyUnlocked.push('knowledge_seeker');
        newProgress.coins += 150;
      }
      
      newProgress.achievements = newAchievements;
      saveProgress(newProgress);
      
      setState(prev => ({ 
        ...prev, 
        gameState: 'end', 
        progress: newProgress,
        newlyUnlockedAchievements: newlyUnlocked
      }));
      
      if (newlyUnlocked.length > 0) {
        triggerConfetti();
      }
    }
  };

  const shareScore = async () => {
    const text = `Alhamdulillah! Saya baru saja menyelesaikan level "${currentLevel?.title}" di Kuis Islami Pintar dengan skor ${state.score}/${questions.length}. Ayo uji wawasan Islammu juga!`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Kuis Islami Pintar', text, url: window.location.href });
      } catch (e) {
        console.error("Share failed", e);
      }
    } else {
      navigator.clipboard.writeText(text);
      setState(prev => ({ ...prev, showShareToast: true }));
      setTimeout(() => setState(prev => ({ ...prev, showShareToast: false })), 3000);
      setIsShared(true);
      setTimeout(() => setIsShared(false), 2000);
    }
  };

  const resetToPath = () => {
    setState(prev => ({
      ...prev,
      gameState: 'level-path',
      selectedLevelId: null,
      currentQuestionIndex: 0,
      score: 0,
      newlyUnlockedAchievements: []
    }));
    setShowConfetti(false);
  };

  const scorePercentage = questions.length > 0 ? Math.round((state.score / questions.length) * 100) : 0;
  const isExcellent = scorePercentage >= 90;
  const isGood = scorePercentage >= 70;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#1e293b] font-sans selection:bg-emerald-100 flex flex-col">
      {/* Toast Notification */}
      <AnimatePresence>
        {state.showShareToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] bg-slate-900 text-white px-6 py-3 rounded-2xl shadow-2xl flex items-center gap-3 font-bold"
          >
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            Skor berhasil disalin!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Achievement Notification at Start */}
      <AnimatePresence>
        {state.gameState === 'start' && state.newlyUnlockedAchievements.includes('streak_3') && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm"
          >
            <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-sm w-full text-center space-y-6 relative">
              <button 
                onClick={() => setState(prev => ({ ...prev, newlyUnlockedAchievements: [] }))}
                className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
              <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto">
                <Flame className="w-10 h-10 text-amber-600 fill-current" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-slate-800">Pejuang Istiqomah!</h3>
                <p className="text-slate-500">Kamu telah bermain selama 3 hari berturut-turut. Teruslah belajar!</p>
              </div>
              <div className="bg-emerald-50 p-4 rounded-2xl flex items-center justify-center gap-2 text-emerald-700 font-bold">
                <CoinDisplay coins={100} />
                <span>Bonus Koin!</span>
              </div>
              <button 
                onClick={() => setState(prev => ({ ...prev, newlyUnlockedAchievements: [] }))}
                className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all"
              >
                Alhamdulillah!
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed inset-0 overflow-hidden pointer-events-none opacity-5">
        <Moon className="absolute top-10 left-10 w-64 h-64 text-emerald-900 rotate-12" />
        <Star className="absolute bottom-20 right-10 w-48 h-48 text-emerald-900 -rotate-12" />
      </div>

      <main className="relative z-10 max-w-2xl mx-auto px-4 py-12 flex-grow flex flex-col justify-center w-full touch-manipulation">
        <AnimatePresence mode="wait">
          {state.gameState === 'start' && (
            <motion.div key="start" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="text-center space-y-8">
              <div className="inline-flex p-4 bg-emerald-100 rounded-3xl mb-4">
                <BookOpen className="w-12 h-12 text-emerald-600" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-emerald-900">Kuis Islami Pintar</h1>
              <p className="text-lg text-slate-600 max-w-md mx-auto">Belajar sejarah, aqidah, dan fiqih dengan cara yang seru dan menantang.</p>
              <div className="flex flex-col gap-3 max-w-xs mx-auto">
                <motion.button 
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    goToCategorySelect();
                  }} 
                  className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-emerald-600 rounded-xl hover:bg-emerald-700 shadow-lg shadow-emerald-200 touch-manipulation"
                >
                  Mulai Belajar
                  <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button 
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    setState(prev => ({ ...prev, showAchievements: true }));
                  }} 
                  className="inline-flex items-center justify-center px-8 py-3 font-bold text-emerald-700 transition-all duration-200 bg-white border-2 border-emerald-100 rounded-xl hover:bg-emerald-50 touch-manipulation"
                >
                  <Trophy className="mr-2 w-5 h-5" />
                  Pencapaian
                </motion.button>
              </div>
            </motion.div>
          )}

          <AnimatePresence>
            {state.showAchievements && (
              <AchievementsModal 
                unlockedIds={state.progress.achievements} 
                onClose={() => setState(prev => ({ ...prev, showAchievements: false }))} 
              />
            )}
          </AnimatePresence>

          {state.gameState === 'category-select' && (
            <motion.div key="cat" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
              <div className="flex items-center justify-between">
                <button 
                  onClick={() => setState(prev => ({ ...prev, gameState: 'start' }))}
                  className="p-2 hover:bg-emerald-50 rounded-full transition-colors text-slate-400 hover:text-emerald-600"
                >
                  <ArrowLeft className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-2">
                  <StreakDisplay streak={state.progress.streak} />
                  <CoinDisplay coins={state.progress.coins} />
                </div>
              </div>
              <div className="text-center space-y-2">
                <h2 className="text-3xl font-bold text-emerald-900">Pilih Topik</h2>
                <p className="text-slate-500">Apa yang ingin kamu pelajari hari ini?</p>
              </div>

              <div className="flex justify-center gap-2 mb-4">
                {[
                  { id: 'default', label: 'Default' },
                  { id: 'alpha', label: 'A-Z' },
                  { id: 'levels', label: 'Level Terbanyak' }
                ].map((sort) => (
                  <motion.button
                    key={sort.id}
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={(e) => {
                      e.preventDefault();
                      setState(prev => ({ ...prev, categorySort: sort.id as any }));
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-bold transition-all touch-manipulation ${
                      state.categorySort === sort.id 
                        ? 'bg-emerald-600 text-white shadow-md' 
                        : 'bg-white text-slate-500 border border-slate-200 hover:border-emerald-300'
                    }`}
                  >
                    {sort.label}
                  </motion.button>
                ))}
              </div>

              <motion.div 
                variants={{
                  show: { transition: { staggerChildren: 0.1 } }
                }}
                initial="hidden"
                animate="show"
                className="grid gap-4"
              >
                <AnimatePresence mode="popLayout">
                  {sortedCategories.map((cat) => {
                    const completedCount = state.progress.completedLevels[cat.id] || 0;
                    const totalLevels = cat.levels.length;
                    const progressPercent = Math.round((completedCount / totalLevels) * 100);

                    return (
                      <motion.button 
                        key={cat.id} 
                        layout
                        variants={{
                          hidden: { opacity: 0, y: 20, scale: 0.95 },
                          show: { opacity: 1, y: 0, scale: 1 }
                        }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ 
                          layout: { type: "spring", stiffness: 500, damping: 30, mass: 1 }
                        }}
                        type="button"
                        onClick={(e) => {
                          e.preventDefault();
                          selectCategory(cat.id);
                        }} 
                        whileHover={{ 
                          y: -8, 
                          borderColor: "rgb(16 185 129)",
                          boxShadow: "0 20px 25px -5px rgb(16 185 129 / 0.1), 0 8px 10px -6px rgb(16 185 129 / 0.1)"
                        }}
                        whileTap={{ scale: 0.98 }}
                        className="group flex flex-col p-6 bg-white rounded-3xl border-2 border-slate-100 transition-all text-left space-y-4 cursor-pointer shadow-sm touch-manipulation"
                      >
                      <div className="flex items-center justify-between w-full">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-2xl ${
                            cat.id === 'Sejarah' ? 'bg-amber-100 text-amber-600' :
                            cat.id === 'Aqidah' ? 'bg-blue-100 text-blue-600' :
                            cat.id === 'Fiqih' ? 'bg-emerald-100 text-emerald-600' :
                            cat.id === 'Muamalah' ? 'bg-purple-100 text-purple-600' :
                            'bg-rose-100 text-rose-700'
                          }`}>
                            {cat.id === 'Sejarah' ? <History className="w-6 h-6" /> :
                             cat.id === 'Aqidah' ? <ShieldCheck className="w-6 h-6" /> :
                             cat.id === 'Fiqih' ? <BookOpen className="w-6 h-6" /> :
                             cat.id === 'Muamalah' ? <Users className="w-6 h-6" /> :
                             <Heart className="w-6 h-6" />}
                          </div>
                          <div>
                            <h3 className="font-bold text-xl text-slate-800">{cat.title}</h3>
                            <p className="text-sm text-slate-500">{cat.description}</p>
                          </div>
                        </div>
                        <ChevronRight className="w-6 h-6 text-slate-300 group-hover:text-emerald-500" />
                      </div>
                      
                      <div className="w-full space-y-1.5">
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          <span>Progress Belajar</span>
                          <span>{progressPercent}%</span>
                        </div>
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${progressPercent}%` }}
                            className={`h-full ${
                              progressPercent === 100 ? 'bg-emerald-500' : 'bg-emerald-400'
                            }`}
                          />
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
                </AnimatePresence>
              </motion.div>
              <motion.button 
                type="button"
                whileTap={{ scale: 0.95 }}
                onClick={(e) => {
                  e.preventDefault();
                  setState(prev => ({ ...prev, gameState: 'start' }));
                }} 
                className="flex items-center gap-2 text-slate-500 hover:text-emerald-600 transition-colors mx-auto font-medium touch-manipulation"
              >
                <ArrowLeft className="w-4 h-4" /> Kembali
              </motion.button>
            </motion.div>
          )}

          {state.gameState === 'level-path' && (
            <motion.div 
              key="path" 
              initial={{ opacity: 0, x: 20 }} 
              animate={{ opacity: 1, x: 0 }} 
              exit={{ opacity: 0, x: -20 }} 
              className="space-y-12 touch-manipulation"
            >
              <div className="flex items-center justify-between">
                <motion.button 
                  type="button"
                  whileTap={{ scale: 0.9 }}
                  onClick={(e) => {
                    e.preventDefault();
                    setState(prev => ({ ...prev, gameState: 'category-select' }));
                  }} 
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors touch-manipulation"
                >
                  <ArrowLeft className="w-6 h-6 text-slate-600" />
                </motion.button>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${
                    currentCategory?.id === 'Sejarah' ? 'bg-amber-100 text-amber-600' :
                    currentCategory?.id === 'Aqidah' ? 'bg-blue-100 text-blue-600' :
                    currentCategory?.id === 'Fiqih' ? 'bg-emerald-100 text-emerald-600' :
                    currentCategory?.id === 'Muamalah' ? 'bg-purple-100 text-purple-600' :
                    'bg-rose-100 text-rose-700'
                  }`}>
                    {currentCategory?.id === 'Sejarah' ? <History className="w-5 h-5" /> :
                     currentCategory?.id === 'Aqidah' ? <ShieldCheck className="w-5 h-5" /> :
                     currentCategory?.id === 'Fiqih' ? <BookOpen className="w-5 h-5" /> :
                     currentCategory?.id === 'Muamalah' ? <Users className="w-5 h-5" /> :
                     <Heart className="w-5 h-5" />}
                  </div>
                  <h2 className="text-2xl font-bold text-emerald-900">{currentCategory?.title}</h2>
                </div>
                <div className="flex items-center gap-2">
                  <StreakDisplay streak={state.progress.streak} />
                  <CoinDisplay coins={state.progress.coins} />
                </div>
              </div>

              <div className="flex flex-col items-center space-y-12 relative py-8">
                <motion.div 
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.8, ease: "circOut" }}
                  style={{ originY: 0 }}
                  className="absolute top-0 bottom-0 w-1 bg-slate-200 left-1/2 -translate-x-1/2 -z-10" 
                />
                
                {currentCategory?.levels.map((level, idx) => {
                  const completedMax = state.progress.completedLevels[state.selectedCategory!] || 0;
                  const isUnlocked = level.id <= completedMax + 1;
                  const isCompleted = level.id <= completedMax;
                  const isCurrent = level.id === completedMax + 1;
                  const offset = idx % 2 === 0 ? '-30px' : '30px';

                  return (
                    <motion.div 
                      key={level.id} 
                      layout
                      initial={{ opacity: 0, y: 40, scale: 0.5 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.5 }}
                      transition={{ 
                        delay: idx * 0.1,
                        type: "spring",
                        stiffness: 260,
                        damping: 20
                      }}
                      style={{ x: offset }} 
                      className="relative group"
                    >
                      {isCurrent && (
                        <motion.div
                          layoutId="current-level-glow"
                          className="absolute inset-0 bg-emerald-400 rounded-full blur-xl opacity-30"
                          animate={{ 
                            scale: [1, 1.4, 1],
                            opacity: [0.2, 0.4, 0.2]
                          }}
                          transition={{ 
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                      )}

                      <motion.button
                        whileHover={isUnlocked ? { scale: 1.1, y: -5 } : {}}
                        whileTap={isUnlocked ? { scale: 0.95 } : {}}
                        onClick={(e) => {
                          e.preventDefault();
                          startLevel(level.id);
                        }}
                        disabled={!isUnlocked}
                        type="button"
                        className={`relative w-20 h-20 rounded-full flex items-center justify-center shadow-xl transition-colors touch-manipulation ${
                          isCompleted ? 'bg-emerald-500 text-white shadow-emerald-200' :
                          isUnlocked ? 'bg-white border-4 border-emerald-500 text-emerald-600 shadow-emerald-100' :
                          'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
                        }`}
                      >
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={isCompleted ? 'completed' : isUnlocked ? 'unlocked' : 'locked'}
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 90 }}
                            className="flex items-center justify-center"
                          >
                            {isCompleted ? <Check className="w-8 h-8" /> :
                             isUnlocked ? <Star className="w-8 h-8 fill-current" /> :
                             <Lock className="w-6 h-6" />}
                          </motion.div>
                        </AnimatePresence>
                        
                        <motion.span 
                          initial={{ opacity: 0, y: 10 }}
                          whileHover={{ opacity: 1, y: 0 }}
                          className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-3 py-1.5 rounded-xl shadow-lg border border-slate-100 text-xs font-bold text-slate-700 pointer-events-none z-30"
                        >
                          {level.title}
                        </motion.span>
                      </motion.button>

                      {isUnlocked && (
                        <div className="absolute -top-2 -right-10 flex flex-col gap-2 z-20">
                          {isCompleted && (
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                e.preventDefault();
                                startLearning(level.id);
                              }}
                              className="w-9 h-9 bg-blue-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-600 transition-colors touch-manipulation"
                              title="Mode Belajar"
                            >
                              <Eye className="w-4 h-4" />
                            </motion.button>
                          )}
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              e.preventDefault();
                              repeatLevel(level.id);
                            }}
                            className="w-9 h-9 bg-amber-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-amber-600 transition-colors touch-manipulation"
                            title="Ulangi Level"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </motion.button>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {state.gameState === 'quiz' && (
            <motion.div key="quiz" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
              {!currentQuestion ? (
                <div className="text-center p-10 text-slate-500 font-medium bg-white rounded-3xl shadow-xl border border-slate-100">
                  Gagal memuat soal. Silakan kembali ke menu utama.
                  <button 
                    onClick={resetToPath} 
                    className="block mx-auto mt-4 px-6 py-3 bg-emerald-100 text-emerald-700 rounded-2xl font-bold hover:bg-emerald-200 transition-all"
                  >
                    Kembali
                  </button>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  {state.showIntro ? (
                    <motion.div
                      key="intro"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                      className="bg-white p-10 rounded-3xl shadow-2xl border border-emerald-100 text-center space-y-6 relative touch-manipulation"
                    >
                    <button 
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        requestExitQuiz();
                      }} 
                      className="absolute top-6 right-6 p-3 hover:bg-rose-50 rounded-2xl transition-all text-slate-400 hover:text-rose-500 group touch-manipulation"
                      title="Keluar Kuis"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity">Keluar</span>
                        <X className="w-6 h-6" />
                      </div>
                    </button>
                    <div className="relative w-24 h-24 mx-auto mb-6">
                      <motion.div 
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ type: "spring", stiffness: 260, damping: 20 }}
                        className="w-full h-full bg-emerald-100 rounded-full flex items-center justify-center"
                      >
                        {(() => {
                          const iconName = currentLevel?.icon || 'Sparkles';
                          const IconComp = {
                            History, BookOpen, MapPin, Users, ShieldCheck, 
                            Star, Heart, Sparkles, Droplets, Clock, Map, Lightbulb
                          }[iconName] || Sparkles;
                          return <IconComp className="w-12 h-12 text-emerald-600" />;
                        })()}
                      </motion.div>
                      <motion.div
                        animate={{ 
                          scale: [1, 1.2, 1],
                          opacity: [0.5, 1, 0.5]
                        }}
                        transition={{ 
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut"
                        }}
                        className="absolute inset-0 bg-emerald-400 rounded-full -z-10 blur-xl opacity-20"
                      />
                    </div>
                    <div className="space-y-2">
                      <h2 className="text-3xl font-bold text-emerald-900">{currentLevel?.title}</h2>
                      <div className="flex items-center justify-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          currentLevel?.difficulty === 'Mudah' ? 'bg-emerald-100 text-emerald-700' :
                          currentLevel?.difficulty === 'Sedang' ? 'bg-amber-100 text-amber-700' :
                          'bg-rose-100 text-rose-700'
                        }`}>
                          {currentLevel?.difficulty || 'Sedang'}
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="text-sm font-medium text-slate-500">{questions.length} Pertanyaan</span>
                      </div>
                    </div>
                    <p className="text-slate-600 leading-relaxed">
                      {currentLevel?.description || 'Uji wawasanmu dalam topik ini dan kumpulkan koin sebanyak-banyaknya!'}
                    </p>
                    <motion.button 
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={(e) => {
                        e.preventDefault();
                        startQuiz();
                      }}
                      className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 touch-manipulation"
                    >
                      Mulai Sekarang
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`question-${state.currentQuestionIndex}`}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-medium text-slate-500">
                  <div className="flex items-center gap-2">
                    <motion.button 
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.preventDefault();
                        requestExitQuiz();
                      }} 
                      className="flex items-center gap-1.5 px-3 py-1.5 hover:bg-rose-50 rounded-xl transition-all text-slate-400 hover:text-rose-600 group touch-manipulation"
                      title="Keluar Kuis"
                    >
                      <X className="w-4 h-4" />
                      <span className="text-xs font-bold">Keluar</span>
                    </motion.button>
                    <span className="text-slate-300">|</span>
                    <span>{currentLevel?.title} • {state.currentQuestionIndex + 1}/{questions.length}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <StreakDisplay streak={state.progress.streak} />
                    <CoinDisplay coins={state.progress.coins} />
                    <span className="text-sm font-bold text-emerald-600">Skor: {state.score}</span>
                  </div>
                </div>
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                  <motion.div className="h-full bg-emerald-500" initial={{ width: 0 }} animate={{ width: `${((state.currentQuestionIndex + 1) / questions.length) * 100}%` }} />
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-xl shadow-emerald-900/5 border border-emerald-50 relative overflow-hidden">
                <div className="flex justify-between items-start mb-8">
                  <h2 className="text-2xl font-bold text-slate-800 leading-snug flex-grow pr-4">{currentQuestion.question}</h2>
                  {!state.selectedAnswer && (
                    <motion.button 
                      type="button"
                      whileTap={{ scale: 0.9 }}
                      onClick={(e) => {
                        e.preventDefault();
                        useHint();
                      }}
                      disabled={state.showHint || state.progress.coins < 20}
                      className={`shrink-0 p-3 rounded-2xl transition-all flex flex-col items-center gap-1 touch-manipulation ${
                        state.showHint ? 'bg-amber-100 text-amber-600' : 
                        state.progress.coins >= 20 ? 'bg-amber-50 text-amber-600 hover:bg-amber-100' : 
                        'bg-slate-50 text-slate-300'
                      }`}
                    >
                      <Sparkles className={`w-5 h-5 ${state.showHint ? 'fill-current' : ''}`} />
                      <span className="text-[10px] font-bold">20</span>
                    </motion.button>
                  )}
                </div>

                <AnimatePresence>
                  {state.showHint && !state.selectedAnswer && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }} 
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-6 p-4 bg-amber-50 border border-amber-100 rounded-2xl flex gap-3 items-start"
                    >
                      <Sparkles className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-bold text-amber-700 uppercase tracking-wider mb-1">Petunjuk</p>
                        <p className="text-sm text-amber-800">{currentQuestion.hint}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.div 
                  variants={{
                    show: { transition: { staggerChildren: 0.1 } }
                  }}
                  initial="hidden"
                  animate="show"
                  className="grid gap-4"
                >
                  {currentQuestion.options.map((option, index) => {
                    const isSelected = state.selectedAnswer === option;
                    const isCorrect = option === currentQuestion.correctAnswer;
                    const showFeedback = state.selectedAnswer !== null;
                    let buttonClass = "w-full p-4 text-left rounded-2xl border-2 transition-all duration-200 flex items-center justify-between ";
                    if (!showFeedback) buttonClass += "border-slate-100 hover:border-emerald-200 hover:bg-emerald-50 text-slate-700";
                    else if (isCorrect) buttonClass += "border-emerald-500 bg-emerald-50 text-emerald-700";
                    else if (isSelected && !isCorrect) buttonClass += "border-rose-500 bg-rose-50 text-rose-700";
                    else buttonClass += "border-slate-50 bg-slate-50 text-slate-400 opacity-60";

                    return (
                      <motion.button 
                        key={index} 
                        variants={{
                          hidden: { opacity: 0, y: 15, scale: 0.98 },
                          show: { opacity: 1, y: 0, scale: 1 }
                        }}
                        type="button"
                        animate={showFeedback ? (
                          isSelected ? (isCorrect ? { scale: [1, 1.06, 1], backgroundColor: '#ecfdf5' } : { x: [0, -6, 6, -6, 6, 0], backgroundColor: '#fff1f2' }) : 
                          (isCorrect ? { scale: 1, opacity: 1, backgroundColor: '#ecfdf5' } : { scale: 0.96, opacity: 0.4 })
                        ) : undefined}
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 25,
                          scale: { type: "tween", duration: 0.4, ease: "easeInOut" },
                          x: { type: "tween", duration: 0.4, ease: "easeInOut" }
                        }}
                        whileHover={!showFeedback ? { x: 6, backgroundColor: 'rgba(16, 185, 129, 0.05)', borderColor: 'rgba(16, 185, 129, 0.2)' } : {}} 
                        whileTap={!showFeedback ? { scale: 0.97 } : {}} 
                        onClick={(e) => {
                          e.preventDefault();
                          handleAnswer(option);
                        }} 
                        disabled={showFeedback} 
                        className={buttonClass + " touch-manipulation"}
                      >
                        <span className="font-medium">{option}</span>
                        <AnimatePresence>
                          {showFeedback && isCorrect && (
                            <motion.div 
                              initial={{ scale: 0, opacity: 0, rotate: -45 }} 
                              animate={{ scale: 1, opacity: 1, rotate: 0 }}
                              className="flex items-center"
                            >
                              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                            </motion.div>
                          )}
                          {showFeedback && isSelected && !isCorrect && (
                            <motion.div 
                              initial={{ scale: 0, opacity: 0, rotate: 45 }} 
                              animate={{ scale: 1, opacity: 1, rotate: 0 }}
                              className="flex items-center"
                            >
                              <XCircle className="w-5 h-5 text-rose-500" />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.button>
                    );
                  })}
                </motion.div>
                <AnimatePresence>
                  {state.selectedAnswer && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, height: 0 }} 
                      animate={{ opacity: 1, y: 0, height: 'auto' }} 
                      transition={{ delay: 0.3, duration: 0.5 }}
                      className="mt-8 pt-8 border-t border-slate-100"
                    >
                      <div className="bg-emerald-50 p-4 rounded-2xl flex gap-3 items-start">
                        <Info className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                        <p className="text-sm text-emerald-800 leading-relaxed">{currentQuestion.explanation}</p>
                      </div>
                      <motion.button 
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={(e) => {
                          e.preventDefault();
                          nextQuestion();
                        }} 
                        className="w-full mt-6 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 touch-manipulation"
                      >
                        {state.currentQuestionIndex + 1 === questions.length ? 'Lihat Hasil' : 'Lanjut'}
                        <ChevronRight className="w-5 h-5" />
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.div>
  )}

          {state.gameState === 'end' && (
            <motion.div key="end" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-8">
              <div className="relative inline-block">
                <AnimatePresence>
                  {isGood && (
                    <motion.div 
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="absolute -top-4 -right-4 bg-yellow-400 p-2 rounded-full shadow-lg z-20"
                    >
                      <Sparkles className="w-6 h-6 text-white" />
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="absolute inset-0 bg-emerald-200 blur-2xl rounded-full opacity-50" />
                <motion.div 
                  initial={{ rotate: -10 }}
                  animate={{ rotate: 0 }}
                  transition={{ type: 'spring', bounce: 0.5 }}
                  className="relative bg-white p-8 rounded-full shadow-2xl"
                >
                  <Trophy className={`w-20 h-20 ${isGood ? 'text-yellow-500' : 'text-slate-300'}`} />
                </motion.div>
              </div>
              <div className="space-y-4">
                <h2 className="text-4xl font-bold text-emerald-900">
                  {isExcellent ? 'Maa Syaa Allah!' : isGood ? 'Alhamdulillah!' : 'Terus Belajar!'}
                </h2>
                <div className="flex flex-col items-center">
                  <motion.span 
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    className="text-7xl font-black text-emerald-600"
                  >
                    {scorePercentage}
                  </motion.span>
                  <span className="text-slate-500 font-medium uppercase tracking-widest text-sm">Skor Akhir</span>
                </div>

                <div className="h-48 w-full max-w-xs mx-auto">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Benar', value: state.score },
                          { name: 'Salah', value: questions.length - state.score },
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                        animationBegin={200}
                        animationDuration={1000}
                      >
                        <Cell fill="#10b981" />
                        <Cell fill="#f43f5e" />
                      </Pie>
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        itemStyle={{ fontWeight: 'bold', fontSize: '12px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-3 max-w-xs mx-auto">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Jawaban Benar:</span>
                    <span className="font-bold text-emerald-600">{state.score}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Jawaban Salah:</span>
                    <span className="font-bold text-rose-500">{questions.length - state.score}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-50 flex justify-between text-sm">
                    <span className="text-slate-500 font-bold">Total Soal:</span>
                    <span className="font-bold text-slate-700">{questions.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Persentase:</span>
                    <span className="font-bold text-emerald-600">{scorePercentage}%</span>
                  </div>
                </div>

                {state.newlyUnlockedAchievements.length > 0 && (
                  <div className="space-y-3 max-w-xs mx-auto">
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pencapaian Baru Dibuka!</h3>
                    <div className="space-y-2">
                      {state.newlyUnlockedAchievements.map(id => {
                        const achievement = ACHIEVEMENTS.find(a => a.id === id);
                        if (!achievement) return null;
                        return (
                          <motion.div 
                            key={id}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="flex items-center gap-3 p-3 bg-emerald-50 border border-emerald-100 rounded-2xl"
                          >
                            <div className="p-2 bg-emerald-500 text-white rounded-xl shadow-sm shadow-emerald-200">
                              {getIcon(achievement.icon)}
                            </div>
                            <div className="text-left">
                              <p className="text-xs font-bold text-emerald-900">{achievement.title}</p>
                              <p className="text-[10px] text-emerald-600 leading-tight">{achievement.description}</p>
                            </div>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {isGood && currentLevel?.keyTakeaways && (
                  <div className="max-w-md mx-auto bg-emerald-50 p-6 rounded-3xl border border-emerald-100 text-left space-y-4">
                    <div className="flex items-center gap-2 text-emerald-700">
                      <Lightbulb className="w-5 h-5" />
                      <h3 className="font-bold">Ringkasan Materi</h3>
                    </div>
                    <ul className="space-y-2">
                      {currentLevel.keyTakeaways.map((takeaway, i) => (
                        <li key={i} className="flex gap-2 text-sm text-emerald-800">
                          <span className="text-emerald-400 font-bold">•</span>
                          {takeaway}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <p className="text-slate-600">
                  Topik: <span className="font-bold">{currentCategory?.title}</span><br />
                  Level: <span className="font-bold">{currentLevel?.title}</span>
                </p>
                {!isGood && (
                  <p className="text-rose-500 text-sm font-medium">
                    Butuh skor minimal 70% untuk membuka level berikutnya.
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-3 max-w-xs mx-auto">
                <motion.button 
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    if (isGood && !showConfetti) {
                      triggerConfetti();
                      setShowConfetti(true);
                    }
                    shareScore();
                  }} 
                  className="inline-flex items-center justify-center px-8 py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 transition-all gap-2 touch-manipulation"
                >
                  {isShared ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
                  {isShared ? 'Tersalin!' : 'Bagikan Skor'}
                </motion.button>
                <motion.button 
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    if (isGood && !showConfetti) {
                      triggerConfetti();
                      setShowConfetti(true);
                    }
                    resetToPath();
                  }} 
                  className="inline-flex items-center justify-center px-8 py-4 bg-emerald-600 text-white font-bold rounded-2xl hover:bg-emerald-700 transition-all gap-2 touch-manipulation"
                >
                  {isGood && !showConfetti ? <Sparkles className="w-5 h-5" /> : <RotateCcw className="w-5 h-5" />}
                  {isGood && !showConfetti ? 'Rayakan & Lanjut' : 'Lanjut Belajar'}
                </motion.button>
              </div>
            </motion.div>
          )}
          {state.gameState === 'learning' && (
            <motion.div key="learning" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-8">
              <div className="flex items-center justify-between">
                <button 
                  onClick={requestExitQuiz} 
                  className="flex items-center gap-2 px-4 py-2 hover:bg-rose-50 rounded-2xl transition-all text-slate-500 hover:text-rose-600 font-bold text-sm"
                >
                  <ArrowLeft className="w-5 h-5" /> Keluar
                </button>
                <div className="text-center">
                  <h2 className="text-xl font-bold text-emerald-900">Mode Belajar</h2>
                  <p className="text-xs text-slate-500">{currentLevel?.title}</p>
                </div>
                <div className="w-10" /> {/* Spacer */}
              </div>

              <div className="space-y-6">
                {questions.map((q, idx) => (
                  <motion.div 
                    key={q.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4"
                  >
                    <div className="flex gap-3">
                      <span className="flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold shrink-0">
                        {idx + 1}
                      </span>
                      <h3 className="font-bold text-slate-800">{q.question}</h3>
                    </div>
                    
                    <div className="grid gap-2 pl-9">
                      {q.options.map((opt, i) => (
                        <div 
                          key={i}
                          className={`p-3 rounded-xl text-sm border ${
                            opt === q.correctAnswer 
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700 font-medium' 
                              : 'bg-slate-50 border-slate-100 text-slate-500'
                          }`}
                        >
                          {opt}
                          {opt === q.correctAnswer && <Check className="inline-block ml-2 w-3 h-3" />}
                        </div>
                      ))}
                    </div>

                    <div className="pl-9 pt-4 border-t border-slate-50 space-y-3">
                      <div className="bg-emerald-50 p-4 rounded-2xl flex gap-3 items-start">
                        <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div className="text-xs text-emerald-800 leading-relaxed">
                          <span className="font-bold block mb-1">Penjelasan:</span>
                          {q.explanation}
                        </div>
                      </div>
                      <div className="bg-amber-50 p-4 rounded-2xl flex gap-3 items-start">
                        <Sparkles className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                        <div className="text-xs text-amber-800 leading-relaxed">
                          <span className="font-bold block mb-1">Petunjuk:</span>
                          {q.hint}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button 
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={(e) => {
                  e.preventDefault();
                  requestExitQuiz();
                }}
                className="w-full py-4 bg-emerald-600 text-white rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 touch-manipulation"
              >
                Selesai Belajar
              </motion.button>
            </motion.div>
          )}

          {state.gameState === 'learning' && currentLevel && (
            <motion.div key="learning" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              <div className="bg-white p-8 rounded-3xl shadow-xl border border-emerald-100">
                <h2 className="text-2xl font-bold text-emerald-900 mb-4">Ringkasan: {currentLevel.title}</h2>
                <ul className="space-y-3">
                  {currentLevel.keyTakeaways?.map((point, idx) => (
                    <li key={idx} className="flex gap-3 text-emerald-800 bg-emerald-50 p-4 rounded-2xl">
                      <Lightbulb className="w-6 h-6 text-emerald-500 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <motion.button 
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    setState(prev => ({ ...prev, gameState: 'level-path' }));
                  }}
                  className="w-full mt-6 py-4 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-colors touch-manipulation"
                >
                  Kembali ke Level
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Watermark */}
      <footer className="py-8 text-center">
        <p className="text-slate-400 text-xs font-medium tracking-widest uppercase opacity-60">
          Created By AiDesign
        </p>
      </footer>

      {/* Exit Confirmation Dialog */}
      <AnimatePresence>
        {state.showExitConfirm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[100] flex items-center justify-center p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-sm w-full shadow-2xl space-y-6 text-center"
            >
              <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto">
                <X className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-slate-800">Keluar dari Kuis?</h3>
                <p className="text-slate-500">Apakah Anda yakin ingin keluar? Progres Anda akan hilang.</p>
              </div>
              <div className="flex gap-3">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    cancelExitQuiz();
                  }}
                  className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-2xl hover:bg-slate-200 transition-colors touch-manipulation"
                >
                  Batal
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.95 }}
                  onClick={(e) => {
                    e.preventDefault();
                    confirmExitQuiz();
                  }}
                  className="flex-1 py-3 bg-rose-600 text-white font-bold rounded-2xl hover:bg-rose-700 transition-colors shadow-lg shadow-rose-200 touch-manipulation"
                >
                  Keluar
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function AppWrapper() {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}
