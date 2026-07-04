import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, ClipboardList } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { MasteryIndicator } from '../components/ui/MasteryIndicator';
import { useProgressStore } from '../stores/useProgressStore';
import { getTopicById } from '../data/allTopics';

export function TopicPage() {
  const { domainId, topicId } = useParams();
  const navigate = useNavigate();
  const store = useProgressStore();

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

  const mastery = store.getTopicMasteryPercent(topic.id);
  const learnLesson = topic.lessons.find((l) => l.type === 'learn');
  const practiceLesson = topic.lessons.find((l) => l.type === 'practice');

  const learnCompleted = learnLesson ? !!store.lessonCompletions[learnLesson.id] : false;
  const practiceResult = practiceLesson ? store.lessonCompletions[practiceLesson.id] : undefined;

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <button onClick={() => navigate(`/study`)} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-4">
        <ArrowLeft className="w-4 h-4" /> Back to Study
      </button>

      {/* Topic Header */}
      <div className="flex items-start gap-4 mb-6">
        <MasteryIndicator percent={mastery} size={56} strokeWidth={4} />
        <div>
          <h1 className="text-xl font-semibold text-gray-900">{topic.title}</h1>
          <p className="text-sm text-gray-500 mt-1">{topic.description}</p>
        </div>
      </div>

      {/* Lessons */}
      <div className="space-y-3">
        {learnLesson && (
          <Card
            onClick={() => navigate(`/study/${domainId}/${topicId}/lesson?mode=learn`)}
            className="flex items-center gap-4"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              learnCompleted ? 'bg-emerald-100' : 'bg-blue-100'
            }`}>
              <BookOpen className={`w-5 h-5 ${learnCompleted ? 'text-emerald-600' : 'text-blue-600'}`} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Learn</p>
              <p className="text-xs text-gray-500">Visual lesson with key concepts</p>
            </div>
            {learnCompleted && (
              <span className="text-xs text-emerald-600 font-medium">Completed</span>
            )}
          </Card>
        )}

        {practiceLesson && (
          <Card
            onClick={() => navigate(`/study/${domainId}/${topicId}/lesson?mode=practice`)}
            className="flex items-center gap-4"
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              practiceResult ? 'bg-emerald-100' : 'bg-amber-100'
            }`}>
              <ClipboardList className={`w-5 h-5 ${practiceResult ? 'text-emerald-600' : 'text-amber-600'}`} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">Practice</p>
              <p className="text-xs text-gray-500">
                {practiceLesson.items.filter((i) => i.kind === 'question').length} questions
              </p>
            </div>
            {practiceResult && (
              <span className="text-xs text-emerald-600 font-medium">{practiceResult.score}%</span>
            )}
          </Card>
        )}
      </div>
    </div>
  );
}
