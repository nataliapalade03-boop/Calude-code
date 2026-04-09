import { Link } from 'react-router-dom';
import { CheckCircle, ChevronRight } from 'lucide-react';
import { lessons, lessonCategories } from '../data/lessons';
import type { UserProgress } from '../types';

interface Props {
  progress: UserProgress;
}

export default function Lessons({ progress }: Props) {
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Grammar Lessons</h1>
        <p className="text-gray-500 mt-1 text-sm">
          Structured lessons with Romanian-specific explanations and examples.
        </p>
      </div>

      <div className="space-y-3">
        {lessons.map((lesson, index) => {
          const done = progress.completedLessons.includes(lesson.id);
          const categoryInfo = lessonCategories.find(c => c.id === lesson.category);
          return (
            <Link
              key={lesson.id}
              to={`/lessons/${lesson.id}`}
              className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:border-primary-200 hover:shadow-md transition-all group"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-xl border border-gray-100">
                {categoryInfo?.icon}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-medium">Lesson {index + 1}</span>
                  <span className={`badge text-xs ${
                    lesson.difficulty === 'beginner' ? 'bg-green-100 text-green-700' :
                    lesson.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>
                    {lesson.difficulty}
                  </span>
                  {done && (
                    <span className="badge bg-green-100 text-green-700 text-xs flex items-center gap-0.5">
                      <CheckCircle size={11} /> Done
                    </span>
                  )}
                </div>
                <div className="font-semibold text-gray-900 text-sm mt-0.5 group-hover:text-primary-600 transition-colors truncate">
                  {lesson.title}
                </div>
                <div className="text-xs text-gray-400 truncate">{lesson.subtitle}</div>
              </div>
              <ChevronRight size={18} className="text-gray-300 flex-shrink-0 group-hover:text-primary-400 transition-colors" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
