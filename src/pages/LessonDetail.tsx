import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, AlertCircle, Lightbulb, ChevronRight } from 'lucide-react';
import { lessons } from '../data/lessons';
import type { UserProgress } from '../types';

interface Props {
  progress: UserProgress;
  onComplete: (id: string) => void;
}

export default function LessonDetail({ progress, onComplete }: Props) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const lesson = lessons.find(l => l.id === id);

  if (!lesson) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 text-center">
        <p className="text-gray-500">Lesson not found.</p>
        <Link to="/lessons" className="btn-primary mt-4 inline-block">Back to Lessons</Link>
      </div>
    );
  }

  const isCompleted = progress.completedLessons.includes(lesson.id);
  const currentIndex = lessons.findIndex(l => l.id === id);
  const nextLesson = lessons[currentIndex + 1];

  function handleComplete() {
    onComplete(lesson!.id);
    if (nextLesson) {
      navigate(`/lessons/${nextLesson.id}`);
    } else {
      navigate('/lessons');
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Back */}
      <Link to="/lessons" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-6 transition-colors">
        <ArrowLeft size={16} /> All Lessons
      </Link>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className={`badge text-xs ${
            lesson.difficulty === 'beginner' ? 'bg-green-100 text-green-700' :
            lesson.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
            'bg-red-100 text-red-700'
          }`}>
            {lesson.difficulty}
          </span>
          {isCompleted && (
            <span className="badge bg-green-100 text-green-700 text-xs flex items-center gap-1">
              <CheckCircle size={11} /> Completed
            </span>
          )}
        </div>
        <h1 className="text-2xl font-bold text-gray-900">{lesson.title}</h1>
        <p className="text-gray-500 mt-1 text-sm">{lesson.subtitle}</p>
      </div>

      {/* Romanian Note */}
      {lesson.romanianNote && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-6 flex gap-3">
          <span className="text-xl flex-shrink-0">🇷🇴</span>
          <div>
            <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide mb-1">Romanian speaker note</p>
            <p className="text-amber-900 text-sm">{lesson.romanianNote}</p>
          </div>
        </div>
      )}

      {/* Quick Tips */}
      <div className="bg-primary-50 border border-primary-100 rounded-xl p-4 mb-8">
        <div className="flex items-center gap-2 mb-3">
          <Lightbulb size={16} className="text-primary-600" />
          <span className="text-sm font-semibold text-primary-700">Key Rules</span>
        </div>
        <ul className="space-y-1.5">
          {lesson.tips.map((tip, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-primary-800">
              <span className="text-primary-400 mt-0.5 flex-shrink-0">▸</span>
              {tip}
            </li>
          ))}
        </ul>
      </div>

      {/* Sections */}
      <div className="space-y-8">
        {lesson.sections.map((section, si) => (
          <div key={si}>
            <h2 className="text-lg font-bold text-gray-900 mb-2">{section.heading}</h2>
            <p className="text-gray-600 text-sm mb-4">{section.content}</p>

            <div className="space-y-3">
              {section.examples.map((ex, ei) => (
                <div key={ei} className="rounded-xl border overflow-hidden">
                  {ex.wrong && (
                    <div className="flex items-start gap-3 px-4 py-3 bg-red-50 border-b border-red-100">
                      <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-semibold text-red-600 uppercase tracking-wide">Incorrect</span>
                        <p className="text-sm text-red-800 font-mono mt-0.5">"{ex.wrong}"</p>
                      </div>
                    </div>
                  )}
                  <div className={`flex items-start gap-3 px-4 py-3 ${ex.wrong ? 'bg-green-50' : 'bg-white'}`}>
                    <CheckCircle size={16} className={`flex-shrink-0 mt-0.5 ${ex.wrong ? 'text-green-500' : 'text-primary-400'}`} />
                    <div>
                      {ex.wrong && <span className="text-xs font-semibold text-green-600 uppercase tracking-wide">Correct</span>}
                      <p className={`text-sm font-mono mt-0.5 ${ex.wrong ? 'text-green-800' : 'text-gray-800'}`}>
                        "{ex.correct}"
                      </p>
                      {ex.romanian && (
                        <p className="text-xs text-amber-600 mt-1 flex items-center gap-1">
                          <span>🇷🇴</span> {ex.romanian}
                        </p>
                      )}
                    </div>
                  </div>
                  {ex.explanation && (
                    <div className="bg-gray-50 border-t border-gray-100 px-4 py-2">
                      <p className="text-xs text-gray-500">{ex.explanation}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Complete Button */}
      <div className="mt-10 pt-6 border-t border-gray-100 flex items-center justify-between">
        <Link to="/lessons" className="btn-secondary text-sm">
          ← Back to Lessons
        </Link>
        <button
          onClick={handleComplete}
          className={`flex items-center gap-2 btn-primary text-sm ${isCompleted ? 'bg-green-600 hover:bg-green-700' : ''}`}
        >
          {isCompleted ? (
            <><CheckCircle size={16} /> Completed — Next</>
          ) : (
            <>{nextLesson ? 'Mark Done & Continue' : 'Mark as Complete'} <ChevronRight size={16} /></>
          )}
        </button>
      </div>
    </div>
  );
}
