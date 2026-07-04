import { useState } from 'react';
import { Check, X } from 'lucide-react';
import type { Question } from '../../types';

interface MultipleChoiceProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
}

export function MultipleChoice({ question, onAnswer }: MultipleChoiceProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const isCorrect = selected === question.correctAnswer;
  const options = question.options || [];

  const handleSelect = (option: string) => {
    if (revealed) return;
    setSelected(option);
  };

  const handleCheck = () => {
    if (!selected) return;
    setRevealed(true);
  };

  const handleContinue = () => {
    onAnswer(isCorrect);
    setSelected(null);
    setRevealed(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <p className="text-gray-900 font-medium mb-6 leading-relaxed">{question.prompt}</p>

      <div className="space-y-2 mb-6">
        {options.map((option, i) => {
          let borderColor = 'border-gray-200';
          let bgColor = 'bg-white';
          let textColor = 'text-gray-700';

          if (revealed) {
            if (option === question.correctAnswer) {
              borderColor = 'border-emerald-400';
              bgColor = 'bg-emerald-50';
              textColor = 'text-emerald-800';
            } else if (option === selected && !isCorrect) {
              borderColor = 'border-red-300';
              bgColor = 'bg-red-50';
              textColor = 'text-red-700';
            }
          } else if (option === selected) {
            borderColor = 'border-blue-400';
            bgColor = 'bg-blue-50';
            textColor = 'text-blue-700';
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(option)}
              disabled={revealed}
              className={`w-full text-left px-4 py-3 rounded-lg border-2 transition-all ${borderColor} ${bgColor} ${textColor} ${
                !revealed ? 'hover:border-blue-300 hover:bg-blue-50/50 cursor-pointer' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-medium shrink-0"
                  style={{ borderColor: 'inherit' }}
                >
                  {revealed && option === question.correctAnswer ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : revealed && option === selected && !isCorrect ? (
                    <X className="w-4 h-4 text-red-500" />
                  ) : (
                    String.fromCharCode(65 + i)
                  )}
                </span>
                <span className="text-sm">{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {revealed && (
        <div className={`p-4 rounded-lg border mb-6 ${
          isCorrect
            ? 'bg-emerald-50 border-emerald-200'
            : 'bg-amber-50 border-amber-200'
        }`}>
          <p className={`text-sm font-medium mb-1 ${isCorrect ? 'text-emerald-800' : 'text-amber-800'}`}>
            {isCorrect ? 'Correct!' : 'Not quite — here\'s the explanation:'}
          </p>
          <p className={`text-sm ${isCorrect ? 'text-emerald-700' : 'text-amber-700'}`}>
            {question.explanation}
          </p>
        </div>
      )}

      {/* Action Button */}
      <button
        onClick={revealed ? handleContinue : handleCheck}
        disabled={!selected}
        className="w-full py-3 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-blue-600 text-white hover:bg-blue-700"
      >
        {revealed ? 'Continue' : 'Check Answer'}
      </button>
    </div>
  );
}
