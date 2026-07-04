import { useState, useCallback } from 'react';
import type { Question } from '../../types';

interface DragAndDropProps {
  question: Question;
  onAnswer: (correct: boolean) => void;
}

export function DragAndDrop({ question, onAnswer }: DragAndDropProps) {
  const categories = question.categories || [];

  // Flatten and shuffle all items
  const [allItems] = useState(() => {
    const items = categories.flatMap((cat) =>
      cat.items.map((item) => ({ item, correctCategory: cat.name }))
    );
    for (let i = items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [items[i], items[j]] = [items[j], items[i]];
    }
    return items;
  });

  const [placements, setPlacements] = useState<Record<string, string>>({});
  const [unplaced, setUnplaced] = useState(() => allItems.map((i) => i.item));
  const [selectedItem, setSelectedItem] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);

  const handleItemClick = useCallback((item: string) => {
    if (revealed) return;
    setSelectedItem(item === selectedItem ? null : item);
  }, [selectedItem, revealed]);

  const handleCategoryClick = useCallback((categoryName: string) => {
    if (!selectedItem || revealed) return;

    setPlacements((prev) => ({ ...prev, [selectedItem]: categoryName }));
    setUnplaced((prev) => prev.filter((i) => i !== selectedItem));
    setSelectedItem(null);
  }, [selectedItem, revealed]);

  const handleRemove = useCallback((item: string) => {
    if (revealed) return;
    setPlacements((prev) => {
      const next = { ...prev };
      delete next[item];
      return next;
    });
    setUnplaced((prev) => [...prev, item]);
  }, [revealed]);

  const handleCheck = () => {
    setRevealed(true);
  };

  const allPlaced = unplaced.length === 0;

  const correctCount = allItems.filter(
    ({ item, correctCategory }) => placements[item] === correctCategory
  ).length;
  const isCorrect = correctCount === allItems.length;

  const handleContinue = () => {
    onAnswer(isCorrect);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <p className="text-gray-900 font-medium mb-2">{question.prompt}</p>
      <p className="text-sm text-gray-500 mb-4">Tap an item, then tap a category to place it.</p>

      {/* Unplaced items */}
      {unplaced.length > 0 && (
        <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">Items to categorize</p>
          <div className="flex flex-wrap gap-2">
            {unplaced.map((item) => (
              <button
                key={item}
                onClick={() => handleItemClick(item)}
                className={`px-3 py-1.5 rounded-md text-sm border transition-all ${
                  selectedItem === item
                    ? 'border-blue-400 bg-blue-50 text-blue-700'
                    : 'border-gray-300 bg-white text-gray-700 hover:border-blue-300'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {categories.map((cat) => {
          const placedItems = allItems
            .filter(({ item }) => placements[item] === cat.name)
            .map(({ item }) => item);

          return (
            <button
              key={cat.name}
              onClick={() => handleCategoryClick(cat.name)}
              disabled={!selectedItem || revealed}
              className={`text-left p-3 rounded-lg border-2 min-h-[100px] transition-all ${
                selectedItem && !revealed
                  ? 'border-blue-300 bg-blue-50/30 cursor-pointer'
                  : 'border-gray-200 bg-white'
              }`}
            >
              <p className="text-sm font-medium text-gray-800 mb-2">{cat.name}</p>
              <div className="flex flex-wrap gap-1.5">
                {placedItems.map((item) => {
                  const correct = allItems.find((i) => i.item === item)?.correctCategory === cat.name;
                  return (
                    <span
                      key={item}
                      onClick={(e) => { e.stopPropagation(); handleRemove(item); }}
                      className={`inline-flex items-center px-2 py-1 rounded text-xs cursor-pointer transition-colors ${
                        revealed
                          ? correct
                            ? 'bg-emerald-100 text-emerald-700 border border-emerald-200'
                            : 'bg-red-100 text-red-700 border border-red-200'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200'
                      }`}
                    >
                      {item}
                      {!revealed && <span className="ml-1 text-gray-400">&times;</span>}
                    </span>
                  );
                })}
                {placedItems.length === 0 && (
                  <span className="text-xs text-gray-300 italic">Drop items here</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Explanation */}
      {revealed && (
        <div className={`p-4 rounded-lg border mb-6 ${
          isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-amber-50 border-amber-200'
        }`}>
          <p className={`text-sm font-medium mb-1 ${isCorrect ? 'text-emerald-800' : 'text-amber-800'}`}>
            {isCorrect ? 'Perfect!' : `${correctCount}/${allItems.length} correct.`}
          </p>
          <p className={`text-sm ${isCorrect ? 'text-emerald-700' : 'text-amber-700'}`}>
            {question.explanation}
          </p>
        </div>
      )}

      <button
        onClick={revealed ? handleContinue : handleCheck}
        disabled={!allPlaced}
        className="w-full py-3 rounded-xl font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed bg-blue-600 text-white hover:bg-blue-700"
      >
        {revealed ? 'Continue' : 'Check Answer'}
      </button>
    </div>
  );
}
