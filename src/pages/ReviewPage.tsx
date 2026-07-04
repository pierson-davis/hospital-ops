import { useNavigate } from 'react-router-dom';
import { RotateCcw } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { useProgressStore } from '../stores/useProgressStore';
import { allTopics } from '../data/allTopics';

export function ReviewPage() {
  const navigate = useNavigate();
  const store = useProgressStore();

  // Find topics due for review (nextReview <= now)
  const now = Date.now();
  const dueTopics = allTopics.filter((t) => {
    const mastery = store.topicMastery[t.id];
    return mastery && mastery.nextReview <= now && mastery.totalAttempts > 0;
  }).sort((a, b) => {
    const ma = store.topicMastery[a.id];
    const mb = store.topicMastery[b.id];
    return (ma?.nextReview || 0) - (mb?.nextReview || 0);
  });

  return (
    <div className="max-w-3xl mx-auto px-4 py-6">
      <h1 className="text-xl font-semibold text-gray-900 mb-1">Review Queue</h1>
      <p className="text-sm text-gray-500 mb-6">
        Topics that need reinforcement based on spaced repetition.
      </p>

      {dueTopics.length === 0 ? (
        <div className="text-center py-16">
          <RotateCcw className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No topics due for review right now.</p>
          <p className="text-sm text-gray-400 mt-1">Keep studying — items will appear here as you progress.</p>
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-sm text-gray-600 mb-3">{dueTopics.length} topic{dueTopics.length !== 1 ? 's' : ''} due</p>
          {dueTopics.map((topic) => {
            const mastery = store.getTopicMasteryPercent(topic.id);
            return (
              <Card
                key={topic.id}
                onClick={() => navigate(`/study/${topic.domainId}/${topic.id}?mode=practice`)}
                className="flex items-center gap-3"
              >
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">{topic.title}</p>
                  <p className="text-xs text-gray-400">{mastery}% mastery</p>
                </div>
                <span className="text-xs text-blue-600 font-medium">Review</span>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
