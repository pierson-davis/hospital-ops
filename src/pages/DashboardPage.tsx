import { useNavigate } from 'react-router-dom';
import { ChevronRight, TrendingUp, Clock, Flame } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useProgressStore } from '../stores/useProgressStore';
import { domains } from '../data/domains';
import { allTopics } from '../data/allTopics';
import { formatTime } from '../utils/formatters';
import { DOMAIN_COLORS } from '../utils/constants';
import type { DomainId } from '../types';

export function DashboardPage() {
  const navigate = useNavigate();
  const store = useProgressStore();
  const readiness = store.getExamReadiness();

  const domainProgress = domains.map((d) => {
    const topicIds = allTopics.filter((t) => t.domainId === d.id).map((t) => t.id);
    return {
      ...d,
      mastery: store.getDomainMasteryPercent(d.id, topicIds),
      topicCount: topicIds.length,
      completedLessons: topicIds.filter((id) => {
        const m = store.topicMastery[id];
        return m && m.totalAttempts > 0;
      }).length,
    };
  });

  const weakTopics = store.getWeakTopics(
    allTopics.map((t) => t.id),
    3
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
      {/* Exam Readiness */}
      <Card className="text-center py-8">
        <p className="text-sm text-gray-500 mb-2">Exam Readiness</p>
        <div className="text-5xl font-bold text-gray-900 mb-2">{readiness}%</div>
        <p className="text-sm text-gray-500">
          {readiness < 50 ? 'Keep studying — you\'re building a foundation' :
           readiness < 75 ? 'Getting close — focus on weak areas' :
           readiness < 85 ? 'Looking good — you\'re in the passing zone' :
           'Excellent — you\'re well prepared'}
        </p>
        <div className="mt-4 max-w-xs mx-auto">
          <ProgressBar value={readiness} color={readiness >= 75 ? '#10b981' : '#3b82f6'} />
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card>
          <div className="flex items-center gap-2 mb-1">
            <Flame className="w-4 h-4 text-orange-500" />
            <span className="text-xs text-gray-500">Streak</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{store.streak.current}</p>
          <p className="text-xs text-gray-400">days</p>
        </Card>
        <Card>
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-blue-500" />
            <span className="text-xs text-gray-500">Topics</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">
            {Object.keys(store.topicMastery).filter((k) => store.topicMastery[k].totalAttempts > 0).length}
          </p>
          <p className="text-xs text-gray-400">studied</p>
        </Card>
        <Card>
          <div className="flex items-center gap-2 mb-1">
            <Clock className="w-4 h-4 text-emerald-500" />
            <span className="text-xs text-gray-500">Time</span>
          </div>
          <p className="text-2xl font-bold text-gray-900">{formatTime(store.totalStudyTimeMs)}</p>
          <p className="text-xs text-gray-400">studied</p>
        </Card>
      </div>

      {/* Domains */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 mb-3">Domains</h2>
        <div className="space-y-2">
          {domainProgress.map((d) => (
            <Card key={d.id} onClick={() => navigate(`/study/${d.id}`)} className="flex items-center gap-4">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: DOMAIN_COLORS[d.id as DomainId] }}
              >
                {Math.round(d.weight * 100)}%
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{d.shortName}</p>
                <div className="mt-1">
                  <ProgressBar value={d.mastery} color={DOMAIN_COLORS[d.id as DomainId]} size="sm" />
                </div>
                <p className="text-xs text-gray-400 mt-0.5">
                  {d.completedLessons}/{d.topicCount} topics studied
                </p>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-300" />
            </Card>
          ))}
        </div>
      </div>

      {/* Weak Areas */}
      {weakTopics.length > 0 && Object.keys(store.topicMastery).length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Focus Areas</h2>
          <div className="space-y-2">
            {weakTopics.map((topicId) => {
              const topic = allTopics.find((t) => t.id === topicId);
              if (!topic) return null;
              const mastery = store.getTopicMasteryPercent(topicId);
              return (
                <Card key={topicId} onClick={() => navigate(`/study/${topic.domainId}/${topic.id}`)}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-gray-700">{topic.title}</p>
                    <span className="text-sm font-medium text-gray-500">{mastery}%</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      )}

      {/* Continue Button */}
      <button
        onClick={() => navigate('/study')}
        className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
      >
        Continue Studying
      </button>
    </div>
  );
}
