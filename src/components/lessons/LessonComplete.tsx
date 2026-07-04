import { CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface LessonCompleteProps {
  lessonTitle: string;
  correct: number;
  total: number;
  type: 'learn' | 'practice' | 'checkpoint';
}

export function LessonComplete({ lessonTitle, correct, total, type }: LessonCompleteProps) {
  const navigate = useNavigate();
  const percent = total > 0 ? Math.round((correct / total) * 100) : 100;

  const getMessage = () => {
    if (type === 'learn') return 'Lesson complete!';
    if (percent === 100) return 'Perfect score!';
    if (percent >= 80) return 'Great work!';
    if (percent >= 60) return 'Good effort — review the explanations.';
    return 'Keep practicing — you\'ll get there.';
  };

  return (
    <div className="max-w-md mx-auto text-center py-12 px-4">
      <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <CheckCircle2 className="w-8 h-8 text-emerald-600" />
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-1">{getMessage()}</h2>
      <p className="text-gray-500 mb-6">{lessonTitle}</p>

      {type !== 'learn' && total > 0 && (
        <div className="mb-8">
          <div className="text-4xl font-bold text-gray-900 mb-1">{percent}%</div>
          <p className="text-sm text-gray-500">
            {correct} of {total} questions correct
          </p>
          <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden max-w-xs mx-auto">
            <div
              className="h-2 rounded-full transition-all duration-700"
              style={{
                width: `${percent}%`,
                backgroundColor: percent >= 80 ? '#10b981' : percent >= 60 ? '#f59e0b' : '#ef4444',
              }}
            />
          </div>
        </div>
      )}

      <div className="space-y-2">
        <button
          onClick={() => navigate(-1)}
          className="w-full py-3 rounded-xl font-medium bg-blue-600 text-white hover:bg-blue-700 transition-colors"
        >
          Continue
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
