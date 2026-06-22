import { Link } from 'react-router-dom';
import { Clock, Trash2, ChevronRight } from 'lucide-react';
import { useStorage } from '../context/StorageContext';
import { CALCULATORS } from '../lib/constants';

function HistoryPage() {
  const { history, clearHistory } = useStorage();

  const getCalculatorInfo = (type: string) => {
    return CALCULATORS.find((c) => c.id === type);
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200/50 dark:border-slate-700/50 bg-gradient-to-r from-blue-500/5 to-cyan-500/5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                <Clock className="w-6 h-6" />
                Calculation History
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {history.length} calculation{history.length !== 1 ? 's' : ''} in history
              </p>
            </div>
            {history.length > 0 && (
              <button
                onClick={clearHistory}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Clear All
              </button>
            )}
          </div>
        </div>

        <div className="divide-y divide-slate-200/50 dark:divide-slate-700/50">
          {history.length === 0 ? (
            <div className="p-12 text-center">
              <Clock className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
              <p className="text-slate-500 dark:text-slate-400">No calculations yet</p>
              <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
                Your calculation history will appear here
              </p>
            </div>
          ) : (
            history.map((item) => {
              const calc = getCalculatorInfo(item.type);
              return calc ? (
                <Link
                  key={item.id}
                  to={calc.path}
                  className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 flex items-center justify-center text-sm">
                      {calc.icon === 'Calendar' ? '📅' : calc.icon === 'Activity' ? '⚖️' : calc.icon === 'Receipt' ? '🧾' : calc.icon === 'Percent' ? '📊' : calc.icon === 'Landmark' ? '🏦' : calc.icon === 'TrendingUp' ? '📈' : calc.icon === 'DollarSign' ? '💱' : '📏'}
                    </div>
                    <div>
                      <p className="font-medium text-slate-800 dark:text-slate-200">{calc.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">
                        {formatDate(item.timestamp)}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </Link>
              ) : null;
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default HistoryPage;
