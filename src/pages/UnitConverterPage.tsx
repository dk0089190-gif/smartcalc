import { useState, useMemo } from 'react';
import { CalculatorLayout, InputGroup, SelectGroup, Button } from '../components/ui/CalculatorLayout';
import { useStorage } from '../context/StorageContext';
import { Ruler, ArrowUpDown, Thermometer, Droplet, Zap, Clock, Gauge, HardDrive } from 'lucide-react';
import { UNIT_CATEGORIES } from '../lib/constants';

type UnitCategory = keyof typeof UNIT_CATEGORIES;

interface UnitInfo {
  name: string;
  symbol: string;
}

interface ConversionResult {
  value: number;
  fromUnit: string;
  toUnit: string;
  result: number;
  category: string;
}

const CATEGORY_ICONS: Record<UnitCategory, React.ReactNode> = {
  length: <Ruler className="w-5 h-5" />,
  weight: <Droplet className="w-5 h-5" />,
  temperature: <Thermometer className="w-5 h-5" />,
  area: <Ruler className="w-5 h-5" />,
  volume: <Droplet className="w-5 h-5" />,
  speed: <Gauge className="w-5 h-5" />,
  time: <Clock className="w-5 h-5" />,
  pressure: <Gauge className="w-5 h-5" />,
  energy: <Zap className="w-5 h-5" />,
  data: <HardDrive className="w-5 h-5" />,
};

