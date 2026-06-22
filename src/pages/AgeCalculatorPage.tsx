import { useState, useMemo } from 'react';
import { CalculatorLayout, InputGroup, ResultCard, Button } from '../components/ui/CalculatorLayout';
import { useStorage } from '../context/StorageContext';
import { Calendar, Cake, Clock3 } from 'lucide-react';

interface AgeResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  nextBirthday: {
    days: number;
    months: number;
    date: Date;
  };
  zodiac: string;
}

function AgeCalculatorPage() {
  const [birthDate, setBirthDate] = useState('');
  const [result, setResult] = useState<AgeResult | null>(null);
  const { addToHistory } = useStorage();

  const calculateAge = () => {
    if (!birthDate) return;

    const birth = new Date(birthDate);
    const today = new Date();

    if (birth > today) return;

    const years = today.getFullYear() - birth.getFullYear();
    const months = today.getMonth() - birth.getMonth();
    const days = today.getDate() - birth.getDate();

    let finalYears = years;
    let finalMonths = months;
    let finalDays = days;

    if (finalDays < 0) {
      finalMonths--;
      const prevMonth = new Date(today.getFullYear(), today.getMonth(), 0);
      finalDays += prevMonth.getDate();
    }

    if (finalMonths < 0) {
      finalYears--;
      finalMonths += 12;
    }

    const totalDays = Math.floor((today.getTime() - birth.getTime()) / (1000 * 60 * 60 * 24));

    const nextBirthday = new Date(today.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < today) {
      nextBirthday.setFullYear(today.getFullYear() + 1);
    }

    const daysUntilNext = Math.ceil(
      (nextBirthday.getTime() - today.getTime()) / (1000 * 60 * 60 * 24)
    );
    const monthsUntilNext = Math.floor(daysUntilNext / 30);

    const zodiacSigns = [
      { name: 'Capricorn', start: [1, 1], end: [1, 19] },
      { name: 'Aquarius', start: [1, 20], end: [2, 18] },
      { name: 'Pisces', start: [2, 19], end: [3, 20] },
      { name: 'Aries', start: [3, 21], end: [4, 19] },
      { name: 'Taurus', start: [4, 20], end: [5, 20] },
      { name: 'Gemini', start: [5, 21], end: [6, 20] },
      { name: 'Cancer', start: [6, 21], end: [7, 22] },
      { name: 'Leo', start: [7, 23], end: [8, 22] },
      { name: 'Virgo', start: [8, 23], end: [9, 22] },
      { name: 'Libra', start: [9, 23], end: [10, 22] },
      { name: 'Scorpio', start: [10, 23], end: [11, 21] },
      { name: 'Sagittarius', start: [11, 22], end: [12, 21] },
      { name: 'Capricorn', start: [12, 22], end: [12, 31] },
    ];

    const month = birth.getMonth() + 1;
    const day = birth.getDate();
    const zodiac = zodiacSigns.find((z) => {
      const [startMonth, startDay] = z.start;
      const [endMonth, endDay] = z.end;
      return (
        (month === startMonth && day >= startDay) ||
        (month === endMonth && day <= endDay)
      );
    })?.name || 'Capricorn';

    const ageResult: AgeResult = {
      years: finalYears,
      months: finalMonths,
      days: finalDays,
      totalDays,
      nextBirthday: {
        days: daysUntilNext,
        months: monthsUntilNext,
        date: nextBirthday,
      },
      zodiac,
    };

    setResult(ageResult);
    addToHistory({
      type: 'age',
      input: { birthDate },
      result: ageResult,
    });
  };

  const formattedResult = useMemo(() => {
    if (!result) return '';
    return `Age: ${result.years} years, ${result.months} months, ${result.days} days\nTotal Days: ${result.totalDays.toLocaleString()}\nZodiac: ${result.zodiac}`;
  }, [result]);

  const handleCopy = () => {
    if (formattedResult) navigator.clipboard.writeText(formattedResult);
  };

  const maxDate = new Date().toISOString().split('T')[0];

  return (
    <CalculatorLayout
      title="Age Calculator"
      description="Calculate your exact age in years, months, and days"
      calculatorId="age"
      calculatorIcon="🎂"
      result={result ? (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <ResultCard label="Years" value={result.years} highlight />
            <ResultCard label="Months" value={result.months} highlight />
            <ResultCard label="Days" value={result.days} highlight />
            <ResultCard label="Total Days" value={result.totalDays.toLocaleString()} />
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 border border-blue-200/50 dark:border-blue-700/50">
            <div className="flex items-center gap-3 mb-4">
              <Cake className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <h3 className="font-semibold text-slate-800 dark:text-slate-200">Next Birthday</h3>
            </div>
            <p className="text-slate-600 dark:text-slate-400">
              <span className="font-bold text-3xl text-blue-600 dark:text-blue-400">
                {result.nextBirthday.days}
              </span>{' '}
              days left
            </p>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              on {result.nextBirthday.date.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20 border border-purple-200/50 dark:border-purple-700/50">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✨</span>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Zodiac Sign</p>
                <p className="font-bold text-lg text-slate-800 dark:text-slate-200">
                  {result.zodiac}
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
            <Clock3 className="w-4 h-4" />
            <span>
              You've lived approximately{' '}
              <strong className="text-slate-700 dark:text-slate-300">
                {Math.floor(result.totalDays / 365)}
              </strong>{' '}
              years, or{' '}
              <strong className="text-slate-700 dark:text-slate-300">
                {Math.floor(result.totalDays * 24)}
              </strong>{' '}
              hours, or{' '}
              <strong className="text-slate-700 dark:text-slate-300">
                {Math.floor(result.totalDays * 24 * 60).toLocaleString()}
              </strong>{' '}
              minutes
            </span>
          </div>
        </div>
      ) : undefined}
      onCopy={handleCopy}
      onReset={() => {
        setBirthDate('');
        setResult(null);
      }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <InputGroup
            label="Date of Birth"
            type="date"
            value={birthDate}
            onChange={setBirthDate}
            max={maxDate}
            placeholder="Select your birth date"
          />
        </div>
      </div>

      <Button onClick={calculateAge} fullWidth disabled={!birthDate}>
        <span className="flex items-center justify-center gap-2">
          <Calendar className="w-5 h-5" />
          Calculate Age
        </span>
      </Button>
    </CalculatorLayout>
  );
}

export default AgeCalculatorPage;
