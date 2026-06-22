import { ReactNode } from 'react';
import { Copy, Share2, Download, Printer, Heart, HeartOff, RotateCcw } from 'lucide-react';
import { useStorage } from '../../context/StorageContext';

interface CalculatorLayoutProps {
  title: string;
  description: string;
  children: ReactNode;
  result?: ReactNode;
  onCopy?: () => void;
  onShare?: () => void;
  onDownload?: () => void;
  onPrint?: () => void;
  onReset?: () => void;
  calculatorId: string;
  calculatorIcon: string;
  hideActions?: boolean;
}

export function CalculatorLayout({
  title,
  description,
  children,
  result,
  onCopy,
  onShare,
  onDownload,
  onPrint,
  onReset,
  calculatorId,
  calculatorIcon,
  hideActions,
}: CalculatorLayoutProps) {
  const { favorites, addFavorite, removeFavorite, isFavorite } = useStorage();
  const favoriteId = favorites.find((f) => f.type === calculatorId)?.id;
  const isFav = isFavorite(calculatorId);

  const toggleFavorite = () => {
    if (isFav && favoriteId) {
      removeFavorite(favoriteId);
    } else {
      addFavorite({ type: calculatorId, name: title, icon: calculatorIcon });
    }
  };

  const handleCopy = () => {
    if (onCopy) onCopy();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <div className="bg-slate-100/80 dark:bg-slate-800/50 rounded-xl p-4 text-center text-sm text-slate-500 dark:text-slate-400">
              Sidebar Ad Space<br />300x250
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200/50 dark:border-slate-700/50 bg-gradient-to-r from-blue-500/5 to-cyan-500/5">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{title}</h1>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{description}</p>
                </div>
                <button
                  onClick={toggleFavorite}
                  className={`p-2 rounded-lg transition-colors ${
                    isFav
                      ? 'text-red-500 bg-red-50 dark:bg-red-900/20'
                      : 'text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'
                  }`}
                  title={isFav ? 'Remove from favorites' : 'Add to favorites'}
                >
                  {isFav ? <Heart className="w-5 h-5 fill-current" /> : <HeartOff className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">{children}</div>

            {result && !hideActions && (
              <div className="px-6 py-4 border-t border-slate-200/50 dark:border-slate-700/50 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-slate-800 dark:text-slate-200">Results</h2>
                  <div className="flex items-center gap-2">
                    {onReset && (
                      <button
                        onClick={onReset}
                        className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                        title="Reset"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    )}
                    {onCopy && (
                      <button
                        onClick={handleCopy}
                        className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                        title="Copy"
                      >
                        <Copy className="w-4 h-4" />
                      </button>
                    )}
                    {onShare && (
                      <button
                        onClick={onShare}
                        className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                        title="Share"
                      >
                        <Share2 className="w-4 h-4" />
                      </button>
                    )}
                    {onDownload && (
                      <button
                        onClick={onDownload}
                        className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                        title="Download"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                    )}
                    {onPrint && (
                      <button
                        onClick={handlePrint}
                        className="p-2 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
                        title="Print"
                      >
                        <Printer className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
                {result}
              </div>
            )}
          </div>

          <div className="bg-slate-100/80 dark:bg-slate-800/50 rounded-xl p-4 text-center text-sm text-slate-500 dark:text-slate-400">
            In-content Ad Space - Responsive
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="sticky top-24 space-y-4">
            <div className="bg-slate-100/80 dark:bg-slate-800/50 rounded-xl p-4 text-center text-sm text-slate-500 dark:text-slate-400">
              Sidebar Ad Space<br />300x250
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function InputGroup({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
  min,
  max,
  step,
  suffix,
  help,
  disabled,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  min?: number | string;
  max?: number | string;
  step?: number;
  suffix?: string;
  help?: string;
  disabled?: boolean;
}) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          min={min}
          max={max}
          step={step}
          disabled={disabled}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
        />
        {suffix && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-slate-400">
            {suffix}
          </span>
        )}
      </div>
      {help && <p className="text-xs text-slate-500 dark:text-slate-400">{help}</p>}
    </div>
  );
}

export function SelectGroup({
  label,
  value,
  onChange,
  options,
  help,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  help?: string;
}) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow cursor-pointer"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {help && <p className="text-xs text-slate-500 dark:text-slate-400">{help}</p>}
    </div>
  );
}

export function ResultCard({
  label,
  value,
  highlight,
}: {
  label: string;
  value: ReactNode;
  highlight?: boolean;
}) {
  return (
    <div
      className={`p-4 rounded-xl ${
        highlight
          ? 'bg-gradient-to-br from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25'
          : 'bg-slate-100 dark:bg-slate-700/50'
      }`}
    >
      <p className={`text-sm ${highlight ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
        {label}
      </p>
      <p className={`text-xl font-bold ${highlight ? 'text-white' : 'text-slate-800 dark:text-slate-200'}`}>
        {value}
      </p>
    </div>
  );
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  className = '',
  disabled,
  fullWidth,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  disabled?: boolean;
  fullWidth?: boolean;
}) {
  const baseClasses =
    'px-6 py-3 rounded-xl font-medium transition-all transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none';
  const variantClasses = {
    primary:
      'bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40',
    secondary:
      'bg-slate-100 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600',
    outline:
      'border-2 border-blue-500 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} ${variantClasses[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {children}
    </button>
  );
}
