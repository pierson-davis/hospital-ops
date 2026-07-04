import { useState, useEffect, useCallback, useMemo } from 'react';
import { ClipboardCheck, Clock, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MultipleChoice } from '../components/lessons/MultipleChoice';
import { TrueFalse } from '../components/lessons/TrueFalse';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { useProgressStore } from '../stores/useProgressStore';
import { domains } from '../data/domains';
import { allTopics } from '../data/allTopics';
import { shuffle } from '../utils/shuffle';
import { formatTime } from '../utils/formatters';
import { EXAM_TOTAL_QUESTIONS, EXAM_TIME_MINUTES, EXAM_PASSING_SCORE, DOMAIN_COLORS } from '../utils/constants';
import type { Question, DomainId } from '../types';

type ExamState = 'intro' | 'active' | 'results';

export function PracticeExamPage() {
  const navigate = useNavigate();
  const store = useProgressStore();
  const [examState, setExamState] = useState<ExamState>('intro');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, boolean>>({});
  const [startTime, setStartTime] = useState(0);
  const [timeLeft, setTimeLeft] = useState(EXAM_TIME_MINUTES * 60);
  const [elapsedMs, setElapsedMs] = useState(0);

  // Build exam questions weighted by domain
  const examQuestions: (Question & { domainId: DomainId })[] = useMemo(() => {
    const questions: (Question & { domainId: DomainId })[] = [];

    domains.forEach((domain) => {
      const domainTopics = allTopics.filter((t) => t.domainId === domain.id);
      const domainQuestions: (Question & { domainId: DomainId })[] = [];

      domainTopics.forEach((topic) => {
        topic.lessons.forEach((lesson) => {
          if (lesson.type === 'practice' || lesson.type === 'checkpoint') {
            lesson.items.forEach((item) => {
              if (item.kind === 'question' && (item.type === 'multiple-choice' || item.type === 'true-false')) {
                domainQuestions.push({ ...item, domainId: domain.id });
              }
            });
          }
        });
      });

      // Target questions per domain based on weight
      const target = Math.round(EXAM_TOTAL_QUESTIONS * domain.weight);
      const selected = shuffle(domainQuestions).slice(0, target);
      questions.push(...selected);
    });

    return shuffle(questions).slice(0, EXAM_TOTAL_QUESTIONS);
  }, []);

  // Timer
  useEffect(() => {
    if (examState !== 'active') return;
    const interval = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 0) {
          setExamState('results');
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [examState]);

  const startExam = () => {
    setStartTime(Date.now());
    setExamState('active');
    setCurrentIndex(0);
    setAnswers({});
    setTimeLeft(EXAM_TIME_MINUTES * 60);
  };

  const handleAnswer = useCallback((correct: boolean) => {
    setAnswers((prev) => ({ ...prev, [currentIndex]: correct }));

    if (currentIndex + 1 >= examQuestions.length) {
      setElapsedMs(Date.now() - startTime);
      setExamState('results');
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex, examQuestions.length, startTime]);

  const finishExam = useCallback(() => {
    const correctCount = Object.values(answers).filter(Boolean).length;
    const totalAnswered = Object.keys(answers).length;
    const score = totalAnswered > 0 ? Math.round((correctCount / totalAnswered) * 100) : 0;

    // Domain scores
    const domainScores: Record<DomainId, { correct: number; total: number }> = {
      'clinical-operations': { correct: 0, total: 0 },
      'regulatory-compliance': { correct: 0, total: 0 },
      'workforce-management': { correct: 0, total: 0 },
      'revenue-cycle': { correct: 0, total: 0 },
      'strategic-finance': { correct: 0, total: 0 },
      'quality-safety': { correct: 0, total: 0 },
      'facilities-technology': { correct: 0, total: 0 },
    };

    Object.entries(answers).forEach(([idx, correct]) => {
      const q = examQuestions[Number(idx)];
      if (q) {
        domainScores[q.domainId].total++;
        if (correct) domainScores[q.domainId].correct++;
      }
    });

    store.recordExam({
      completedAt: Date.now(),
      score,
      totalQuestions: totalAnswered,
      correctAnswers: correctCount,
      timeSpentMs: elapsedMs || Date.now() - startTime,
      domainScores,
    });

    return { correctCount, totalAnswered, score, domainScores };
  }, [answers, examQuestions, store, elapsedMs, startTime]);

  // INTRO
  if (examState === 'intro') {
    const totalAvailable = allTopics.reduce((sum, topic) => {
      return sum + topic.lessons.reduce((s, l) => {
        if (l.type !== 'learn') {
          return s + l.items.filter((i) => i.kind === 'question' && (i.type === 'multiple-choice' || i.type === 'true-false')).length;
        }
        return s;
      }, 0);
    }, 0);

    return (
      <div className="max-w-lg mx-auto px-4 py-6">
        <h1 className="text-xl font-semibold text-gray-900 mb-1">Practice Exam</h1>
        <p className="text-sm text-gray-500 mb-6">
          Simulates real assessment conditions for hospital operations.
        </p>

        <Card className="mb-6">
          <div className="space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Questions</span>
              <span className="font-medium text-gray-900">{Math.min(EXAM_TOTAL_QUESTIONS, totalAvailable)} of {EXAM_TOTAL_QUESTIONS}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Time limit</span>
              <span className="font-medium text-gray-900">{EXAM_TIME_MINUTES} minutes</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Passing score</span>
              <span className="font-medium text-gray-900">{EXAM_PASSING_SCORE}/{EXAM_TOTAL_QUESTIONS} ({Math.round(EXAM_PASSING_SCORE / EXAM_TOTAL_QUESTIONS * 100)}%)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Domain weighting</span>
              <span className="font-medium text-gray-900">25% / 20% / 15% / 20% / 20% / 13% / 10%</span>
            </div>
          </div>
        </Card>

        {totalAvailable < 20 ? (
          <div className="text-center py-8">
            <ClipboardCheck className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">Study more topics to unlock the practice exam.</p>
            <p className="text-sm text-gray-400 mt-1">{totalAvailable} questions available, need at least 20.</p>
          </div>
        ) : (
          <button
            onClick={startExam}
            className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            Start Practice Exam
          </button>
        )}
      </div>
    );
  }

  // ACTIVE
  if (examState === 'active') {
    const question = examQuestions[currentIndex];
    if (!question) {
      setExamState('results');
      return null;
    }

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
      <div className="min-h-screen bg-white">
        {/* Top bar */}
        <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-4 py-3">
          <div className="max-w-2xl mx-auto flex items-center gap-3">
            <span className="text-xs text-gray-500 w-16">Q {currentIndex + 1}/{examQuestions.length}</span>
            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-2 bg-blue-500 rounded-full transition-all"
                style={{ width: `${(currentIndex / examQuestions.length) * 100}%` }}
              />
            </div>
            <div className="flex items-center gap-1 text-sm font-mono">
              <Clock className="w-4 h-4 text-gray-400" />
              <span className={timeLeft < 300 ? 'text-red-500' : 'text-gray-600'}>
                {minutes}:{seconds.toString().padStart(2, '0')}
              </span>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          {question.type === 'true-false' ? (
            <TrueFalse key={currentIndex} question={question} onAnswer={handleAnswer} />
          ) : (
            <MultipleChoice key={currentIndex} question={question} onAnswer={handleAnswer} />
          )}
        </div>
      </div>
    );
  }

  // RESULTS
  const { correctCount, totalAnswered, score, domainScores } = finishExam();
  const passed = correctCount >= EXAM_PASSING_SCORE;

  return (
    <div className="max-w-lg mx-auto px-4 py-6">
      <button onClick={() => navigate('/')} className="flex items-center gap-1 text-sm text-gray-500 hover:text-gray-700 mb-6">
        <ArrowLeft className="w-4 h-4" /> Dashboard
      </button>

      <div className="text-center mb-8">
        <div className={`text-5xl font-bold mb-2 ${passed ? 'text-emerald-600' : 'text-red-500'}`}>
          {score}%
        </div>
        <p className={`text-lg font-medium ${passed ? 'text-emerald-700' : 'text-red-600'}`}>
          {passed ? 'Passing Score!' : 'Not Yet Passing'}
        </p>
        <p className="text-sm text-gray-500 mt-1">
          {correctCount} of {totalAnswered} correct &middot; {formatTime(elapsedMs)}
        </p>
      </div>

      <Card className="mb-6">
        <p className="text-sm font-medium text-gray-700 mb-3">Score by Domain</p>
        <div className="space-y-3">
          {domains.map((d) => {
            const ds = domainScores[d.id];
            const pct = ds.total > 0 ? Math.round((ds.correct / ds.total) * 100) : 0;
            return (
              <div key={d.id}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600">{d.shortName}</span>
                  <span className="font-medium text-gray-800">{ds.correct}/{ds.total} ({pct}%)</span>
                </div>
                <ProgressBar value={pct} color={DOMAIN_COLORS[d.id]} size="sm" />
              </div>
            );
          })}
        </div>
      </Card>

      <div className="space-y-2">
        <button
          onClick={startExam}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
        >
          Try Again
        </button>
        <button
          onClick={() => navigate('/')}
          className="w-full py-3 rounded-xl font-medium text-gray-600 hover:bg-gray-100 transition-colors"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
