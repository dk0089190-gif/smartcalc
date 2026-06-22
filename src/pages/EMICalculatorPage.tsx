import { useState, useMemo } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';
import { CalculatorLayout, InputGroup, ResultCard, Button } from '../components/ui/CalculatorLayout';
import { useStorage } from '../context/StorageContext';
import { Landmark, Calendar, PieChart } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface EMIResult {
  principal: number;
  rate: number;
  tenure: number;
  emi: number;
  totalInterest: number;
  totalPayment: number;
  amortization: Array<{
    month: number;
    emi: number;
    principal: number;
    interest: number;
    balance: number;
  }>;
}

function EMICalculatorPage() {
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [tenureType, setTenureType] = useState<'years' | 'months'>('years');
  const [result, setResult] = useState<EMIResult | null>(null);
  const [activeTab, setActiveTab] = useState<'chart' | 'schedule'>('chart');
  const { addToHistory } = useStorage();

  const calculateEMI = () => {
    const P = parseFloat(loanAmount);
    const annualRate = parseFloat(interestRate);
    const months = tenureType === 'years' ? parseFloat(tenure) * 12 : parseFloat(tenure);

    if (!P || !annualRate || !months) return;

    const r = annualRate / 12 / 100;

    const emi = (P * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1);
    const totalPayment = emi * months;
    const totalInterest = totalPayment - P;

    const amortization: EMIResult['amortization'] = [];
    let balance = P;
    for (let month = 1; month <= months; month++) {
      const interest = balance * r;
      const principalPaid = emi - interest;
      balance = Math.max(0, balance - principalPaid);
      amortization.push({
        month,
        emi: Math.round(emi * 100) / 100,
        principal: Math.round(principalPaid * 100) / 100,
        interest: Math.round(interest * 100) / 100,
        balance: Math.round(balance * 100) / 100,
      });
    }

    const emiResult: EMIResult = {
      principal: P,
      rate: annualRate,
      tenure: months,
      emi: Math.round(emi * 100) / 100,
      totalInterest: Math.round(totalInterest * 100) / 100,
      totalPayment: Math.round(totalPayment * 100) / 100,
      amortization,
    };

    setResult(emiResult);
    addToHistory({
      type: 'emi',
      input: { principal: P, rate: annualRate, tenure: months },
      result: emiResult,
    });
  };

  const formattedResult = useMemo(() => {
    if (!result) return '';
    return `EMI: ₹${result.emi.toLocaleString('en-IN')}\nInterest: ₹${result.totalInterest.toLocaleString('en-IN')}\nTotal: ₹${result.totalPayment.toLocaleString('en-IN')}`;
  }, [result]);

  const handleCopy = () => {
    if (formattedResult) navigator.clipboard.writeText(formattedResult);
  };

  const chartData = useMemo(() => {
    if (!result) return null;
    return {
      labels: ['Principal', 'Interest'],
      datasets: [
        {
          data: [result.principal, result.totalInterest],
          backgroundColor: ['#3b82f6', '#f59e0b'],
          borderWidth: 0,
        },
      ],
    };
  }, [result]);

  const lineChartData = useMemo(() => {
    if (!result) return null;
    const labels = result.amortization.filter((_, i) => i % 12 === 0).map((a) => `Year ${a.month / 12}`);
    const balanceData = result.amortization.filter((_, i) => i % 12 === 0).map((a) => a.balance);
    return {
      labels,
      datasets: [
        {
          label: 'Outstanding Balance',
          data: balanceData,
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true,
          tension: 0.4,
        },
      ],
    };
  }, [result]);

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
    },
  };

  const lineChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: number | string) => `₹${Number(value).toLocaleString('en-IN')}`,
        },
      },
    },
  };

  return (
    <CalculatorLayout
      title="Loan EMI Calculator"
      description="Calculate EMI, total interest, and view amortization schedule"
      calculatorId="emi"
      calculatorIcon="🏦"
      result={result ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ResultCard label="Monthly EMI" value={`₹${result.emi.toLocaleString('en-IN')}`} highlight />
            <ResultCard label="Total Interest" value={`₹${result.totalInterest.toLocaleString('en-IN')}`} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ResultCard label="Total Payment" value={`₹${result.totalPayment.toLocaleString('en-IN')}`} />
            <ResultCard label="Tenure" value={`${result.tenure} months`} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-4 flex items-center gap-2">
                <PieChart className="w-4 h-4" />
                Payment Breakup
              </h3>
              <div className="h-48">
                {chartData && <Doughnut data={chartData} options={chartOptions} />}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-4 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Balance Trend
              </h3>
              <div className="h-48">
                {lineChartData && <Line data={lineChartData} options={lineChartOptions} />}
              </div>
            </div>
          </div>

          <div className="flex rounded-lg bg-slate-100 dark:bg-slate-700/50">
            <button
              onClick={() => setActiveTab('chart')}
              className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'chart'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Summary
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === 'schedule'
                  ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Amortization
            </button>
          </div>

          {activeTab === 'schedule' && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700">
                    <th className="px-4 py-3 text-left font-medium text-slate-600 dark:text-slate-400">Month</th>
                    <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-400">EMI</th>
                    <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-400">Principal</th>
                    <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-400">Interest</th>
                    <th className="px-4 py-3 text-right font-medium text-slate-600 dark:text-slate-400">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {result.amortization.slice(0, 12).map((row) => (
                    <tr key={row.month} className="border-b border-slate-100 dark:border-slate-700/50">
                      <td className="px-4 py-3">{row.month}</td>
                      <td className="px-4 py-3 text-right">{row.emi.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3 text-right text-blue-600 dark:text-blue-400">{row.principal.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3 text-right text-amber-600 dark:text-amber-400">{row.interest.toLocaleString('en-IN')}</td>
                      <td className="px-4 py-3 text-right">{row.balance.toLocaleString('en-IN')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {result.amortization.length > 12 && (
                <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-2">
                  ... and {result.amortization.length - 12} more months
                </p>
              )}
            </div>
          )}

          {activeTab === 'chart' && (
            <div className="p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 border border-blue-200/50 dark:border-blue-700/50">
              <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-3">Loan Summary</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Principal Amount</p>
                  <p className="font-bold text-slate-800 dark:text-slate-200">
                    {((result.principal / result.totalPayment) * 100).toFixed(1)}%
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">Interest Amount</p>
                  <p className="font-bold text-slate-800 dark:text-slate-200">
                    {((result.totalInterest / result.totalPayment) * 100).toFixed(1)}%
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : undefined}
      onCopy={handleCopy}
      onReset={() => {
        setLoanAmount('');
        setInterestRate('');
        setTenure('');
        setResult(null);
      }}
    >
      <div className="space-y-6">
        <InputGroup
          label="Loan Amount"
          type="number"
          value={loanAmount}
          onChange={setLoanAmount}
          placeholder="Enter loan amount"
          suffix="₹"
          min={1}
        />
        <InputGroup
          label="Annual Interest Rate"
          type="number"
          value={interestRate}
          onChange={setInterestRate}
          placeholder="Enter interest rate"
          suffix="%"
          min={0.1}
          max={50}
        />
        <div className="space-y-2">
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Tenure Duration</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setTenureType('years')}
              className={`px-4 py-2 rounded-lg border ${
                tenureType === 'years'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                  : 'border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400'
              }`}
            >
              Years
            </button>
            <button
              onClick={() => setTenureType('months')}
              className={`px-4 py-2 rounded-lg border ${
                tenureType === 'months'
                  ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                  : 'border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400'
              }`}
            >
              Months
            </button>
          </div>
          <InputGroup
            type="number"
            label="Duration"
            value={tenure}
            onChange={setTenure}
            placeholder={`Enter tenure in ${tenureType}`}
            suffix={tenureType === 'years' ? 'years' : 'months'}
            min={1}
            max={tenureType === 'years' ? 30 : 360}
          />
        </div>

        <Button onClick={calculateEMI} fullWidth disabled={!loanAmount || !interestRate || !tenure}>
          <span className="flex items-center justify-center gap-2">
            <Landmark className="w-5 h-5" />
            Calculate EMI
          </span>
        </Button>
      </div>
    </CalculatorLayout>
  );
}

export default EMICalculatorPage;
