import { useState } from 'react';
import { writingPrompts } from '../data/writingPrompts';
import type { UserProgress } from '../types';
import { Lightbulb, ChevronDown, ChevronUp, BookOpen, PenLine, CheckCircle } from 'lucide-react';

interface Props {
  progress: UserProgress;
  onSubmit: () => void;
}

export default function WritingLab({ progress, onSubmit }: Props) {
  const [selectedPrompt, setSelectedPrompt] = useState(writingPrompts[0]);
  const [text, setText] = useState('');
  const [showTips, setShowTips] = useState(true);
  const [showSample, setShowSample] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  function handleSubmit() {
    if (text.trim().length < 30) return;
    onSubmit();
    setSubmitted(true);
  }

  function handleNew(prompt: typeof writingPrompts[0]) {
    setSelectedPrompt(prompt);
    setText('');
    setSubmitted(false);
    setShowSample(false);
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Writing Lab</h1>
        <p className="text-gray-500 text-sm mt-1">
          Practice writing in English with guided prompts. {progress.writingSubmissions > 0 && `You've submitted ${progress.writingSubmissions} piece${progress.writingSubmissions !== 1 ? 's' : ''}.`}
        </p>
      </div>

      {/* Prompt Selector */}
      <div className="grid sm:grid-cols-2 gap-2 mb-6">
        {writingPrompts.map(p => (
          <button
            key={p.id}
            onClick={() => handleNew(p)}
            className={`text-left p-3 rounded-xl border transition-all ${
              selectedPrompt.id === p.id
                ? 'border-primary-400 bg-primary-50'
                : 'border-gray-100 bg-white hover:border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-semibold text-gray-900">{p.title}</span>
              <span className={`badge text-xs ${
                p.level === 'B1' ? 'bg-green-100 text-green-700' :
                p.level === 'B2' ? 'bg-yellow-100 text-yellow-700' :
                p.level === 'C1' ? 'bg-orange-100 text-orange-700' :
                'bg-red-100 text-red-700'
              }`}>{p.level}</span>
            </div>
            <p className="text-xs text-gray-400 line-clamp-2">{p.prompt}</p>
          </button>
        ))}
      </div>

      {/* Writing Prompt */}
      <div className="card mb-4">
        <div className="flex items-center gap-2 mb-3">
          <PenLine size={18} className="text-primary-600" />
          <h2 className="font-bold text-gray-900">{selectedPrompt.title}</h2>
          <span className={`badge text-xs ml-auto ${
            selectedPrompt.level === 'B1' ? 'bg-green-100 text-green-700' :
            selectedPrompt.level === 'B2' ? 'bg-yellow-100 text-yellow-700' :
            selectedPrompt.level === 'C1' ? 'bg-orange-100 text-orange-700' :
            'bg-red-100 text-red-700'
          }`}>{selectedPrompt.level}</span>
        </div>
        <p className="text-gray-700 text-sm leading-relaxed">{selectedPrompt.prompt}</p>

        {/* Key Vocabulary */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          <span className="text-xs text-gray-400 mr-1 self-center">Key words:</span>
          {selectedPrompt.keyVocabulary.map(w => (
            <span key={w} className="badge bg-gray-100 text-gray-600 text-xs">{w}</span>
          ))}
        </div>
      </div>

      {/* Tips toggle */}
      <button
        onClick={() => setShowTips(t => !t)}
        className="flex items-center gap-2 text-sm font-medium text-primary-600 hover:text-primary-700 mb-3 transition-colors"
      >
        <Lightbulb size={16} />
        Writing Tips
        {showTips ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {showTips && (
        <div className="bg-primary-50 border border-primary-100 rounded-xl p-4 mb-4">
          <ul className="space-y-1.5">
            {selectedPrompt.tips.map((tip, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-primary-800">
                <span className="text-primary-400 mt-0.5 flex-shrink-0">▸</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Editor */}
      <div className="relative">
        <textarea
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Start writing here…"
          className="w-full min-h-[280px] p-4 border border-gray-200 rounded-xl text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-transparent resize-y font-sans leading-relaxed"
        />
        <div className="absolute bottom-3 right-3 text-xs text-gray-400">
          {wordCount} word{wordCount !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Submit */}
      <div className="flex items-center justify-between mt-4">
        <div className="text-xs text-gray-400">
          Aim for 150–250 words for most prompts.
        </div>
        <button
          onClick={handleSubmit}
          disabled={text.trim().length < 30 || submitted}
          className={`btn-primary text-sm flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${
            submitted ? 'bg-green-600 hover:bg-green-700' : ''
          }`}
        >
          {submitted ? <><CheckCircle size={16} /> Submitted! +20 XP</> : 'Submit Writing'}
        </button>
      </div>

      {/* Sample Answer */}
      {selectedPrompt.sampleAnswer && (
        <div className="mt-6 border-t border-gray-100 pt-6">
          <button
            onClick={() => setShowSample(s => !s)}
            className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
          >
            <BookOpen size={16} />
            {showSample ? 'Hide' : 'View'} Sample Answer
            {showSample ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
          {showSample && (
            <div className="mt-3 bg-gray-50 border border-gray-200 rounded-xl p-4">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Sample Answer</p>
              <div className="text-sm text-gray-700 whitespace-pre-line leading-relaxed">
                {selectedPrompt.sampleAnswer}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
