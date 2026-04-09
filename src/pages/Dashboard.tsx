import { Link } from 'react-router-dom';
import { BookOpen, Book, PenLine, HelpCircle, AlertTriangle, Flame, Star, TrendingUp, CheckCircle } from 'lucide-react';
import type { UserProgress } from '../types';
import { lessons } from '../data/lessons';
import { vocabulary } from '../data/vocabulary';
import { quizQuestions } from '../data/quizzes';

interface Props {
  progress: UserProgress;
}

const quickActions = [
  { to: '/lessons', label: 'Continue Learning', sub: 'Grammar & Usage', icon: BookOpen, color: 'bg-primary-600', iconColor: 'text-white' },
  { to: '/vocabulary', label: 'Flashcards', sub: 'Build your vocabulary', icon: Book, color: 'bg-violet-600', iconColor: 'text-white' },
  { to: '/writing', label: 'Writing Lab', sub: 'Practice writing', icon: PenLine, color: 'bg-green-600', iconColor: 'text-white' },
  { to: '/quiz', label: 'Quick Quiz', sub: 'Test yourself', icon: HelpCircle, color: 'bg-orange-500', iconColor: 'text-white' },
  { to: '/mistakes', label: 'Common Mistakes', sub: 'Romanian-specific tips', icon: AlertTriangle, color: 'bg-red-500', iconColor: 'text-white' },
];

export default function Dashboard({ progress }: Props) {
  const level = Math.floor(progress.xp / 200) + 1;
  const xpInLevel = progress.xp % 200;
  const xpPercent = Math.round((xpInLevel / 200) * 100);

  const completedLessons = progress.completedLessons.length;
  const totalLessons = lessons.length;
  const learnedWords = progress.learnedWords.length;
  const totalWords = vocabulary.length;
  const completedQuizzes = progress.completedQuizzes.length;
  const totalQuizCategories = [...new Set(quizQuestions.map(q => q.category))].length;

  const recentLessons = lessons.filter(l => !progress.completedLessons.includes(l.id)).slice(0, 3);

  const tips = [
    'Read English content every day — even 10 minutes helps.',
    'Think in English, not in Romanian. Avoid translating in your head.',
    'Watch English TV with English subtitles — not Romanian ones.',
    'Keep a vocabulary notebook and review it weekly.',
    'Don\'t be afraid to make mistakes — they\'re how you learn!',
    'Record yourself speaking and listen back to catch errors.',
  ];
  const dailyTip = tips[new Date().getDay() % tips.length];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Welcome back! 👋</h1>
        <p className="text-gray-500 mt-1">Keep going — every lesson brings you closer to mastery.</p>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        <StatCard icon={<Flame className="text-orange-500" size={20} />} value={progress.streak} label="Day Streak" />
        <StatCard icon={<Star className="text-yellow-500" size={20} />} value={progress.xp} label="Total XP" />
        <StatCard icon={<CheckCircle className="text-green-500" size={20} />} value={completedLessons} label="Lessons Done" />
        <StatCard icon={<TrendingUp className="text-primary-500" size={20} />} value={`Lv ${level}`} label="Current Level" />
      </div>

      {/* Level Progress */}
      <div className="card mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-semibold text-gray-700">Level {level} Progress</span>
          <span className="text-sm text-gray-400">{xpInLevel} / 200 XP</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-primary-500 to-primary-600 h-3 rounded-full transition-all duration-500"
            style={{ width: `${xpPercent}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1.5">{200 - xpInLevel} XP to reach Level {level + 1}</p>
      </div>

      {/* Progress Overview */}
      <div className="grid sm:grid-cols-3 gap-3 mb-8">
        <ProgressBar label="Lessons" done={completedLessons} total={totalLessons} color="bg-primary-500" />
        <ProgressBar label="Vocabulary" done={learnedWords} total={totalWords} color="bg-violet-500" />
        <ProgressBar label="Quizzes" done={completedQuizzes} total={totalQuizCategories} color="bg-orange-500" />
      </div>

      {/* Daily Tip */}
      <div className="bg-gradient-to-r from-primary-50 to-indigo-50 border border-primary-100 rounded-xl p-4 mb-8">
        <p className="text-xs font-semibold text-primary-600 uppercase tracking-wide mb-1">Daily Tip</p>
        <p className="text-gray-700 text-sm">{dailyTip}</p>
      </div>

      {/* Quick Actions */}
      <h2 className="text-base font-semibold text-gray-900 mb-3">Quick Actions</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
        {quickActions.map(({ to, label, sub, icon: Icon, color }) => (
          <Link
            key={to}
            to={to}
            className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200 transition-all group"
          >
            <div className={`w-10 h-10 ${color} rounded-lg flex items-center justify-center flex-shrink-0`}>
              <Icon size={20} className="text-white" />
            </div>
            <div>
              <div className="font-semibold text-gray-900 text-sm group-hover:text-primary-600 transition-colors">{label}</div>
              <div className="text-xs text-gray-400">{sub}</div>
            </div>
          </Link>
        ))}
      </div>

      {/* Suggested Lessons */}
      {recentLessons.length > 0 && (
        <>
          <h2 className="text-base font-semibold text-gray-900 mb-3">Up Next</h2>
          <div className="space-y-2">
            {recentLessons.map(lesson => (
              <Link
                key={lesson.id}
                to={`/lessons/${lesson.id}`}
                className="flex items-center justify-between p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-primary-200 hover:shadow-md transition-all group"
              >
                <div>
                  <div className="font-medium text-gray-900 text-sm group-hover:text-primary-600 transition-colors">{lesson.title}</div>
                  <div className="text-xs text-gray-400 mt-0.5">{lesson.subtitle}</div>
                </div>
                <span className={`badge text-xs ${
                  lesson.difficulty === 'beginner' ? 'bg-green-100 text-green-700' :
                  lesson.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-red-100 text-red-700'
                }`}>
                  {lesson.difficulty}
                </span>
              </Link>
            ))}
          </div>
        </>
      )}

      {completedLessons === totalLessons && (
        <div className="card text-center mt-4">
          <div className="text-3xl mb-2">🎉</div>
          <h3 className="font-bold text-gray-900">All lessons completed!</h3>
          <p className="text-gray-500 text-sm mt-1">Incredible work. Try the quiz or writing lab to keep improving.</p>
        </div>
      )}
    </div>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string | number; label: string }) {
  return (
    <div className="card flex flex-col items-center text-center p-4">
      <div className="mb-1">{icon}</div>
      <div className="text-xl font-bold text-gray-900">{value}</div>
      <div className="text-xs text-gray-400">{label}</div>
    </div>
  );
}

function ProgressBar({ label, done, total, color }: { label: string; done: number; total: number; color: string }) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
  return (
    <div className="card p-4">
      <div className="flex justify-between mb-1.5">
        <span className="text-xs font-medium text-gray-700">{label}</span>
        <span className="text-xs text-gray-400">{done}/{total}</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-2">
        <div className={`${color} h-2 rounded-full transition-all duration-500`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
