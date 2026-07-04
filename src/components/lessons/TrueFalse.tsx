import { useState } from 'react';
import type { Question } from '../../types';

interface TrueFalseProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
}

export function TrueFalse({ question, onAnswer }: TrueFalseProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const isCorrect = selected === question.correctAnswer;

  const handleSelect = (value: string) => {
    if (revealed) return;
    setSelected(value);
    // Auto-reveal on selection for T/F
    setTimeout(() => setRevealed(true), 200);
  };

  const handleContinue = () => {
    onAnswer(isCorrect);
    setSelected(null);
    setRevealed(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <p className="text-gray-900 font-medium mb-8 leading-relaxed">{question.prompt}</p>

      <div className="grid grid-cols-2 gap-3 mb-6">
        {['True', 'False'].map((option) => {
          let style = 'border-gray-200 bg-white text-gray-700';
          if (revealed) {
            if (option === question.correctAnswer) {
              style = 'border-emerald-400 bg-emerald-50 text-emerald-800';
            } else if (option === selected && !isCorrect) {
              style = 'border-red-300 bg-red-50 text-red-700';
            }
          } else if (option === selected) {
            style = 'border-blue-400 bg-blue-50 text-blue-700';
          }

          return (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              disabled={revealed}
              className={`py-4 rounded-xl border-2 font-medium text-lg transition-all ${style} ${
                !revealed ? 'hover:border-blue-300 cursor-pointer' : ''
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {revealed && (
        <>
          <div className={`p-4 rounded-lg border mb-6 ${
            isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'
          }`}>
            <p className={`text-sm font-medium mb-1 ${isCorrect ? 'text-emerald-800' : 'text-amber-800'}`}>
              {isCorrect ? 'Correct!' : 'Not quite.'}
            </p>
            <p className={`text-sm ${isCorrect ? 'text-emerald-700' : 'text-amber-700'}`}>
              {question.explanation}
            </p>
          </div>

          <button
            onClick={handleContinue}
            className="w-full py-3 rounded-xl font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            Continue
          </button>
        </>
      )}
    </div>
  );
}
