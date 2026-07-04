import { useState, useCallback, useMemo } from 'react';
import { X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LearnSlide } from './LearnSlide';
import { MultipleChoice } from './MultipleChoice';
import { TrueFalse } from './TrueFalse';
import { FillInBlank } from './FillInBlank';
import { FlashcardMatch } from './FlashcardMatch';
import { DragAndDrop } from './DragAndDrop';
import { ScenarioQuestion } from './ScenarioQuestion';
import { LessonComplete } from './LessonComplete';
import { useProgressStore } from '../../stores/useProgressStore';
import type { Lesson, LessonItem, Question, LearnSlide as LearnSlideType } from '../../types';
import { shuffle } from '../../utils/shuffle';

interface LessonShellProps {
  lesson: Lesson;
}

export function LessonShell({ lesson }: LessonShellProps) {
  const navigate = useNavigate();
  const { completeLesson, recordAttempt, updateTopicMastery } = useProgressStore();

  // Separate slides and questions, shuffle questions for practice
  const items: LessonItem[] = useMemo(() => {
    if (lesson.type === 'learn') {
      return lesson.items;
    }
    // For practice/checkpoint: shuffle questions
    const questions = lesson.items.filter((i): i is Question => i.kind === 'question');
    return shuffle(questions);
  }, [lesson]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [secondChanceQueue, setSecondChanceQueue] = useState<Question[]>([]);
  const [completed, setCompleted] = useState(false);
  const [startTime] = useState(Date.now());

  // Current item: either from main list or second-chance queue
  const currentItem = currentIndex < items.length
    ? items[currentIndex]
    : secondChanceQueue[currentIndex - items.length] || null;

  const totalItems = items.length + secondChanceQueue.length;
  const progress = totalItems > 0 ? ((currentIndex) / totalItems) * 100 : 0;

  const finishLesson = useCallback(() => {
    const timeSpent = Date.now() - startTime;
    const score = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 100;

    completeLesson({
      lessonId: lesson.id,
      completedAt: Date.now(),
      score,
      totalQuestions,
      correctAnswers: correctCount,
    });

    // Update topic mastery
    const isGoodScore = score >= 70;
    updateTopicMastery(lesson.topicId, isGoodScore);

    useProgressStore.getState().addStudyTime(timeSpent);
    setCompleted(true);
  }, [correctCount, totalQuestions, startTime, lesson, completeLesson, updateTopicMastery]);

  const handleSlideNext = useCallback(() => {
    const nextIndex = currentIndex + 1;
    if (nextIndex >= totalItems) {
      finishLesson();
    } else {
      setCurrentIndex(nextIndex);
    }
  }, [currentIndex, totalItems, finishLesson]);

  const handleAnswer = useCallback((correct: boolean) => {
    setTotalQuestions((t) => t + 1);
    if (correct) {
      setCorrectCount((c) => c + 1);
    } else if (currentItem && currentItem.kind === 'question') {
      // Second chance: re-queue wrong answers
      setSecondChanceQueue((q) => [...q, currentItem]);
    }

    // Record the attempt
    if (currentItem && currentItem.kind === 'question') {
      recordAttempt({
        questionId: currentItem.id,
        lessonId: lesson.id,
        correct,
        timestamp: Date.now(),
        answer: '',
      });
    }

    const nextIndex = currentIndex + 1;
    const newTotal = items.length + secondChanceQueue.length + (correct ? 0 : 1);
    if (nextIndex >= newTotal) {
      finishLesson();
    } else {
      setCurrentIndex(nextIndex);
    }
  }, [currentIndex, currentItem, items.length, secondChanceQueue, lesson.id, recordAttempt, finishLesson]);

  // Completed screen
  if (completed) {
    return (
      <LessonComplete
        lessonTitle={lesson.title}
        correct={correctCount}
        total={totalQuestions}
        type={lesson.type}
      />
    );
  }

  if (!currentItem) {
    return null;
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Top bar */}
      <div className="sticky top-0 z-40 bg-white border-b border-gray-100 px-4 py-3">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-2 bg-blue-500 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs text-gray-400 w-12 text-right">
            {currentIndex + 1}/{totalItems}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6">
        {currentItem.kind === 'slide' ? (
          <LearnSlide
            slide={currentItem as LearnSlideType}
            onNext={handleSlideNext}
            current={currentIndex + 1}
            total={items.filter((i) => i.kind === 'slide').length}
          />
        ) : (
          <QuestionRenderer
            question={currentItem as Question}
            onAnswer={handleAnswer}
          />
        )}
      </div>
    </div>
  );
}

function QuestionRenderer({ question, onAnswer }: { question: Question; onAnswer: (correct: boolean) => void }) {
  switch (question.type) {
    case 'multiple-choice':
      return <MultipleChoice question={question} onAnswer={onAnswer} />;
    case 'true-false':
      return <TrueFalse question={question} onAnswer={onAnswer} />;
    case 'fill-blank':
      return <FillInBlank question={question} onAnswer={onAnswer} />;
    case 'matching':
      return <FlashcardMatch question={question} onAnswer={onAnswer} />;
    case 'drag-drop':
      return <DragAndDrop question={question} onAnswer={onAnswer} />;
    case 'scenario':
      return <ScenarioQuestion question={question} onAnswer={onAnswer} />;
    default:
      return <MultipleChoice question={question} onAnswer={onAnswer} />;
  }
}
