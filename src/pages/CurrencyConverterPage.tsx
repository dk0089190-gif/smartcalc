import { useState, useEffect, useMemo } from 'react';
import { CalculatorLayout, InputGroup, ResultCard, Button } from '../components/ui/CalculatorLayout';
import { useStorage } from '../context/StorageContext';
import { DollarSign, ArrowUpDown, RefreshCw, Search, X } from 'lucide-react';
import { CURRENCIES } from '../lib/constants';

interface ExchangeRates {
  [key: string]: number;
}

interface ConversionResult {
  fromAmount: number;
  fromCurrency: string;
  toAmount: number;
  toCurrency: string;
  rate: number;
}

const API_BASE = 'https://api.exchangerate-api.com/v4/latest';

function CurrencyConverterPage() {
  const [fromAmount, setFromAmount] = useState('1000');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [rates, setRates] = useState<ExchangeRates>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showCurrencyPicker, setShowCurrencyPicker] = useState<'from' | 'to' | null>(null);
  const { addToHistory } = useStorage();

  useEffect(() => {
    fetchRates(fromCurrency);
  }, [fromCurrency]);

  const fetchRates = async (base: string) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/${base}`);
      const data = await response.json();
      setRates(data.rates);
    } catch (err) {
      console.error('Failed to fetch rates:', err);
      setError('Failed to fetch exchange rates. Using cached rates.');
      const cachedRates: ExchangeRates = {
        USD: 1,
        EUR: 0.85,
        GBP: 0.73,
        JPY: 110.0,
        AUD: 1.35,
        CAD: 1.25,
        CHF: 0.92,
        CNY: 6.45,
        INR: 74.5,
        MXN: 20.0,
        BRL: 5.2,
        KRW: 1150.0,
        SGD: 1.34,
        HKD: 7.78,
        NOK: 8.5,
        SEK: 8.6,
        NZD: 1.42,
        ZAR: 14.5,
        RUB: 73.0,
        TRY: 8.5,
      };
      setRates(cachedRates);
    } finally {
      setLoading(false);
    }
  };

  const calculateConversion = () => {
    const amount = parseFloat(fromAmount);
    if (!amount || !rates[toCurrency]) return;

    const rate = rates[toCurrency];
    const convertedAmount = amount * rate;

    const conversionResult: ConversionResult = {
      fromAmount: amount,
      fromCurrency,
      toAmount: Math.round(convertedAmount * 100) / 100,
      toCurrency,
      rate,
    };

    setResult(conversionResult);
    addToHistory({
      type: 'currency',
      input: { amount, fromCurrency, toCurrency },
      result: conversionResult,
    });
  };

  const swapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const formattedResult = useMemo(() => {
    if (!result) return '';
    return `${result.fromAmount} ${result.fromCurrency} = ${result.toAmount} ${result.toCurrency}`;
  }, [result]);

  const handleCopy = () => {
    if (formattedResult) navigator.clipboard.writeText(formattedResult);
  };

  const getCurrencySymbol = (code: string) => {
    return CURRENCIES.find((c) => c.code === code)?.symbol || code;
  };

  const getCurrencyName = (code: string) => {
    return CURRENCIES.find((c) => c.code === code)?.name || code;
  };

  const filteredCurrencies = CURRENCIES.filter(
    (c) =>
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <CalculatorLayout
      title="Currency Converter"
      description="Convert between major world currencies with live exchange rates"
      calculatorId="currency"
      calculatorIcon="💱"
      result={result ? (
        <div className="space-y-6">
          <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg">
            <p className="text-blue-100 text-sm mb-2">
              {result.fromAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {result.fromCurrency}
            </p>
            <p className="text-4xl font-bold">
              {result.toAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {result.toCurrency}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ResultCard label="Exchange Rate" value={`1 ${result.fromCurrency} = ${result.rate.toFixed(4)} ${result.toCurrency}`} highlight />
            <ResultCard
              label="Inverse Rate"
              value={`1 ${result.toCurrency} = ${(1 / result.rate).toFixed(4)} ${result.fromCurrency}`}
            />
          </div>

          <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-700/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-slate-500 dark:text-slate-400">Conversion</span>
              <span className="text-sm text-slate-400 dark:text-slate-500">Live Rate</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-medium text-slate-800 dark:text-slate-200">
                {getCurrencySymbol(result.fromCurrency)}{result.fromAmount.toLocaleString()}
              </span>
              <ArrowUpDown className="w-4 h-4 text-blue-500" />
              <span className="font-medium text-slate-800 dark:text-slate-200">
                {getCurrencySymbol(result.toCurrency)}{result.toAmount.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      ) : undefined}
      onCopy={handleCopy}
      onReset={() => {
        setFromAmount('1000');
        setResult(null);
      }}
    >
      <div className="space-y-6">
        {error && (
          <div className="p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 text-sm">
            {error}
          </div>
        )}

        <div className="relative">
          <InputGroup
            label="Amount"
            type="number"
            value={fromAmount}
            onChange={setFromAmount}
            placeholder="Enter amount"
            min={0}
          />
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">From</label>
            <button
              onClick={() => setShowCurrencyPicker('from')}
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-left flex items-center justify-between hover:border-blue-400 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/10 to-cyan-500/10 flex items-center justify-center font-bold text-blue-600 dark:text-blue-400">
                  {getCurrencySymbol(fromCurrency)}
                </div>
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-200">{fromCurrency}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{getCurrencyName(fromCurrency)}</p>
                </div>
              </div>
              <span className="text-slate-400">▼</span>
            </button>
          </div>

          <div className="flex justify-center">
            <button
              onClick={swapCurrencies}
              className="p-3 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
              title="Swap currencies"
            >
              <ArrowUpDown className="w-5 h-5" />
            </button>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">To</label>
            <button
              onClick={() => setShowCurrencyPicker('to')}
              className="w-full p-4 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-left flex items-center justify-between hover:border-blue-400 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500/10 to-green-500/10 flex items-center justify-center font-bold text-cyan-600 dark:text-cyan-400">
                  {getCurrencySymbol(toCurrency)}
                </div>
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-200">{toCurrency}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{getCurrencyName(toCurrency)}</p>
                </div>
              </div>
              <span className="text-slate-400">▼</span>
            </button>
          </div>
        </div>

        <Button onClick={calculateConversion} fullWidth disabled={!fromAmount || loading}>
          <span className="flex items-center justify-center gap-2">
            {loading ? (
              <RefreshCw className="w-5 h-5 animate-spin" />
            ) : (
              <DollarSign className="w-5 h-5" />
            )}
            {loading ? 'Fetching Rates...' : 'Convert'}
          </span>
        </Button>
      </div>

      {showCurrencyPicker && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-hidden">
            <div className="p-4 border-b border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-800 dark:text-slate-200">Select Currency</h3>
                <button
                  onClick={() => {
                    setShowCurrencyPicker(null);
                    setSearchQuery('');
                  }}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search currency..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="overflow-y-auto max-h-[50vh]">
              {filteredCurrencies.map((currency) => (
                <button
                  key={currency.code}
                  onClick={() => {
                    if (showCurrencyPicker === 'from') {
                      setFromCurrency(currency.code);
                    } else {
                      setToCurrency(currency.code);
                    }
                    setShowCurrencyPicker(null);
                    setSearchQuery('');
                  }}
                  className="w-full p-4 flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/10 to-cyan-500/10 flex items-center justify-center font-bold text-blue-600 dark:text-blue-400">
                    {currency.symbol}
                  </div>
                  <div className="text-left">
                    <p className="font-medium text-slate-800 dark:text-slate-200">{currency.code}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{currency.name}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </CalculatorLayout>
  );
}

export default CurrencyConverterPage;
