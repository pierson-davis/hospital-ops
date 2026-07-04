import { useState, useCallback } from 'react';
import type { Question } from '../../types';

interface FlashcardMatchProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
}

interface MatchPair {
  term: string;
  definition: string;
}

export function FlashcardMatch({ question, onAnswer }: FlashcardMatchProps) {
  const pairs: MatchPair[] = question.matchPairs || [];
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);

  // Shuffle definitions once
  const [shuffledDefs] = useState(() => {
    const defs = pairs.map((p) => p.definition);
    for (let i = defs.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [defs[i], defs[j]] = [defs[j], defs[i]];
    }
    return defs;
  });

  const handleTermClick = useCallback((term: string) => {
    if (matched.has(term)) return;
    setSelectedTerm(term);
    setWrong(null);
  }, [matched]);

  const handleDefClick = useCallback((def: string) => {
    if (!selectedTerm) return;
    if (matched.has(selectedTerm)) return;

    const pair = pairs.find((p) => p.term === selectedTerm);
    if (pair && pair.definition === def) {
      const newMatched = new Set(matched);
      newMatched.add(selectedTerm);
      setMatched(newMatched);
      setSelectedTerm(null);

      // Check if all matched
      if (newMatched.size === pairs.length) {
        setTimeout(() => {
          onAnswer(mistakes === 0);
        }, 600);
      }
    } else {
      setWrong(def);
      setMistakes((m) => m + 1);
      setTimeout(() => setWrong(null), 800);
    }
  }, [selectedTerm, matched, pairs, mistakes, onAnswer]);

  const allMatched = matched.size === pairs.length;

  return (
    <div className="max-w-2xl mx-auto">
      <p className="text-gray-900 font-medium mb-2">{question.prompt || 'Match each term with its definition'}</p>
      <p className="text-sm text-gray-500 mb-6">Tap a term, then tap its matching definition.</p>

      <div className="grid grid-cols-2 gap-3">
        {/* Terms column */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">Terms</p>
          {pairs.map((pair) => {
            const isMatched = matched.has(pair.term);
            const isSelected = selectedTerm === pair.term;
            return (
              <button
                key={pair.term}
                onClick={() => handleTermClick(pair.term)}
                disabled={isMatched}
                className={`w-full text-left px-3 py-2.5 rounded-lg border-2 text-sm transition-all ${
                  isMatched
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700 opacity-60'
                    : isSelected
                    ? 'border-blue-400 bg-blue-50 text-blue-700'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-blue-300'
                }`}
              >
                {pair.term}
              </button>
            );
          })}
        </div>

        {/* Definitions column */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">Definitions</p>
          {shuffledDefs.map((def) => {
            const matchedPair = pairs.find((p) => p.definition === def && matched.has(p.term));
            const isWrong = wrong === def;
            return (
              <button
                key={def}
                onClick={() => handleDefClick(def)}
                disabled={!!matchedPair}
                className={`w-full text-left px-3 py-2.5 rounded-lg border-2 text-sm transition-all ${
                  matchedPair
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700 opacity-60'
                    : isWrong
                    ? 'border-red-300 bg-red-50 text-red-600'
                    : 'border-gray-200 bg-white text-gray-700 hover:border-blue-300'
                }`}
              >
                {def}
              </button>
            );
          })}
        </div>
      </div>

      {allMatched && (
        <div className="mt-6 p-4 bg-emerald-50 border border-emerald-200 rounded-lg">
          <p className="text-sm font-medium text-emerald-800">
            {mistakes === 0 ? 'Perfect — all matched correctly!' : `All matched! ${mistakes} incorrect attempt${mistakes !== 1 ? 's' : ''}.`}
          </p>
          {question.explanation && (
            <p className="text-sm text-emerald-700 mt-1">{question.explanation}</p>
          )}
        </div>
      )}
    </div>
  );
}
