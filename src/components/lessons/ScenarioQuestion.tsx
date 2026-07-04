import { MultipleChoice } from './MultipleChoice';
import type { Question } from '../../types';

interface ScenarioQuestionProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
}

export function ScenarioQuestion({ question, onAnswer }: ScenarioQuestionProps) {
  return (
    <div className="max-w-2xl mx-auto">
      {/* Scenario context */}
      {question.scenarioContext && (
        <div className="mb-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-2">Scenario</p>
          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">
            {question.scenarioContext}
          </p>
        </div>
      )}

      {/* Render as multiple choice */}
      <MultipleChoice question={question} onAnswer={onAnswer} />
    </div>
  );
}
