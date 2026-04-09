import { useState } from 'react';
import { ChevronLeft, ChevronRight, Check, BookOpen } from 'lucide-react';
import { vocabulary, vocabCategories } from '../data/vocabulary';
import type { UserProgress } from '../types';

interface Props {
  progress: UserProgress;
  onLearnWord: (id: string) => void;
}

type Mode = 'browse' | 'flashcard';

export default function Vocabulary({ progress, onLearnWord }: Props) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [mode, setMode] = useState<Mode>('browse');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filtered = selectedCategory === 'all'
    ? vocabulary
    : vocabulary.filter(w => w.category === selectedCategory);

  const current = filtered[cardIndex] ?? filtered[0];

  function nextCard() {
    setFlipped(false);
    setCardIndex(i => (i + 1) % filtered.length);
  }

  function prevCard() {
    setFlipped(false);
    setCardIndex(i => (i - 1 + filtered.length) % filtered.length);
  }

  function handleLearn() {
    if (current) onLearnWord(current.id);
    nextCard();
  }

  const learned = progress.learnedWords;

  if (mode === 'flashcard') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Flashcards</h1>
          <button onClick={() => { setMode('browse'); setCardIndex(0); setFlipped(false); }} className="btn-secondary text-sm">
            <BookOpen size={16} className="mr-1.5 inline" /> Browse Mode
          </button>
        </div>

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-none">
          {vocabCategories.map(cat => (
            <button
              key={cat.id}
              onClick={() => { setSelectedCategory(cat.id); setCardIndex(0); setFlipped(false); }}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-primary-600 text-white'
                  : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="text-center text-sm text-gray-400 mb-4">
          {cardIndex + 1} / {filtered.length} cards · {learned.filter(id => filtered.some(w => w.id === id)).length} learned
        </div>

        {/* Flashcard */}
        {current && (
          <div
            className="cursor-pointer select-none"
            onClick={() => setFlipped(f => !f)}
          >
            <div className={`bg-white border-2 rounded-2xl p-8 min-h-[280px] flex flex-col items-center justify-center text-center shadow-lg transition-all duration-200 ${
              flipped ? 'border-primary-300' : 'border-gray-200'
            } ${learned.includes(current.id) ? 'border-green-300' : ''}`}>
              {!flipped ? (
                <>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-3">{current.partOfSpeech}</div>
                  <div className="text-4xl font-bold text-gray-900 mb-2">{current.word}</div>
                  <div className="text-gray-400 text-sm font-mono">{current.pronunciation}</div>
                  <div className={`mt-3 badge text-xs ${
                    current.level === 'B1' ? 'bg-green-100 text-green-700' :
                    current.level === 'B2' ? 'bg-yellow-100 text-yellow-700' :
                    current.level === 'C1' ? 'bg-orange-100 text-orange-700' :
                    'bg-red-100 text-red-700'
                  }`}>{current.level}</div>
                  <p className="text-xs text-gray-400 mt-6">Tap to reveal</p>
                </>
              ) : (
                <>
                  <div className="text-lg font-bold text-gray-900 mb-2">{current.word}</div>
                  <p className="text-gray-600 text-sm mb-3 max-w-xs">{current.definition}</p>
                  <p className="text-gray-500 text-xs italic mb-3">"{current.exampleSentence}"</p>
                  <div className="flex items-center gap-1 text-amber-600 text-xs">
                    <span>🇷🇴</span> <span>{current.romanian}</span>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {/* Controls */}
        <div className="flex items-center justify-between mt-6">
          <button onClick={prevCard} className="btn-secondary p-2.5">
            <ChevronLeft size={20} />
          </button>
          <div className="flex gap-3">
            <button
              onClick={() => { setFlipped(false); nextCard(); }}
              className="btn-secondary text-sm px-4"
            >
              Skip
            </button>
            <button
              onClick={handleLearn}
              className={`flex items-center gap-1.5 text-sm px-4 py-2 rounded-lg font-medium transition-colors ${
                learned.includes(current?.id ?? '')
                  ? 'bg-green-100 text-green-700 border border-green-200'
                  : 'btn-primary'
              }`}
            >
              <Check size={16} />
              {learned.includes(current?.id ?? '') ? 'Learned!' : 'I know this!'}
            </button>
          </div>
          <button onClick={nextCard} className="btn-secondary p-2.5">
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Vocabulary</h1>
          <p className="text-gray-500 text-sm mt-1">{learned.length} of {vocabulary.length} words learned</p>
        </div>
        <button onClick={() => { setMode('flashcard'); setCardIndex(0); setFlipped(false); }} className="btn-primary text-sm">
          ⚡ Flashcard Mode
        </button>
      </div>

      {/* Category tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
        {vocabCategories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              selectedCategory === cat.id
                ? 'bg-primary-600 text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:bg-gray-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Word list */}
      <div className="space-y-2">
        {filtered.map(word => {
          const isLearned = learned.includes(word.id);
          return (
            <div
              key={word.id}
              className={`bg-white rounded-xl border p-4 transition-all ${
                isLearned ? 'border-green-200 bg-green-50' : 'border-gray-100'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-gray-900">{word.word}</span>
                    <span className="text-gray-400 text-xs font-mono">{word.pronunciation}</span>
                    <span className="text-gray-400 text-xs italic">{word.partOfSpeech}</span>
                    <span className={`badge text-xs ${
                      word.level === 'B1' ? 'bg-green-100 text-green-700' :
                      word.level === 'B2' ? 'bg-yellow-100 text-yellow-700' :
                      word.level === 'C1' ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>{word.level}</span>
                  </div>
                  <p className="text-gray-600 text-sm mt-1">{word.definition}</p>
                  <p className="text-gray-500 text-xs italic mt-1">"{word.exampleSentence}"</p>
                  <p className="text-amber-600 text-xs mt-1 flex items-center gap-1">
                    <span>🇷🇴</span> {word.romanian}
                  </p>
                </div>
                <button
                  onClick={() => onLearnWord(word.id)}
                  className={`flex-shrink-0 ml-3 p-2 rounded-lg transition-colors ${
                    isLearned
                      ? 'bg-green-100 text-green-600'
                      : 'bg-gray-100 text-gray-400 hover:bg-primary-100 hover:text-primary-600'
                  }`}
                  title={isLearned ? 'Learned' : 'Mark as learned'}
                >
                  <Check size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
