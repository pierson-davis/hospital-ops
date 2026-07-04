import type { LearnSlide as LearnSlideType } from '../../types';

interface LearnSlideProps {
  slide: LearnSlideType;
  onNext: () => void;
  current: number;
  total: number;
}

export function LearnSlide({ slide, onNext, current, total }: LearnSlideProps) {
  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress indicator */}
      <div className="flex items-center gap-2 mb-6">
        <span className="text-xs text-gray-400">{current} of {total}</span>
        <div className="flex-1 h-1 bg-gray-100 rounded-full overflow-hidden">
          <div
            className="h-1 bg-blue-500 rounded-full transition-all duration-300"
            style={{ width: `${(current / total) * 100}%` }}
          />
        </div>
      </div>

      {/* Title */}
      <h2 className="text-xl font-semibold text-gray-900 mb-4">{slide.title}</h2>

      {/* Content */}
      <p className="text-gray-700 leading-relaxed mb-6">{slide.content}</p>

      {/* Visual */}
      {slide.visual && <SlideVisual visual={slide.visual} />}

      {/* Key Takeaway */}
      {slide.keyTakeaway && (
        <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-lg">
          <p className="text-sm font-medium text-blue-800">Key Takeaway</p>
          <p className="text-sm text-blue-700 mt-1">{slide.keyTakeaway}</p>
        </div>
      )}

      {/* Next Button */}
      <button
        onClick={onNext}
        className="mt-8 w-full bg-blue-600 text-white py-3 rounded-xl font-medium hover:bg-blue-700 transition-colors"
      >
        {current === total ? 'Finish' : 'Continue'}
      </button>
    </div>
  );
}

function SlideVisual({ visual }: { visual: NonNullable<LearnSlideType['visual']> }) {
  switch (visual.type) {
    case 'list':
      return (
        <ul className={`space-y-2 ${visual.ordered ? 'list-decimal' : 'list-none'} pl-0`}>
          {visual.items.map((item, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-700">
              {!visual.ordered && <span className="text-blue-500 mt-0.5 shrink-0">&#x2022;</span>}
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );

    case 'table':
      return (
        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr>
                {visual.headers.map((h, i) => (
                  <th key={i} className="text-left py-2 px-3 bg-gray-50 border-b border-gray-200 font-medium text-gray-700">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visual.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className="py-2 px-3 border-b border-gray-100 text-gray-600">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'comparison':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-lg">
            <p className="text-sm font-medium text-emerald-800 mb-2">{visual.left.label}</p>
            <ul className="space-y-1">
              {visual.left.items.map((item, i) => (
                <li key={i} className="text-xs text-emerald-700 flex gap-1.5">
                  <span className="shrink-0">&#x2022;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="p-4 bg-amber-50 border border-amber-100 rounded-lg">
            <p className="text-sm font-medium text-amber-800 mb-2">{visual.right.label}</p>
            <ul className="space-y-1">
              {visual.right.items.map((item, i) => (
                <li key={i} className="text-xs text-amber-700 flex gap-1.5">
                  <span className="shrink-0">&#x2022;</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );

    case 'formula':
      return (
        <div className="p-4 bg-gray-50 border border-gray-200 rounded-lg">
          <p className="text-center text-lg font-mono font-medium text-gray-900 mb-3">{visual.expression}</p>
          <div className="space-y-1">
            {Object.entries(visual.variables).map(([key, desc]) => (
              <p key={key} className="text-xs text-gray-600">
                <span className="font-mono font-medium">{key}</span> = {desc}
              </p>
            ))}
          </div>
        </div>
      );

    default:
      return null;
  }
}
