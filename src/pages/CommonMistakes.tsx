import { commonMistakes } from '../data/writingPrompts';
import { AlertTriangle, CheckCircle, XCircle } from 'lucide-react';

export default function CommonMistakes() {
  const categories = [...new Set(commonMistakes.map(m => m.category))];

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Common Mistakes for Romanians</h1>
        <p className="text-gray-500 text-sm mt-1">
          These are the most frequent errors Romanian speakers make in English — with explanations of why they happen and how to fix them.
        </p>
      </div>

      {/* Intro banner */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8 flex gap-3">
        <span className="text-2xl flex-shrink-0">🇷🇴</span>
        <div>
          <p className="text-sm font-semibold text-amber-800 mb-1">Why do these happen?</p>
          <p className="text-amber-700 text-sm">
            Many English mistakes made by Romanian speakers come from direct translation, false friends (words that look similar but mean different things),
            or missing English concepts (like articles, which Romanian expresses differently).
            Understanding WHY you make a mistake helps you stop making it.
          </p>
        </div>
      </div>

      {categories.map(cat => {
        const catMistakes = commonMistakes.filter(m => m.category === cat);
        return (
          <div key={cat} className="mb-10">
            <h2 className="text-base font-bold text-gray-900 mb-4 flex items-center gap-2">
              <span className={`badge text-xs ${
                cat === 'Grammar' ? 'bg-blue-100 text-blue-700' :
                cat === 'Vocabulary' ? 'bg-purple-100 text-purple-700' :
                cat === 'Articles' ? 'bg-green-100 text-green-700' :
                'bg-gray-100 text-gray-600'
              }`}>{cat}</span>
              {cat} Mistakes
            </h2>
            <div className="space-y-4">
              {catMistakes.map(mistake => (
                <div key={mistake.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                  {/* Header */}
                  <div className="flex items-start gap-3 p-4 border-b border-gray-100 bg-gray-50">
                    <AlertTriangle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm">{mistake.correction}</h3>
                      <p className="text-gray-500 text-xs mt-0.5">{mistake.mistake}</p>
                    </div>
                  </div>

                  {/* Explanation */}
                  <div className="p-4">
                    <p className="text-sm text-gray-700 mb-3">{mistake.explanation}</p>

                    {/* Romanian reason */}
                    <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2 mb-4">
                      <span className="text-sm flex-shrink-0">🇷🇴</span>
                      <p className="text-xs text-amber-800">{mistake.romanianReason}</p>
                    </div>

                    {/* Examples */}
                    <div className="space-y-2">
                      {mistake.examples.filter(e => e.wrong || e.right).map((ex, i) => (
                        <div key={i} className="space-y-1">
                          {ex.wrong && (
                            <div className="flex items-start gap-2 text-sm">
                              <XCircle size={14} className="text-red-400 flex-shrink-0 mt-0.5" />
                              <span className="text-red-700 font-mono text-xs">{ex.wrong}</span>
                            </div>
                          )}
                          {ex.right && (
                            <div className="flex items-start gap-2 text-sm">
                              <CheckCircle size={14} className="text-green-500 flex-shrink-0 mt-0.5" />
                              <span className="text-green-700 font-mono text-xs">{ex.right}</span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