function UnitConverterPage() {
  const [category, setCategory] = useState<UnitCategory>('length');
  const [value, setValue] = useState('');
  const [fromUnit, setFromUnit] = useState('');
  const [toUnit, setToUnit] = useState('');
  const [result, setResult] = useState<ConversionResult | null>(null);
  const { addToHistory } = useStorage();

  const categoryData = UNIT_CATEGORIES[category];
  const units = categoryData.units as Record<string, UnitInfo>;
  const unitKeys = Object.keys(units);

  useMemo(() => {
    if (unitKeys.length > 0) {
      setFromUnit(unitKeys[0]);
      setToUnit(unitKeys[1] || unitKeys[0]);
    }
  }, [category, unitKeys.length]);

  const convertTemperature = (val: number, from: string, to: string): number => {
    let celsius: number;
    switch (from) {
      case 'celsius':
        celsius = val;
        break;
      case 'fahrenheit':
        celsius = (val - 32) * 5 / 9;
        break;
      case 'kelvin':
        celsius = val - 273.15;
        break;
      default:
        celsius = val;
    }

    let convertedResult: number;
    switch (to) {
      case 'celsius':
        convertedResult = celsius;
        break;
      case 'fahrenheit':
        convertedResult = celsius * 9 / 5 + 32;
        break;
      case 'kelvin':
        convertedResult = celsius + 273.15;
        break;
      default:
        convertedResult = celsius;
    }
    return convertedResult;
  };

  const calculateConversion = () => {
    const inputValue = parseFloat(value);
    if (!inputValue || !fromUnit || !toUnit) return;

    let convertedValue: number;

    if (category === 'temperature') {
      convertedValue = convertTemperature(inputValue, fromUnit, toUnit);
    } else {
      const catData = UNIT_CATEGORIES[category] as { conversions: Record<string, number> };
      const conversions = catData.conversions;
      const baseValue = inputValue * conversions[fromUnit];
      convertedValue = baseValue / conversions[toUnit];
    }

    const conversionResult: ConversionResult = {
      value: inputValue,
      fromUnit,
      toUnit,
      result: Math.round(convertedValue * 1000000) / 1000000,
      category: categoryData.name,
    };

    setResult(conversionResult);
    addToHistory({
      type: 'unit',
      input: { category, value: inputValue, fromUnit, toUnit },
      result: conversionResult,
    });
  };

  const swapUnits = () => {
    const temp = fromUnit;
    setFromUnit(toUnit);
    setToUnit(temp);
  };

  const getUnitSymbol = (unitKey: string) => {
    return units[unitKey]?.symbol || unitKey;
  };

  const getUnitName = (unitKey: string) => {
    return units[unitKey]?.name || unitKey;
  };

  const formatNumber = (num: number) => {
    if (Math.abs(num) >= 1000000) {
      return num.toExponential(4);
    } else if (Math.abs(num) >= 100) {
      return num.toLocaleString('en-US', { maximumFractionDigits: 2 });
    } else if (Math.abs(num) >= 1) {
      return num.toLocaleString('en-US', { maximumFractionDigits: 4 });
    } else {
      return num.toLocaleString('en-US', { maximumFractionDigits: 6 });
    }
  };

  const categoryKeys = Object.keys(UNIT_CATEGORIES) as UnitCategory[];

  return (
    <CalculatorLayout
      title="Unit Converter"
      description="Convert between different units of measurement"
      calculatorId="unit"
      calculatorIcon="📏"
      result={result ? (
        <div className="space-y-6">
          <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg">
            <p className="text-blue-100 text-sm mb-2">
              {formatNumber(result.value)} {getUnitSymbol(result.fromUnit)}
            </p>
            <p className="text-3xl font-bold">
              {formatNumber(result.result)} {getUnitSymbol(result.toUnit)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200/50 dark:border-blue-700/50">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{getUnitName(result.fromUnit)}</p>
              <p className="font-bold text-xl text-slate-800 dark:text-slate-200">
                {formatNumber(result.value)}
              </p>
              <p className="text-sm text-blue-600 dark:text-blue-400">{getUnitSymbol(result.fromUnit)}</p>
            </div>
            <div className="p-4 rounded-xl bg-cyan-50 dark:bg-cyan-900/20 border border-cyan-200/50 dark:border-cyan-700/50">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">{getUnitName(result.toUnit)}</p>
              <p className="font-bold text-xl text-slate-800 dark:text-slate-200">
                {formatNumber(result.result)}
              </p>
              <p className="text-sm text-cyan-600 dark:text-cyan-400">{getUnitSymbol(result.toUnit)}</p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-700/50">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">Conversion Formula</p>
            <p className="font-mono text-slate-800 dark:text-slate-200 text-sm">
              1 {getUnitSymbol(result.fromUnit)} = {category === 'temperature'
                ? 'special conversion'
                : (() => {
                    const catData = UNIT_CATEGORIES[category] as { conversions: Record<string, number> };
                    return (catData.conversions[fromUnit] / catData.conversions[toUnit]).toFixed(6);
                  })()
              } {getUnitSymbol(result.toUnit)}
            </p>
          </div>
        </div>
      ) : undefined}
      onReset={() => {
        setValue('');
        setResult(null);
      }}
    >
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Category
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {categoryKeys.slice(0, 5).map((key) => (
              <button
                key={key}
                onClick={() => setCategory(key)}
                className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${
                  category === key
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                    : 'border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-blue-300'
                }`}
              >
                {CATEGORY_ICONS[key]}
                <span className="text-xs font-medium">{UNIT_CATEGORIES[key].name}</span>
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 mt-2">
            {categoryKeys.slice(5).map((key) => (
              <button
                key={key}
                onClick={() => setCategory(key)}
                className={`p-3 rounded-xl border-2 flex flex-col items-center gap-1 transition-all ${
                  category === key
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                    : 'border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-400 hover:border-blue-300'
                }`}
              >
                {CATEGORY_ICONS[key]}
                <span className="text-xs font-medium">{UNIT_CATEGORIES[key].name}</span>
              </button>
            ))}
          </div>
        </div>

        <InputGroup
          label="Value"
          type="number"
          value={value}
          onChange={setValue}
          placeholder="Enter value"
          min={category === 'temperature' ? undefined : 0}
        />

        <div className="space-y-4">
          <SelectGroup
            label="From Unit"
            value={fromUnit}
            onChange={setFromUnit}
            options={unitKeys.map((key) => ({
              value: key,
              label: `${units[key].name} (${units[key].symbol})`,
            }))}
          />

          <div className="flex justify-center">
            <button
              onClick={swapUnits}
              className="p-3 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-500 hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
              title="Swap units"
            >
              <ArrowUpDown className="w-5 h-5" />
            </button>
          </div>

          <SelectGroup
            label="To Unit"
            value={toUnit}
            onChange={setToUnit}
            options={unitKeys.map((key) => ({
              value: key,
              label: `${units[key].name} (${units[key].symbol})`,
            }))}
          />
        </div>

        <Button onClick={calculateConversion} fullWidth disabled={!value || !fromUnit || !toUnit}>
          <span className="flex items-center justify-center gap-2">
            <Ruler className="w-5 h-5" />
            Convert
          </span>
        </Button>
      </div>
    </CalculatorLayout>
  );
}

export default UnitConverterPage;
