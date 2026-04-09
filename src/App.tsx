import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Lessons from './pages/Lessons';
import LessonDetail from './pages/LessonDetail';
import Vocabulary from './pages/Vocabulary';
import WritingLab from './pages/WritingLab';
import Quiz from './pages/Quiz';
import CommonMistakes from './pages/CommonMistakes';
import { useProgress } from './hooks/useProgress';

export default function App() {
  const { progress, completeLesson, learnWord, submitQuizScore, submitWriting } = useProgress();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout progress={progress} />}>
          <Route index element={<Dashboard progress={progress} />} />
          <Route path="lessons" element={<Lessons progress={progress} />} />
          <Route
            path="lessons/:id"
            element={<LessonDetail progress={progress} onComplete={completeLesson} />}
          />
          <Route
            path="vocabulary"
            element={<Vocabulary progress={progress} onLearnWord={learnWord} />}
          />
          <Route
            path="writing"
            element={<WritingLab progress={progress} onSubmit={submitWriting} />}
          />
          <Route
            path="quiz"
            element={<Quiz progress={progress} onScore={submitQuizScore} />}
          />
          <Route path="mistakes" element={<CommonMistakes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
