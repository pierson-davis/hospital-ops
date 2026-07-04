import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { LessonShell } from '../components/lessons/LessonShell';
import { getTopicById } from '../data/allTopics';

export function LessonPage() {
  const { topicId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const mode = searchParams.get('mode') || 'learn';

  const topic = topicId ? getTopicById(topicId) : undefined;

  if (!topic) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-4">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <p className="text-gray-500">Topic not found.</p>
      </div>
    );
  }

  // Find the right lesson based on mode
  const lesson = topic.lessons.find((l) =>
    mode === 'practice' ? l.type === 'practice' : l.type === 'learn'
  ) || topic.lessons[0];

  if (!lesson) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6">
        <p className="text-gray-500">No lessons available for this topic yet.</p>
      </div>
    );
  }

  return <LessonShell key={lesson.id} lesson={lesson} />;
}
