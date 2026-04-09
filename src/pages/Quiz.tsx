import { useState } from 'react';
import { quizQuestions } from '../data/quizzes';
import type { UserProgress } from '../types';
import { CheckCircle, XCircle, Trophy, RotateCcw, ChevronRight } from 'lucide-react';

interface Props {
  progress: UserProgress;
  onScore: (id: string, score: number, total: number) => void;
}

type Phase = 'intro' | 'quiz' | 'result';

export default function Quiz({ progress, onScore }: Props) {
  const [phase, setPhase] = useState<Phase>('intro');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const categories = ['all', ...new Set(quizQuestions.map(q => q.category))];

  const questions = selectedCategory === 'all'
    ? quizQuestions
    : quizQuestions.filter(q => q.category === selectedCategory);

  const q = questions[current];

  function startQuiz() {
    setCurrent(0);
    setAnswers([]);
    setSelected(null);
    setConfirmed(false);
    setPhase('quiz');
  }

  function confirm() {
    if (selected === null) return;
    setConfirmed(true);
  }

  function next() {
    const newAnswers = [...answers, selected ?? -1];
    if (current < questions.length - 1) {
      setAnswers(newAnswers);
      setCurrent(c => c + 1);
      setSelected(null);
      setConfirmed(false);
    } else {
      setAnswers(newAnswers);
      const score = newAnswers.filter((a, i) => a === questions[i].correctAnswer).length;
      onScore(selectedCategory, score, questions.length);
      setPhase('result');
    }
  }

  if (phase === 'intro') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Quiz</h1>
        <p className="text-gray-500 text-sm mb-8">Test your knowledge with targeted questions.</p>

        <h2 className="text-sm font-semibold text-gray-700 mb-3">Choose a Category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`p-3 rounded-xl border text-sm font-medium transition-all ${
                selectedCategory === cat
                  ? 'border-primary-400 bg-primary-50 text-primary-700'
                  : 'border-gray-100 bg-white text-gray-700 hover:border-gray-200'
              }`}
            >
              {cat === 'all' ? '🎯 All Topics' : cat}
            </button>
          ))}
        </div>

        {selectedCategory !== 'all' && progress.quizScores[selectedCategory] !== undefined && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-3 mb-4 text-sm text-green-700 flex items-center gap-2">
            <Trophy size={16} />
            Last score: {progress.quizScores[selectedCategory]}/{quizQuestions.filter(q => q.category === selectedCategory).length}
          </div>
        )}

        <div className="card mb-6">
          <p className="text-sm text-gray-600">
            <strong>{questions.length} questions</strong> on {selectedCategory === 'all' ? 'all topics' : selectedCategory}.
            You'll get immediate feedback and explanations for each answer.
          </p>
        </div>

        <button onClick={startQuiz} className="btn-primary w-full flex items-center justify-center gap-2">
          Start Quiz <ChevronRight size={18} />
        </button>
      </div>
    );
  }

  if (phase === 'result') {
    const score = answers.filter((a, i) => a === questions[i].correctAnswer).length;
    const pct = Math.round((score / questions.length) * 100);
    const emoji = pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '💪' : '📚';
    const message = pct >= 90 ? 'Excellent work!' : pct >= 70 ? 'Great job!' : pct >= 50 ? 'Good effort — keep practising!' : 'Keep studying and try again!';

    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <div className="text-5xl mb-3">{emoji}</div>
          <h1 className="text-2xl font-bold text-gray-900">{message}</h1>
          <p className="text-5xl font-bold text-primary-600 mt-4">{score}/{questions.length}</p>
          <p className="text-gray-400 mt-1">{pct}% correct</p>
        </div>

        {/* Review answers */}
        <div className="space-y-3 mb-8">
          {questions.map((q, i) => {
            const userAnswer = answers[i];
            const isCorrect = userAnswer === q.correctAnswer;
            return (
              <div key={q.id} className={`p-4 rounded-xl border ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                <div className="flex items-start gap-2">
                  {isCorrect
                    ? <CheckCircle size={16} className="text-green-500 flex-shrink-0 mt-0.5" />
                    : <XCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 mb-1">{q.question}</p>
                    {!isCorrect && q.options && (
                      <>
                        <p className="text-xs text-red-600">Your answer: {q.options[userAnswer as number] ?? 'Not answered'}</p>
                        <p className="text-xs text-green-700">Correct: {q.options[q.correctAnswer as number]}</p>
                      </>
                    )}
                    <p className="text-xs text-gray-500 mt-1">{q.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex gap-3">
          <button onClick={() => setPhase('intro')} className="btn-secondary flex-1 flex items-center justify-center gap-2">
            <RotateCcw size={16} /> Change Category
          </button>
          <button onClick={startQuiz} className="btn-primary flex-1 flex items-center justify-center gap-2">
            <RotateCcw size={16} /> Retry
          </button>
        </div>
      </div>
    );
  }

  // Quiz phase
  const isCorrect = confirmed && selected === q.correctAnswer;

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Progress */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm text-gray-400">Question {current + 1} of {questions.length}</span>
        <span className="badge bg-gray-100 text-gray-600 text-xs">{q.category}</span>
      </div>
      <div className="w-full bg-gray-100 rounded-full h-1.5 mb-8">
        <div
          className="bg-primary-500 h-1.5 rounded-full transition-all"
          style={{ width: `${((current + (confirmed ? 1 : 0)) / questions.length) * 100}%` }}
        />
      </div>

      {/* Question */}
      <h2 className="text-lg font-bold text-gray-900 mb-6">{q.question}</h2>

      {/* Options */}
      <div className="space-y-2 mb-6">
        {q.options?.map((option, idx) => {
          let style = 'border-gray-200 bg-white text-gray-700 hover:border-gray-300';
          if (selected === idx && !confirmed) style = 'border-primary-400 bg-primary-50 text-primary-700';
          if (confirmed) {
            if (idx === q.correctAnswer) style = 'border-green-400 bg-green-50 text-green-700';
            else if (idx === selected && selected !== q.correctAnswer) style = 'border-red-400 bg-red-50 text-red-700';
            else style = 'border-gray-100 bg-gray-50 text-gray-400';
          }

          return (
            <button
              key={idx}
              onClick={() => !confirmed && setSelected(idx)}
              disabled={confirmed}
              className={`w-full text-left p-3.5 rounded-xl border font-medium text-sm transition-all flex items-center gap-3 ${style}`}
            >
              <span className={`w-6 h-6 rounded-full border flex-shrink-0 flex items-center justify-center text-xs font-bold ${
                confirmed && idx === q.correctAnswer ? 'border-green-400 bg-green-100 text-green-700' :
                confirmed && idx === selected && selected !== q.correctAnswer ? 'border-red-400 bg-red-100 text-red-700' :
                selected === idx && !confirmed ? 'border-primary-400 bg-primary-100 text-primary-700' :
                'border-gray-300 text-gray-400'
              }`}>
                {String.fromCharCode(65 + idx)}
              </span>
              {option}
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {confirmed && (
        <div className={`p-4 rounded-xl border mb-6 ${isCorrect ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
          <div className="flex items-center gap-2 mb-1">
            {isCorrect
              ? <CheckCircle size={16} className="text-green-600" />
              : <XCircle size={16} className="text-red-600" />}
            <span className={`text-sm font-semibold ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
              {isCorrect ? 'Correct!' : 'Not quite.'}
            </span>
          </div>
          <p className="text-sm text-gray-700">{q.explanation}</p>
        </div>
      )}

      {/* Buttons */}
      <div className="flex justify-end">
        {!confirmed ? (
          <button
            onClick={confirm}
            disabled={selected === null}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Check Answer
          </button>
        ) : (
          <button onClick={next} className="btn-primary flex items-center gap-2">
            {current < questions.length - 1 ? <>Next <ChevronRight size={18} /></> : <>See Results <Trophy size={18} /></>}
          </button>
        )}
      </div>
    </div>
  );
}
