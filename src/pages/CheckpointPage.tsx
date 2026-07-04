import { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock } from 'lucide-react';
import { MultipleChoice } from '../components/lessons/MultipleChoice';
import { TrueFalse } from '../components/lessons/TrueFalse';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useProgressStore } from '../stores/useProgressStore';
import { domains } from '../data/domains';
import { allTopics } from '../data/allTopics';
import { shuffle } from '../utils/shuffle';
import { DOMAIN_COLORS } from '../utils/constants';
import type { Question, DomainId } from '../types';

const CHECKPOINT_QUESTIONS = 20;
const CHECKPOINT_MINUTES = 30;

type CheckpointState = 'intro' | 'active' | 'results';

export function CheckpointPage() {
  const { domainId } = useParams<{ domainId: string }>();
  const navigate = useNavigate();
  const store = useProgressStore();
  const [state, setState] = useState<CheckpointState>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [timeLeft, setTimeLeft] = useState(CHECKPOINT_MINUTES * 60);
  const [, setStartTime] = useState(0);

  const domain = domains.find((d) => d.id === domainId);

  const questions: Question[] = useMemo(() => {
    if (!domainId) return [];
    const domainTopics = allTopics.filter((t) => t.domainId === domainId);
    const allQ: Question[] = [];
    domainTopics.forEach((topic) => {
      topic.lessons.forEach((lesson) => {
        if (lesson.type === 'practice') {
          lesson.items.forEach((item) => {
            if (item.kind === 'question' && (item.type === 'multiple-choice' || item.type === 'true-false')) {
              allQ.push(item);
            }
          });
        }
      });
    });
    return shuffle(allQ).slice(0, CHECKPOINT_QUESTIONS);
  }, [domainId]);

  useEffect(() => {
    if (state !== 'active') return;
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 0) { setState('results'); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [state]);

  const handleStart = () => {
    setStartTime(Date.now());
    setState('active');
  };

  const handleAnswer = useCallback((correct: boolean) => {
    setAnswers((prev) => ({ ...prev, [currentIndex]: correct }));
    if (currentIndex + 1 >= questions.length) {
      setState('results');
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex, questions.length]);

  if (!domain) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-6">
        <button onClick={() => navigate('/study')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-4">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <p className="text-gray-500">Domain not found.</p>
      </div>
    );
  }

  const color = DOMAIN_COLORS[domain.id as DomainId];

  // INTRO
  if (state === 'intro') {
    return (
      <div className="max-w-lg mx-auto px-4 py-6">
        <button onClick={() => navigate('/study')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-4">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <h1 className="text-xl font-semibold text-gray-900 mb-1">{domain.shortName} Checkpoint</h1>
        <p className="text-sm text-gray-500 mb-6">
          Timed assessment covering all {domain.shortName} topics.
        </p>
        <Card className="mb-6">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Questions</span>
              <span className="font-medium">{Math.min(CHECKPOINT_QUESTIONS, questions.length)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Time</span>
              <span className="font-medium">{CHECKPOINT_MINUTES} minutes</span>
            </div>
          </div>
        </Card>
        {questions.length < 5 ? (
          <p className="text-sm text-gray-500 text-center">Study more topics in this domain first.</p>
        ) : (
          <button onClick={handleStart} className="w-full py-3 rounded-xl font-medium text-white hover:opacity-90 transition-opacity" style={{ backgroundColor: color }}>
            Start Checkpoint
          </button>
        )}
      </div>
    );
  }

  // ACTIVE
  if (state === 'active') {
    const q = questions[currentIndex];
    if (!q) { setState('results'); return null; }
    const min = Math.floor(timeLeft / 60);
    const sec = timeLeft % 60;

    return (
      <div className="min-h-screen bg-white">
        <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-4 py-3">
          <div className="max-w-2xl mx-auto flex items-center gap-3">
            <span className="text-xs text-gray-500 w-16">Q {currentIndex + 1}/{questions.length}</span>
            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-2 rounded-full transition-all" style={{ width: `${(currentIndex / questions.length) * 100}%`, backgroundColor: color }} />
            </div>
            <div className="flex items-center gap-1 text-sm font-mono">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className={timeLeft < 120 ? 'text-red-500' : 'text-gray-600'}>{min}:{sec.toString().padStart(2, '0')}</span>
            </div>
          </div>
        </div>
        <div className="px-4 py-6">
          {q.type === 'true-false'
            ? <TrueFalse key={currentIndex} question={q} onAnswer={handleAnswer} />
            : <MultipleChoice key={currentIndex} question={q} onAnswer={handleAnswer} />}
        </div>
      </div>
    );
  }

  // RESULTS
  const correctCount = Object.values(answers).filter(Boolean).length;
  const totalAnswered = Object.keys(answers).length;
  const score = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

  // Update mastery for domain topics
  const topicIds = allTopics.filter((t) => t.domainId === domainId).map((t) => t.id);
  topicIds.forEach((id) => store.updateTopicMastery(id, score >= 70));

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <div className="text-center mb-8 mt-8">
        <div className={`text-5xl font-bold mb-2 ${score >= 70 ? 'text-emerald-600' : 'text-amber-500'}`}>{score}%</div>
        <p className="text-lg font-medium text-gray-900">{domain.shortName} Checkpoint</p>
        <p className="text-sm text-gray-500 mt-1">{correctCount} of {totalAnswered} correct</p>
      </div>
      <ProgressBar value={score} color={color} />
      <div className="mt-8 space-y-2">
        <button onClick={handleStart} className="w-full py-3 rounded-xl font-medium text-white" style={{ backgroundColor: color }}>
          Try Again
        </button>
        <button onClick={() => navigate('/study')} className="w-full py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-100 transition-colors">
          Back to Study
        </button>
      </div>
    </div>
  );
}
