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
import { CalculatorLayout, ResultCard, Button } from '../components/ui/CalculatorLayout';
import { useStorage } from '../context/StorageContext';
import { TrendingUp, PieChart } from 'lucide-react';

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

interface SIPResult {
  monthlyInvestment: number;
  years: number;
  returnRate: number;
  totalInvested: number;
  estimatedReturns: number;
  totalValue: number;
  graphData: Array<{ year: number; invested: number; value: number }>;
}

interface SliderGroupProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step?: number;
  suffix?: string;
  help?: string;
}

function SliderGroup({ label, value, onChange, min, max, step = 1, suffix = '', help }: SliderGroupProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{label}</label>
        <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
          {value.toLocaleString()}{suffix}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
      />
      <div className="flex justify-between text-xs text-slate-400">
        <span>{min}{suffix}</span>
        <span>{max}{suffix}</span>
      </div>
      {help && <p className="text-xs text-slate-500 dark:text-slate-400">{help}</p>}
    </div>
  );
}

function SIPCalculatorPage() {
  const [monthlyInvestment, setMonthlyInvestment] = useState(10000);
  const [years, setYears] = useState(10);
  const [returnRate, setReturnRate] = useState(12);
  const [result, setResult] = useState<SIPResult | null>(null);
  const { addToHistory } = useStorage();

  const calculateSIP = () => {
    const n = years * 12;
    const r = returnRate / 12 / 100;
    const totalInvested = monthlyInvestment * n;
    const futureValue = monthlyInvestment * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const estimatedReturns = futureValue - totalInvested;

    const graphData: SIPResult['graphData'] = [];
    let cumulativeInvestment = 0;
    for (let year = 1; year <= years; year++) {
      const monthsSoFar = year * 12;
      const valueSoFar = monthlyInvestment * ((Math.pow(1 + r, monthsSoFar) - 1) / r) * (1 + r);
      cumulativeInvestment = monthlyInvestment * monthsSoFar;
      graphData.push({
        year,
        invested: Math.round(cumulativeInvestment),
        value: Math.round(valueSoFar),
      });
    }

    const sipResult: SIPResult = {
      monthlyInvestment,
      years,
      returnRate,
      totalInvested: Math.round(totalInvested),
      estimatedReturns: Math.round(estimatedReturns),
      totalValue: Math.round(futureValue),
      graphData,
    };

    setResult(sipResult);
    addToHistory({
      type: 'sip',
      input: { monthlyInvestment, years, returnRate },
      result: sipResult,
    });
  };

  const formattedResult = useMemo(() => {
    if (!result) return '';
    return `Invested: ₹${result.totalInvested.toLocaleString('en-IN')}\nReturns: ₹${result.estimatedReturns.toLocaleString('en-IN')}\nTotal: ₹${result.totalValue.toLocaleString('en-IN')}`;
  }, [result]);

  const handleCopy = () => {
    if (formattedResult) navigator.clipboard.writeText(formattedResult);
  };

  const doughnutData = useMemo(() => {
    if (!result) return null;
    return {
      labels: ['Invested Amount', 'Estimated Returns'],
      datasets: [
        {
          data: [result.totalInvested, result.estimatedReturns],
          backgroundColor: ['#3b82f6', '#10b981'],
          borderWidth: 0,
        },
      ],
    };
  }, [result]);

  const lineChartData = useMemo(() => {
    if (!result) return null;
    return {
      labels: result.graphData.map((d) => `Year ${d.year}`),
      datasets: [
        {
          label: 'Total Invested',
          data: result.graphData.map((d) => d.invested),
          borderColor: '#3b82f6',
          backgroundColor: 'rgba(59, 130, 246, 0.1)',
          fill: true,
          tension: 0.4,
        },
        {
          label: 'Expected Value',
          data: result.graphData.map((d) => d.value),
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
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
        position: 'bottom' as const,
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
      title="SIP Calculator"
      description="Plan your investments with growth projections"
      calculatorId="sip"
      calculatorIcon="📈"
      result={result ? (
        <div className="space-y-6">
          <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white shadow-lg">
            <p className="text-emerald-100 text-sm mb-2">Total Value</p>
            <p className="text-4xl font-bold">₹{result.totalValue.toLocaleString('en-IN')}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <ResultCard label="Total Invested" value={`₹${result.totalInvested.toLocaleString('en-IN')}`} />
            <ResultCard label="Estimated Returns" value={`₹${result.estimatedReturns.toLocaleString('en-IN')}`} highlight />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-4 flex items-center gap-2">
                <PieChart className="w-4 h-4" />
                Investment Breakup
              </h3>
              <div className="h-48">
                {doughnutData && <Doughnut data={doughnutData} options={chartOptions} />}
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <h3 className="text-sm font-semibold text-slate-600 dark:text-slate-400 mb-4 flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                Wealth Growth
              </h3>
              <div className="h-48">
                {lineChartData && <Line data={lineChartData} options={lineChartOptions} />}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 border border-blue-200/50 dark:border-blue-700/50">
            <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-3">Investment Summary</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-slate-500 dark:text-slate-400">Monthly Investment</p>
                <p className="font-bold text-slate-800 dark:text-slate-200">₹{result.monthlyInvestment.toLocaleString('en-IN')}</p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Duration</p>
                <p className="font-bold text-slate-800 dark:text-slate-200">{result.years} Years</p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Expected Return</p>
                <p className="font-bold text-slate-800 dark:text-slate-200">{result.returnRate}% p.a.</p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Returns %</p>
                <p className="font-bold text-emerald-600 dark:text-emerald-400">
                  {((result.estimatedReturns / result.totalInvested) * 100).toFixed(1)}%
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : undefined}
      onCopy={handleCopy}
      onReset={() => {
        setMonthlyInvestment(10000);
        setYears(10);
        setReturnRate(12);
        setResult(null);
      }}
    >
      <div className="space-y-8">
        <SliderGroup
          label="Monthly Investment"
          value={monthlyInvestment}
          onChange={setMonthlyInvestment}
          min={500}
          max={100000}
          step={500}
          suffix=""
          help="Amount you plan to invest every month"
        />

        <SliderGroup
          label="Investment Duration"
          value={years}
          onChange={setYears}
          min={1}
          max={40}
          step={1}
          suffix=" years"
          help="How long you plan to invest"
        />

        <SliderGroup
          label="Expected Annual Return"
          value={returnRate}
          onChange={setReturnRate}
          min={5}
          max={30}
          step={0.5}
          suffix="%"
          help="Expected rate of return per annum"
        />

        <Button onClick={calculateSIP} fullWidth>
          <span className="flex items-center justify-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Calculate SIP
          </span>
        </Button>
      </div>
    </CalculatorLayout>
  );
}

export default SIPCalculatorPage;
