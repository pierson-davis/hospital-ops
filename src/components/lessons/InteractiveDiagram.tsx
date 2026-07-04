import { useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';

interface InteractiveDiagramProps {
  type: 'yield-curve' | 'business-cycle' | 'options-payoff';
  config?: Record<string, unknown>;
}

export function InteractiveDiagram({ type, config }: InteractiveDiagramProps) {
  switch (type) {
    case 'yield-curve':
      return <YieldCurveInteractive />;
    case 'business-cycle':
      return <BusinessCycleVisual />;
    case 'options-payoff':
      return <OptionsPayoffDiagram config={config} />;
    default:
      return <p className="text-gray-500 text-sm">Diagram type not available.</p>;
  }
}

// ============ YIELD CURVE ============
function YieldCurveInteractive() {
  const [curveType, setCurveType] = useState<'normal' | 'inverted' | 'flat'>('normal');

  const curves = {
    normal: [
      { maturity: '3M', yield: 2.0 },
      { maturity: '6M', yield: 2.3 },
      { maturity: '1Y', yield: 2.7 },
      { maturity: '2Y', yield: 3.1 },
      { maturity: '5Y', yield: 3.6 },
      { maturity: '10Y', yield: 4.0 },
      { maturity: '30Y', yield: 4.3 },
    ],
    inverted: [
      { maturity: '3M', yield: 5.3 },
      { maturity: '6M', yield: 5.1 },
      { maturity: '1Y', yield: 4.8 },
      { maturity: '2Y', yield: 4.4 },
      { maturity: '5Y', yield: 4.0 },
      { maturity: '10Y', yield: 3.7 },
      { maturity: '30Y', yield: 3.5 },
    ],
    flat: [
      { maturity: '3M', yield: 3.8 },
      { maturity: '6M', yield: 3.8 },
      { maturity: '1Y', yield: 3.9 },
      { maturity: '2Y', yield: 3.9 },
      { maturity: '5Y', yield: 3.9 },
      { maturity: '10Y', yield: 4.0 },
      { maturity: '30Y', yield: 4.0 },
    ],
  };

  const descriptions = {
    normal: 'Long-term rates are higher than short-term rates. This is the most common shape, reflecting expectations of economic growth and higher inflation in the future.',
    inverted: 'Short-term rates are higher than long-term rates. This is a strong predictor of recession — investors expect the Fed to cut rates in response to economic weakness.',
    flat: 'Short and long-term rates are nearly equal. This often signals a transition period — the economy may be shifting from growth to contraction or vice versa.',
  };

  return (
    <div>
      <div className="flex gap-2 mb-4">
        {(['normal', 'inverted', 'flat'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setCurveType(t)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
              curveType === t
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={curves[curveType]} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="maturity" tick={{ fontSize: 12 }} />
            <YAxis domain={[1.5, 6]} tick={{ fontSize: 12 }} tickFormatter={(v) => `${v}%`} />
            <Tooltip formatter={(value) => `${value}%`} />
            <Line
              type="monotone"
              dataKey="yield"
              stroke="#3b82f6"
              strokeWidth={2.5}
              dot={{ fill: '#3b82f6', r: 4 }}
              animationDuration={500}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="text-sm text-gray-600 mt-3">{descriptions[curveType]}</p>
    </div>
  );
}

// ============ BUSINESS CYCLE ============
function BusinessCycleVisual() {
  const [activePhase, setActivePhase] = useState<number | null>(null);

  const phases = [
    {
      name: 'Expansion',
      color: '#10b981',
      description: 'GDP rising, employment increasing, consumer spending up, business profits growing.',
    },
    {
      name: 'Peak',
      color: '#f59e0b',
      description: 'Economy at maximum output. Inflation may accelerate. Full employment reached.',
    },
    {
      name: 'Contraction',
      color: '#ef4444',
      description: 'GDP falling, unemployment rising, spending declining. Two consecutive quarters = recession.',
    },
    {
      name: 'Trough',
      color: '#6366f1',
      description: 'Economy at its lowest point. Recovery begins here. Interest rates often at their lowest.',
    },
  ];

  const cycleData = [
    { month: 'Jan', value: 50 }, { month: 'Feb', value: 58 },
    { month: 'Mar', value: 65 }, { month: 'Apr', value: 75 },
    { month: 'May', value: 82 }, { month: 'Jun', value: 88 },
    { month: 'Jul', value: 90 }, { month: 'Aug', value: 85 },
    { month: 'Sep', value: 75 }, { month: 'Oct', value: 60 },
    { month: 'Nov', value: 48 }, { month: 'Dec', value: 42 },
  ];

  return (
    <div>
      <div className="h-48 mb-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={cycleData} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis hide />
            <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {phases.map((phase, i) => (
          <button
            key={phase.name}
            onClick={() => setActivePhase(activePhase === i ? null : i)}
            className={`text-left p-3 rounded-lg border-2 transition-all ${
              activePhase === i
                ? 'border-current bg-gray-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
            style={activePhase === i ? { borderColor: phase.color } : undefined}
          >
            <div className="flex items-center gap-2 mb-1">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: phase.color }} />
              <span className="text-sm font-medium text-gray-900">{phase.name}</span>
            </div>
            {activePhase === i && (
              <p className="text-xs text-gray-600 mt-1">{phase.description}</p>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// ============ OPTIONS PAYOFF ============
function OptionsPayoffDiagram({ config }: { config?: Record<string, unknown> }) {
  const [strikePrice, setStrikePrice] = useState(Number(config?.strike) || 50);
  const [premium, setPremium] = useState(Number(config?.premium) || 5);
  const [optionType, setOptionType] = useState<'call' | 'put'>((config?.type as 'call' | 'put') || 'call');

  const data = [];
  for (let price = 20; price <= 80; price += 2) {
    let buyerPL: number;
    if (optionType === 'call') {
      buyerPL = price > strikePrice ? price - strikePrice - premium : -premium;
    } else {
      buyerPL = price < strikePrice ? strikePrice - price - premium : -premium;
    }
    data.push({ price, buyerPL, writerPL: -buyerPL });
  }

  const breakeven = optionType === 'call'
    ? strikePrice + premium
    : strikePrice - premium;

  return (
    <div>
      <div className="flex gap-2 mb-3">
        <button
          onClick={() => setOptionType('call')}
          className={`px-3 py-1.5 rounded-md text-sm font-medium ${
            optionType === 'call' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          Call
        </button>
        <button
          onClick={() => setOptionType('put')}
          className={`px-3 py-1.5 rounded-md text-sm font-medium ${
            optionType === 'put' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-600'
          }`}
        >
          Put
        </button>
      </div>

      <div className="flex gap-4 mb-3 text-sm">
        <label className="flex items-center gap-2">
          <span className="text-gray-500">Strike:</span>
          <input
            type="range" min="30" max="70" value={strikePrice}
            onChange={(e) => setStrikePrice(Number(e.target.value))}
            className="w-24"
          />
          <span className="font-mono text-gray-700">${strikePrice}</span>
        </label>
        <label className="flex items-center gap-2">
          <span className="text-gray-500">Premium:</span>
          <input
            type="range" min="1" max="15" value={premium}
            onChange={(e) => setPremium(Number(e.target.value))}
            className="w-24"
          />
          <span className="font-mono text-gray-700">${premium}</span>
        </label>
      </div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 10, bottom: 5, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="price" tick={{ fontSize: 11 }} label={{ value: 'Stock Price', position: 'bottom', fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `$${v}`} />
            <Tooltip formatter={(value) => `$${value}`} />
            <Legend />
            <Line type="monotone" dataKey="buyerPL" name="Buyer P/L" stroke="#10b981" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="writerPL" name="Writer P/L" stroke="#ef4444" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <p className="text-xs text-gray-500 mt-2">
        Breakeven: ${breakeven} | Max buyer loss: ${premium} (premium paid) |
        {optionType === 'call'
          ? ' Max buyer gain: unlimited'
          : ` Max buyer gain: $${strikePrice - premium}`}
      </p>
    </div>
  );
}
