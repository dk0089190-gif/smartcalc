import { Link } from 'react-router-dom';
import { Heart, Trash2, ChevronRight } from 'lucide-react';
import { useStorage } from '../context/StorageContext';
import { CALCULATORS } from '../lib/constants';

function FavoritesPage() {
  const { favorites, removeFavorite } = useStorage();

  const getCalculatorInfo = (type: string) => {
    return CALCULATORS.find((c) => c.id === type);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-slate-900/50 border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200/50 dark:border-slate-700/50 bg-gradient-to-r from-red-500/5 to-pink-500/5">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">
              <Heart className="w-6 h-6 text-red-500" />
              Favorite Calculators
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {favorites.length} favorite{favorites.length !== 1 ? 's' : ''} saved
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-200/50 dark:divide-slate-700/50">
          {favorites.length === 0 ? (
            <div className="p-12 text-center">
              <Heart className="w-12 h-12 mx-auto text-slate-300 dark:text-slate-600 mb-4" />
              <p className="text-slate-500 dark:text-slate-400">No favorites yet</p>
              <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
                Add calculators to your favorites for quick access
              </p>
              <Link
                to="/"
                className="inline-block mt-4 px-6 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition-shadow"
              >
                Browse Calculators
              </Link>
            </div>
          ) : (
            favorites.map((fav) => {
              const calc = getCalculatorInfo(fav.type);
              return calc ? (
                <div
                  key={fav.id}
                  className="flex items-center justify-between p-4 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group"
                >
                  <Link
                    to={calc.path}
                    className="flex items-center gap-4 flex-1"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500/10 to-pink-500/10 dark:from-red-500/20 dark:to-pink-500/20 flex items-center justify-center text-2xl">
                      {fav.icon}
                    </div>
                    <div>
                      <p className="font-medium text-slate-800 dark:text-slate-200">{fav.name}</p>
                      <p className="text-sm text-slate-500 dark:text-slate-400">{calc.description}</p>
                    </div>
                  </Link>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => removeFavorite(fav.id)}
                      className="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                      title="Remove from favorites"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    <Link
                      to={calc.path}
                      className="p-2 rounded-lg text-slate-400 hover:text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              ) : null;
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default FavoritesPage;
