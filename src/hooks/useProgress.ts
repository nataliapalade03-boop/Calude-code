import { useState, useCallback, useEffect } from 'react';
import type { UserProgress } from '../types';

const DEFAULT_PROGRESS: UserProgress = {
  completedLessons: [],
  completedQuizzes: [],
  learnedWords: [],
  streak: 0,
  lastActiveDate: '',
  xp: 0,
  writingSubmissions: 0,
  quizScores: {},
};

const STORAGE_KEY = 'englishMaster_progress';

function loadProgress(): UserProgress {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
  } catch {
    // ignore
  }
  return DEFAULT_PROGRESS;
}

function saveProgress(p: UserProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
  } catch {
    // ignore
  }
}

function updateStreak(progress: UserProgress): UserProgress {
  const today = new Date().toISOString().split('T')[0];
  if (progress.lastActiveDate === today) return progress;
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  return {
    ...progress,
    streak: progress.lastActiveDate === yesterday ? progress.streak + 1 : 1,
    lastActiveDate: today,
  };
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const p = loadProgress();
    return updateStreak(p);
  });

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const completeLesson = useCallback((lessonId: string) => {
    setProgress(p => {
      if (p.completedLessons.includes(lessonId)) return p;
      return { ...p, completedLessons: [...p.completedLessons, lessonId], xp: p.xp + 50 };
    });
  }, []);

  const learnWord = useCallback((wordId: string) => {
    setProgress(p => {
      if (p.learnedWords.includes(wordId)) return p;
      return { ...p, learnedWords: [...p.learnedWords, wordId], xp: p.xp + 10 };
    });
  }, []);

  const submitQuizScore = useCallback((quizId: string, score: number, total: number) => {
    setProgress(p => ({
      ...p,
      completedQuizzes: p.completedQuizzes.includes(quizId) ? p.completedQuizzes : [...p.completedQuizzes, quizId],
      quizScores: { ...p.quizScores, [quizId]: score },
      xp: p.xp + Math.round((score / total) * 30),
    }));
  }, []);

  const submitWriting = useCallback(() => {
    setProgress(p => ({ ...p, writingSubmissions: p.writingSubmissions + 1, xp: p.xp + 20 }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
  }, []);

  return { progress, completeLesson, learnWord, submitQuizScore, submitWriting, resetProgress };
}
