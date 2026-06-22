import { useState, useMemo } from 'react';
import { CalculatorLayout, InputGroup, SelectGroup, ResultCard, Button } from '../components/ui/CalculatorLayout';
import { useStorage } from '../context/StorageContext';
import { Receipt, Plus, Minus, IndianRupee } from 'lucide-react';

interface GSTResult {
  originalAmount: number;
  gstRate: number;
  gstAmount: number;
  finalAmount: number;
  mode: 'add' | 'remove';
}

const GST_RATES = [
  { value: '5', label: '5%' },
  { value: '12', label: '12%' },
  { value: '18', label: '18%' },
  { value: '28', label: '28%' },
  { value: 'custom', label: 'Custom' },
];

const MODES = [
  { value: 'add', label: 'Add GST to amount' },
  { value: 'remove', label: 'Remove GST from amount' },
];

function GSTCalculatorPage() {
  const [mode, setMode] = useState<'add' | 'remove'>('add');
  const [amount, setAmount] = useState('');
  const [gstRate, setGstRate] = useState('18');
  const [customRate, setCustomRate] = useState('');
  const [result, setResult] = useState<GSTResult | null>(null);
  const { addToHistory } = useStorage();

  const actualRate = gstRate === 'custom' ? parseFloat(customRate) || 0 : parseFloat(gstRate);

  const calculateGST = () => {
    const baseAmount = parseFloat(amount);
    if (!baseAmount || !actualRate) return;

    let gstAmount: number;
    let originalAmount: number;
    let finalAmount: number;

    if (mode === 'add') {
      originalAmount = baseAmount;
      gstAmount = (baseAmount * actualRate) / 100;
      finalAmount = baseAmount + gstAmount;
    } else {
      finalAmount = baseAmount;
      originalAmount = (baseAmount * 100) / (100 + actualRate);
      gstAmount = finalAmount - originalAmount;
    }

    const gstResult: GSTResult = {
      originalAmount: Math.round(originalAmount * 100) / 100,
      gstRate: actualRate,
      gstAmount: Math.round(gstAmount * 100) / 100,
      finalAmount: Math.round(finalAmount * 100) / 100,
      mode,
    };

    setResult(gstResult);
    addToHistory({
      type: 'gst',
      input: { amount: baseAmount, gstRate: actualRate, mode },
      result: gstResult,
    });
  };

  const formattedResult = useMemo(() => {
    if (!result) return '';
    return `Original: ₹${result.originalAmount}\nGST (${result.gstRate}%): ₹${result.gstAmount}\nFinal: ₹${result.finalAmount}`;
  }, [result]);

  const handleCopy = () => {
    if (formattedResult) navigator.clipboard.writeText(formattedResult);
  };

  return (
    <CalculatorLayout
      title="GST Calculator"
      description="Add or remove GST from any amount with custom percentages"
      calculatorId="gst"
      calculatorIcon="🧾"
      result={result ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ResultCard
              label="Original Amount"
              value={`₹${result.originalAmount.toLocaleString('en-IN')}`}
            />
            <ResultCard
              label={`GST (${result.gstRate}%)`}
              value={`₹${result.gstAmount.toLocaleString('en-IN')}`}
              highlight
            />
            <ResultCard
              label="Final Amount"
              value={`₹${result.finalAmount.toLocaleString('en-IN')}`}
            />
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-r from-green-500/10 to-emerald-500/10 dark:from-green-500/20 dark:to-emerald-500/20 border border-green-200/50 dark:border-green-700/50">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Calculation Breakdown</p>
                <div className="mt-2 space-y-1">
                  <p className="text-slate-600 dark:text-slate-400">
                    Base Amount: <strong className="text-slate-800 dark:text-slate-200">₹{result.originalAmount.toLocaleString('en-IN')}</strong>
                  </p>
                  <p className="text-slate-600 dark:text-slate-400">
                    + GST ({result.gstRate}%): <strong className="text-green-600 dark:text-green-400">₹{result.gstAmount.toLocaleString('en-IN')}</strong>
                  </p>
                  <div className="pt-2 border-t border-slate-200 dark:border-slate-600">
                    <p className="font-bold text-lg text-slate-800 dark:text-slate-200">
                      Total: ₹{result.finalAmount.toLocaleString('en-IN')}
                    </p>
                  </div>
                </div>
              </div>
              <IndianRupee className="w-12 h-12 text-green-500/30 dark:text-green-400/30" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200/50 dark:border-blue-700/50 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">CGST ({result.gstRate / 2}%)</p>
              <p className="font-bold text-slate-800 dark:text-slate-200">
                ₹{(result.gstAmount / 2).toLocaleString('en-IN')}
              </p>
            </div>
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200/50 dark:border-blue-700/50 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">SGST ({result.gstRate / 2}%)</p>
              <p className="font-bold text-slate-800 dark:text-slate-200">
                ₹{(result.gstAmount / 2).toLocaleString('en-IN')}
              </p>
            </div>
          </div>
        </div>
      ) : undefined}
      onCopy={handleCopy}
      onReset={() => {
        setAmount('');
        setGstRate('18');
        setCustomRate('');
        setResult(null);
      }}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          {MODES.map((m) => (
            <button
              key={m.value}
              onClick={() => setMode(m.value as 'add' | 'remove')}
              className={`p-4 rounded-xl border-2 flex items-center justify-center gap-3 transition-all ${
                mode === m.value
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                  : 'border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-blue-300'
              }`}
            >
              {m.value === 'add' ? (
                <Plus className="w-5 h-5" />
              ) : (
                <Minus className="w-5 h-5" />
              )}
              <span className="text-sm font-medium">{m.label}</span>
            </button>
          ))}
        </div>

        <InputGroup
          label="Amount"
          type="number"
          value={amount}
          onChange={setAmount}
          placeholder="Enter amount"
          suffix="₹"
          min={0}
        />

        <div className="grid grid-cols-2 gap-4">
          <SelectGroup
            label="GST Rate"
            value={gstRate}
            onChange={setGstRate}
            options={GST_RATES}
          />
          {gstRate === 'custom' && (
            <InputGroup
              label="Custom Rate"
              type="number"
              value={customRate}
              onChange={setCustomRate}
              placeholder="Enter rate"
              suffix="%"
              min={0}
              max={100}
            />
          )}
        </div>

        <Button onClick={calculateGST} fullWidth disabled={!amount || (gstRate === 'custom' && !customRate)}>
          <span className="flex items-center justify-center gap-2">
            <Receipt className="w-5 h-5" />
            Calculate GST
          </span>
        </Button>
      </div>
    </CalculatorLayout>
  );
}

export default GSTCalculatorPage;
