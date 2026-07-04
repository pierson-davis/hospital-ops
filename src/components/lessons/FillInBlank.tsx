import { useState } from 'react';
import type { Question } from '../../types';

interface FillInBlankProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
}

export function FillInBlank({ question, onAnswer }: FillInBlankProps) {
  const [input, setInput] = useState('');
  const [revealed, setRevealed] = useState(false);

  const correctNum = typeof question.correctAnswer === 'number'
    ? question.correctAnswer
    : parseFloat(String(question.correctAnswer));

  const tolerance = question.tolerance ?? 0.1;
  const userNum = parseFloat(input);
  const isCorrect = !isNaN(userNum) && Math.abs(userNum - correctNum) <= tolerance;

  const handleCheck = () => {
    if (!input.trim()) return;
    setRevealed(true);
  };

  const handleContinue = () => {
    onAnswer(isCorrect);
    setInput('');
    setRevealed(false);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <p className="text-gray-900 font-medium mb-6 leading-relaxed">{question.prompt}</p>

      <div className="mb-6">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && !revealed && handleCheck()}
          disabled={revealed}
          placeholder="Enter your answer..."
          className={`w-full px-4 py-3 rounded-lg border-2 text-lg font-mono transition-colors focus:outline-none ${
            revealed
              ? isCorrect
                ? 'border-emerald-400 bg-emerald-50'
                : 'border-red-300 bg-red-50'
              : 'border-gray-200 focus:border-blue-400'
          }`}
          autoFocus
        />
        {!revealed && (
          <p className="text-xs text-gray-400 mt-1">
            {question.tolerance ? `Accepted tolerance: +/- ${question.tolerance}` : 'Enter a numeric value'}
          </p>
        )}
      </div>

      {revealed && (
        <div className={`p-4 rounded-lg border mb-6 ${
          isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'
        }`}>
          <p className={`text-sm font-medium mb-1 ${isCorrect ? 'text-emerald-800' : 'text-amber-800'}`}>
            {isCorrect ? 'Correct!' : `The correct answer is ${question.correctAnswer}`}
          </p>
          <p className={`text-sm ${isCorrect ? 'text-emerald-700' : 'text-amber-700'}`}>
            {question.explanation}
          </p>
        </div>
      )}

      <button
        onClick={revealed ? handleContinue : handleCheck}
        disabled={!input.trim()}
        className="w-full py-3 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-blue-600 text-white hover:bg-blue-700"
      >
        {revealed ? 'Continue' : 'Check Answer'}
      </button>
    </div>
  );
}
