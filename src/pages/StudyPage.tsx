import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { MasteryIndicator } from '../components/ui/MasteryIndicator';
import { useProgressStore } from '../stores/useProgressStore';
import { domains } from '../data/domains';
import { allTopics } from '../data/allTopics';
import { DOMAIN_COLORS } from '../utils/constants';
import type { DomainId } from '../types';

export function StudyPage() {
  const navigate = useNavigate();
  const store = useProgressStore();

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 space-y-8">
      {domains.map((domain) => {
        const topics = allTopics.filter((t) => t.domainId === domain.id);
        const color = DOMAIN_COLORS[domain.id as DomainId];
        const domainMastery = store.getDomainMasteryPercent(
          domain.id,
          topics.map((t) => t.id)
        );

        return (
          <div key={domain.id}>
            <div className="flex items-center gap-3 mb-3">
              <div
                className="w-2 h-8 rounded-full"
                style={{ backgroundColor: color }}
              />
              <div className="flex-1">
                <h2 className="text-base font-semibold text-gray-900">{domain.shortName}</h2>
                <p className="text-xs text-gray-500">{Math.round(domain.weight * 100)}% of exam</p>
              </div>
              <span className="text-sm font-medium text-gray-500">{domainMastery}%</span>
            </div>

            <ProgressBar value={domainMastery} color={color} size="sm" />

            <div className="mt-3 space-y-1">
              {topics.map((topic) => {
                const mastery = store.getTopicMasteryPercent(topic.id);
                return (
                  <Card
                    key={topic.id}
                    onClick={() => navigate(`/study/${domain.id}/${topic.id}`)}
                    className="flex items-center gap-3 py-3"
                  >
                    <MasteryIndicator percent={mastery} size={36} />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">{topic.title}</p>
                      <p className="text-xs text-gray-400">{topic.description}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 shrink-0" />
                  </Card>
                );
              })}
            </div>

            {/* Checkpoint */}
            <Card
              onClick={() => navigate(`/checkpoint/${domain.id}`)}
              className="mt-2 flex items-center gap-3 py-3 border-dashed"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                style={{ backgroundColor: color }}
              >
                CP
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">Domain Checkpoint</p>
                <p className="text-xs text-gray-400">Test your knowledge of {domain.shortName}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300" />
            </Card>
          </div>
        );
      })}
    </div>
  );
}
