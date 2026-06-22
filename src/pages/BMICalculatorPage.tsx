import { useState, useMemo } from 'react';
import { CalculatorLayout, InputGroup, SelectGroup, ResultCard, Button } from '../components/ui/CalculatorLayout';
import { useStorage } from '../context/StorageContext';
import { Activity, Heart } from 'lucide-react';

interface BMIResult {
  bmi: number;
  category: string;
  color: string;
  healthRisk: string;
  recommendation: string;
  idealWeightRange: {
    min: number;
    max: number;
  };
}

const HEIGHT_UNITS = [
  { value: 'cm', label: 'Centimeters' },
  { value: 'ft', label: 'Feet & Inches' },
];

const WEIGHT_UNITS = [
  { value: 'kg', label: 'Kilograms' },
  { value: 'lb', label: 'Pounds' },
];

function BMICalculatorPage() {
  const [heightUnit, setHeightUnit] = useState('cm');
  const [weightUnit, setWeightUnit] = useState('kg');
  const [height, setHeight] = useState('');
  const [heightFeet, setHeightFeet] = useState('');
  const [heightInches, setHeightInches] = useState('');
  const [weight, setWeight] = useState('');
  const [result, setResult] = useState<BMIResult | null>(null);
  const { addToHistory } = useStorage();

  const getHeightInCm = (): number => {
    if (heightUnit === 'cm') {
      return parseFloat(height) || 0;
    } else {
      const feet = parseFloat(heightFeet) || 0;
      const inches = parseFloat(heightInches) || 0;
      return (feet * 30.48) + (inches * 2.54);
    }
  };

  const getWeightInKg = (): number => {
    const w = parseFloat(weight) || 0;
    return weightUnit === 'lb' ? w * 0.453592 : w;
  };

  const calculateBMI = () => {
    const heightCm = getHeightInCm();
    const weightKg = getWeightInKg();

    if (!heightCm || !weightKg) return;

    const heightM = heightCm / 100;
    const bmi = weightKg / (heightM * heightM);

    let category: string;
    let color: string;
    let healthRisk: string;
    let recommendation: string;

    if (bmi < 18.5) {
      category = 'Underweight';
      color = 'text-blue-600 dark:text-blue-400';
      healthRisk = 'Low';
      recommendation = 'Consider consulting a nutritionist to develop a healthy weight gain plan. Focus on nutrient-dense foods and strength training exercises.';
    } else if (bmi >= 18.5 && bmi < 25) {
      category = 'Normal';
      color = 'text-green-600 dark:text-green-400';
      healthRisk = 'Minimal';
      recommendation = 'Great job! Maintain your healthy lifestyle with balanced nutrition and regular exercise.';
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Overweight';
      color = 'text-yellow-600 dark:text-yellow-400';
      healthRisk = 'Moderate';
      recommendation = 'Consider increasing physical activity and monitoring calorie intake. Small lifestyle changes can make a big difference.';
    } else {
      category = 'Obese';
      color = 'text-red-600 dark:text-red-400';
      healthRisk = 'High';
      recommendation = 'Consult with a healthcare provider. A combination of diet, exercise, and possibly medical intervention may be recommended.';
    }

    const idealWeightMin = 18.5 * heightM * heightM;
    const idealWeightMax = 24.9 * heightM * heightM;

    const bmiResult: BMIResult = {
      bmi: Math.round(bmi * 10) / 10,
      category,
      color,
      healthRisk,
      recommendation,
      idealWeightRange: {
        min: Math.round(idealWeightMin),
        max: Math.round(idealWeightMax),
      },
    };

    setResult(bmiResult);
    addToHistory({
      type: 'bmi',
      input: { height: heightCm, weight: weightKg },
      result: bmiResult,
    });
  };

  const formattedResult = useMemo(() => {
    if (!result) return '';
    return `BMI: ${result.bmi}\nCategory: ${result.category}\nHealth Risk: ${result.healthRisk}`;
  }, [result]);

  const handleCopy = () => {
    if (formattedResult) navigator.clipboard.writeText(formattedResult);
  };

  return (
    <CalculatorLayout
      title="BMI Calculator"
      description="Calculate your Body Mass Index and get health recommendations"
      calculatorId="bmi"
      calculatorIcon="⚖️"
      result={result ? (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ResultCard label="BMI" value={result.bmi} highlight />
            <ResultCard
              label="Category"
              value={
                <span className={result.color}>{result.category}</span>
              }
            />
            <ResultCard label="Health Risk" value={result.healthRisk} />
          </div>

          <div className="relative h-4 bg-gradient-to-r from-blue-400 via-green-400 via-yellow-400 to-red-400 rounded-full overflow-hidden">
            <div
              className="absolute top-0 w-3 h-4 bg-white dark:bg-slate-800 shadow-lg rounded-full border-2 border-slate-800 dark:border-slate-200"
              style={{
                left: `${Math.min(Math.max((result.bmi - 15) / 20, 0), 1) * 100}%`,
                transform: 'translateX(-50%)',
              }}
            />
          </div>
          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Underweight &lt;18.5</span>
            <span>Normal 18.5-24.9</span>
            <span>Overweight 25-29.9</span>
            <span>Obese 30+</span>
          </div>

          <div className="p-6 rounded-xl bg-gradient-to-r from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 border border-blue-200/50 dark:border-blue-700/50">
            <div className="flex items-center gap-3 mb-3">
              <Heart className="w-5 h-5 text-red-500" />
              <h3 className="font-semibold text-slate-800 dark:text-slate-200">Health Recommendation</h3>
            </div>
            <p className="text-slate-600 dark:text-slate-400">{result.recommendation}</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-700/50">
            <div className="flex items-center gap-3">
              <Activity className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Ideal Weight Range</p>
                <p className="font-bold text-slate-800 dark:text-slate-200">
                  {result.idealWeightRange.min} - {result.idealWeightRange.max} kg
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : undefined}
      onCopy={handleCopy}
      onReset={() => {
        setHeight('');
        setHeightFeet('');
        setHeightInches('');
        setWeight('');
        setResult(null);
      }}
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SelectGroup
            label="Height Unit"
            value={heightUnit}
            onChange={setHeightUnit}
            options={HEIGHT_UNITS}
          />
          <SelectGroup
            label="Weight Unit"
            value={weightUnit}
            onChange={setWeightUnit}
            options={WEIGHT_UNITS}
          />
        </div>

        {heightUnit === 'cm' ? (
          <InputGroup
            label="Height"
            type="number"
            value={height}
            onChange={setHeight}
            placeholder="Enter height"
            suffix="cm"
            min={50}
            max={300}
          />
        ) : (
          <div className="grid grid-cols-2 gap-4">
            <InputGroup
              label="Feet"
              type="number"
              value={heightFeet}
              onChange={setHeightFeet}
              placeholder="Feet"
              suffix="ft"
              min={1}
              max={10}
            />
            <InputGroup
              label="Inches"
              type="number"
              value={heightInches}
              onChange={setHeightInches}
              placeholder="Inches"
              suffix="in"
              min={0}
              max={11}
            />
          </div>
        )}

        <InputGroup
          label={`Weight (${weightUnit === 'kg' ? 'kg' : 'lbs'})`}
          type="number"
          value={weight}
          onChange={setWeight}
          placeholder={`Enter weight in ${weightUnit === 'kg' ? 'kilograms' : 'pounds'}`}
          suffix={weightUnit === 'kg' ? 'kg' : 'lb'}
          min={1}
          max={500}
        />

        <Button
          onClick={calculateBMI}
          fullWidth
          disabled={
            (heightUnit === 'cm' && !height) ||
            (heightUnit === 'ft' && (!heightFeet || heightInches === '')) ||
            !weight
          }
        >
          <span className="flex items-center justify-center gap-2">
            <Activity className="w-5 h-5" />
            Calculate BMI
          </span>
        </Button>
      </div>
    </CalculatorLayout>
  );
}

export default BMICalculatorPage;
