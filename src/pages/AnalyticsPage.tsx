import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useProgressStore } from '../stores/useProgressStore';
import { domains } from '../data/domains';
import { allTopics } from '../data/allTopics';
import { DOMAIN_COLORS, EXAM_PASSING_PERCENT } from '../utils/constants';
import { formatTime, daysAgo } from '../utils/formatters';
import type { DomainId } from '../types';

export function AnalyticsPage() {
  const store = useProgressStore();
  const topicsStudied = Object.keys(store.topicMastery).filter(
    (k) => store.topicMastery[k].totalAttempts > 0
  ).length;

  if (topicsStudied === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6">
        <h1 className="text-xl font-semibold text-gray-900 mb-1">Analytics</h1>
        <div className="text-center py-16">
          <p className="text-gray-500">Start studying to see your analytics here.</p>
        </div>
      </div>
    );
  }

  // Domain mastery data for radar chart
  const radarData = domains.map((d) => {
    const topicIds = allTopics.filter((t) => t.domainId === d.id).map((t) => t.id);
    return {
      domain: d.shortName,
      mastery: store.getDomainMasteryPercent(d.id, topicIds),
      weight: d.weight * 100,
    };
  });

  // Exam readiness
  const readiness = store.getExamReadiness();

  // Recent attempts accuracy by domain
  const recentAttempts = store.questionAttempts.slice(-100);
  const domainAccuracy = domains.map((d) => {
    const topicIds = new Set(allTopics.filter((t) => t.domainId === d.id).map((t) => t.id));
    const domainAttempts = recentAttempts.filter((a) => {
      const topic = allTopics.find((t) => t.lessons.some((l) => l.id === a.lessonId));
      return topic && topicIds.has(topic.id);
    });
    const correct = domainAttempts.filter((a) => a.correct).length;
    return {
      domain: d.shortName,
      accuracy: domainAttempts.length > 0 ? Math.round((correct / domainAttempts.length) * 100) : 0,
      attempts: domainAttempts.length,
      color: DOMAIN_COLORS[d.id as DomainId],
    };
  });

  // Study calendar (last 30 days)
  const last30Days: { date: string; studied: boolean }[] = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const hasActivity = store.questionAttempts.some((a) => {
      const aDate = new Date(a.timestamp).toISOString().split('T')[0];
      return aDate === dateStr;
    });
    last30Days.push({ date: dateStr, studied: hasActivity });
  }

  // Weak topics
  const weakTopicIds = store.getWeakTopics(
    allTopics.filter((t) => store.topicMastery[t.id]?.totalAttempts > 0).map((t) => t.id),
    5
  );

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-xl font-semibold text-gray-900">Analytics</h1>

      {/* Exam Readiness */}
      <Card>
        <div className="flex items-center justify-between mb-3">
          <p className="text-sm font-medium text-gray-700">Exam Readiness</p>
          <span className={`text-sm font-bold ${readiness >= EXAM_PASSING_PERCENT * 100 ? 'text-emerald-600' : 'text-gray-600'}`}>
            {readiness}%
          </span>
        </div>
        <ProgressBar value={readiness} color={readiness >= EXAM_PASSING_PERCENT * 100 ? '#10b981' : '#3b82f6'} />
        <div className="flex items-center gap-2 mt-2">
          <div className="w-px h-3 bg-red-400" style={{ marginLeft: `${EXAM_PASSING_PERCENT * 100}%` }} />
          <span className="text-xs text-gray-400">75% passing threshold</span>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card>
          <p className="text-xs text-gray-500">Topics Studied</p>
          <p className="text-xl font-bold text-gray-900">{topicsStudied}/{allTopics.length}</p>
        </Card>
        <Card>
          <p className="text-xs text-gray-500">Questions Answered</p>
          <p className="text-xl font-bold text-gray-900">{store.questionAttempts.length}</p>
        </Card>
        <Card>
          <p className="text-xs text-gray-500">Study Time</p>
          <p className="text-xl font-bold text-gray-900">{formatTime(store.totalStudyTimeMs)}</p>
        </Card>
        <Card>
          <p className="text-xs text-gray-500">Longest Streak</p>
          <p className="text-xl font-bold text-gray-900">{store.streak.longest} days</p>
        </Card>
      </div>

      {/* Domain Mastery Radar */}
      <Card>
        <p className="text-sm font-medium text-gray-700 mb-3">Domain Mastery</p>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e5e7eb" />
              <PolarAngleAxis dataKey="domain" tick={{ fontSize: 12 }} />
              <Radar name="Mastery" dataKey="mastery" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} />
              <Radar name="Exam Weight" dataKey="weight" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} strokeDasharray="4 4" />
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-4 mt-2 text-xs text-gray-500">
          <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-blue-500 inline-block" /> Mastery</span>
          <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-amber-500 inline-block border-dashed" /> Exam Weight</span>
        </div>
      </Card>

      {/* Accuracy by Domain */}
      <Card>
        <p className="text-sm font-medium text-gray-700 mb-3">Recent Accuracy by Domain</p>
        <div className="h-48">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={domainAccuracy} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="domain" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
              <Tooltip formatter={(value) => `${value}%`} />
              <Bar dataKey="accuracy" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Study Calendar */}
      <Card>
        <p className="text-sm font-medium text-gray-700 mb-3">Study Calendar (Last 30 Days)</p>
        <div className="flex flex-wrap gap-1">
          {last30Days.map(({ date, studied }) => (
            <div
              key={date}
              className={`w-6 h-6 rounded-sm ${studied ? 'bg-emerald-400' : 'bg-gray-100'}`}
              title={date}
            />
          ))}
        </div>
      </Card>

      {/* Weak Topics */}
      {weakTopicIds.length > 0 && (
        <Card>
          <p className="text-sm font-medium text-gray-700 mb-3">Weakest Topics</p>
          <div className="space-y-2">
            {weakTopicIds.map((id) => {
              const topic = allTopics.find((t) => t.id === id);
              const mastery = store.getTopicMasteryPercent(id);
              const lastStudied = store.topicMastery[id]?.lastStudied;
              return topic ? (
                <div key={id} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-800">{topic.title}</p>
                    {lastStudied && (
                      <p className="text-xs text-gray-400">{daysAgo(lastStudied)}</p>
                    )}
                  </div>
                  <span className="text-sm font-medium text-gray-500">{mastery}%</span>
                </div>
              ) : null;
            })}
          </div>
        </Card>
      )}

      {/* Exam History */}
      {store.examResults.length > 0 && (
        <Card>
          <p className="text-sm font-medium text-gray-700 mb-3">Practice Exam History</p>
          <div className="space-y-2">
            {store.examResults.map((result, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div>
                  <p className="text-sm text-gray-800">{result.correctAnswers}/{result.totalQuestions} correct</p>
                  <p className="text-xs text-gray-400">{daysAgo(result.completedAt)} &middot; {formatTime(result.timeSpentMs)}</p>
                </div>
                <span className={`text-sm font-bold ${result.score >= 75 ? 'text-emerald-600' : 'text-red-500'}`}>
                  {result.score}%
                </span>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
