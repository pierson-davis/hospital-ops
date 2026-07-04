import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { DashboardPage } from './pages/DashboardPage';
import { StudyPage } from './pages/StudyPage';
import { TopicPage } from './pages/TopicPage';
import { LessonPage } from './pages/LessonPage';
import { ReviewPage } from './pages/ReviewPage';
import { PracticeExamPage } from './pages/PracticeExamPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { CheckpointPage } from './pages/CheckpointPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        {/* Lesson runs full-screen (no shell) */}
        <Route path="/study/:domainId/:topicId/lesson" element={<LessonPage />} />

        {/* All other pages use the app shell */}
        <Route element={<AppShell />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/study" element={<StudyPage />} />
          <Route path="/study/:domainId/:topicId" element={<TopicPage />} />
          <Route path="/checkpoint/:domainId" element={<CheckpointPage />} />
          <Route path="/review" element={<ReviewPage />} />
          <Route path="/practice-exam" element={<PracticeExamPage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
