import { useState, useMemo } from 'react';
import { CalculatorLayout, InputGroup, ResultCard, Button } from '../components/ui/CalculatorLayout';
import { useStorage } from '../context/StorageContext';
import { Percent, TrendingUp, TrendingDown, GitCompare } from 'lucide-react';

type CalculationType = 'what-percent' | 'percent-change' | 'percent-diff';

interface PercentageResult {
  type: CalculationType;
  result: number;
  display: string;
  breakdown: string;
}

const CALC_TYPES = [
  { id: 'what-percent', label: 'What is X% of Y?', icon: Percent },
  { id: 'percent-change', label: 'Percentage Change', icon: TrendingUp },
  { id: 'percent-diff', label: 'Percentage Difference', icon: GitCompare },
];

function PercentageCalculatorPage() {
  const [calcType, setCalcType] = useState<CalculationType>('what-percent');
  const [percentInput, setPercentInput] = useState('');
  const [valueInput, setValueInput] = useState('');
  const [originalValue, setOriginalValue] = useState('');
  const [newValue, setNewValue] = useState('');
  const [value1, setValue1] = useState('');
  const [value2, setValue2] = useState('');
  const [result, setResult] = useState<PercentageResult | null>(null);
  const { addToHistory } = useStorage();

  const calculate = () => {
    let res: PercentageResult;

    if (calcType === 'what-percent') {
      const percent = parseFloat(percentInput) || 0;
      const value = parseFloat(valueInput) || 0;
      const resultVal = (percent / 100) * value;
      res = {
        type: 'what-percent',
        result: resultVal,
        display: `${percent}% of ${value} = ${resultVal.toLocaleString()}`,
        breakdown: `${percent} ÷ 100 × ${value} = ${resultVal.toLocaleString()}`,
      };
    } else if (calcType === 'percent-change') {
      const original = parseFloat(originalValue) || 0;
      const newVal = parseFloat(newValue) || 0;
      const change = ((newVal - original) / original) * 100;
      const direction = change >= 0 ? 'increase' : 'decrease';
      res = {
        type: 'percent-change',
        result: Math.abs(change),
        display: `${Math.abs(change).toFixed(2)}% ${direction}`,
        breakdown: `(${newVal} - ${original}) ÷ ${original} × 100 = ${change.toFixed(2)}%`,
      };
    } else {
      const v1 = parseFloat(value1) || 0;
      const v2 = parseFloat(value2) || 0;
      const avg = (v1 + v2) / 2;
      const diff = Math.abs(v1 - v2) / avg * 100;
      res = {
        type: 'percent-diff',
        result: diff,
        display: `${diff.toFixed(2)}% difference`,
        breakdown: `|${v1} - ${v2}| ÷ ((${v1} + ${v2}) ÷ 2) × 100 = ${diff.toFixed(2)}%`,
      };
    }

    setResult(res);
    addToHistory({
      type: 'percent',
      input: { calcType, percentInput, valueInput, originalValue, newValue, value1, value2 },
      result: res,
    });
  };

  const formattedResult = useMemo(() => {
    if (!result) return '';
    return result.display;
  }, [result]);

  const handleCopy = () => {
    if (formattedResult) navigator.clipboard.writeText(formattedResult);
  };

  return (
    <CalculatorLayout
      title="Percentage Calculator"
      description="Calculate percentages, increases, decreases, and differences"
      calculatorId="percentage"
      calculatorIcon="📊"
      result={result ? (
        <div className="space-y-6">
          <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white shadow-lg">
            <p className="text-emerald-100 text-sm mb-2">Result</p>
            <p className="text-3xl font-bold">{result.display}</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-700/50">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Calculation</p>
            <p className="font-mono text-slate-800 dark:text-slate-200">{result.breakdown}</p>
          </div>

          {result.type === 'what-percent' && (
            <div className="grid grid-cols-2 gap-4">
              <ResultCard label="Input" value={percentInput} />
              <ResultCard label="Value" value={valueInput} />
            </div>
          )}

          {result.type === 'percent-change' && (
            <div className="grid grid-cols-3 gap-4">
              <ResultCard label="Original" value={originalValue} />
              <ResultCard
                label="Change"
                value={
                  <span className={parseFloat(newValue) >= parseFloat(originalValue) ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}>
                    {parseFloat(newValue) >= parseFloat(originalValue) ? <TrendingUp className="w-4 h-4 inline mr-1" /> : <TrendingDown className="w-4 h-4 inline mr-1" />}
                    {result.result.toFixed(2)}%
                  </span>
                }
              />
              <ResultCard label="New Value" value={newValue} />
            </div>
          )}

          {result.type === 'percent-diff' && (
            <div className="grid grid-cols-2 gap-4">
              <ResultCard label="Value 1" value={value1} />
              <ResultCard label="Value 2" value={value2} />
            </div>
          )}
        </div>
      ) : undefined}
      onCopy={handleCopy}
      onReset={() => {
        setPercentInput('');
        setValueInput('');
        setOriginalValue('');
        setNewValue('');
        setValue1('');
        setValue2('');
        setResult(null);
      }}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {CALC_TYPES.map((type) => (
            <button
              key={type.id}
              onClick={() => setCalcType(type.id as CalculationType)}
              className={`p-4 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
                calcType === type.id
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                  : 'border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-blue-300'
              }`}
            >
              <type.icon className="w-5 h-5" />
              <span className="text-sm text-center">{type.label}</span>
            </button>
          ))}
        </div>

        {calcType === 'what-percent' && (
          <div className="space-y-4">
            <InputGroup
              label="What is"
              type="number"
              value={percentInput}
              onChange={setPercentInput}
              placeholder="Enter percentage"
              suffix="%"
              min={0}
            />
            <InputGroup
              label="of"
              type="number"
              value={valueInput}
              onChange={setValueInput}
              placeholder="Enter value"
            />
          </div>
        )}

        {calcType === 'percent-change' && (
          <div className="space-y-4">
            <InputGroup
              label="Original Value"
              type="number"
              value={originalValue}
              onChange={setOriginalValue}
              placeholder="Enter original value"
            />
            <InputGroup
              label="New Value"
              type="number"
              value={newValue}
              onChange={setNewValue}
              placeholder="Enter new value"
            />
          </div>
        )}

        {calcType === 'percent-diff' && (
          <div className="grid grid-cols-2 gap-4">
            <InputGroup
              label="First Value"
              type="number"
              value={value1}
              onChange={setValue1}
              placeholder="Enter first value"
            />
            <InputGroup
              label="Second Value"
              type="number"
              value={value2}
              onChange={setValue2}
              placeholder="Enter second value"
            />
          </div>
        )}

        <Button
          onClick={calculate}
          fullWidth
          disabled={
            (calcType === 'what-percent' && (!percentInput || !valueInput)) ||
            (calcType === 'percent-change' && (!originalValue || !newValue)) ||
            (calcType === 'percent-diff' && (!value1 || !value2))
          }
        >
          <span className="flex items-center justify-center gap-2">
            <Percent className="w-5 h-5" />
            Calculate
          </span>
        </Button>
      </div>
    </CalculatorLayout>
  );
}

export default PercentageCalculatorPage;
