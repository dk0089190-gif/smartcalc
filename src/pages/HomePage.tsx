import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  TrendingUp,
  Calendar,
  Activity,
  Receipt,
  Percent,
  Landmark,
  DollarSign,
  Ruler,
  Sparkles,
  Shield,
  Zap,
} from 'lucide-react';
import { CALCULATORS } from '../lib/constants';
import { useStorage } from '../context/StorageContext';

const FEATURES = [
  {
    icon: Zap,
    title: 'Fast & Accurate',
    description: 'Get precise calculations instantly',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your data stays on your device',
  },
  {
    icon: Sparkles,
    title: 'Modern UI',
    description: 'Beautiful glassmorphism design',
  },
];

const iconMap: Record<string, React.ReactNode> = {
  Calendar: <Calendar className="w-6 h-6" />,
  Activity: <Activity className="w-6 h-6" />,
  Receipt: <Receipt className="w-6 h-6" />,
  Percent: <Percent className="w-6 h-6" />,
  Landmark: <Landmark className="w-6 h-6" />,
  TrendingUp: <TrendingUp className="w-6 h-6" />,
  DollarSign: <DollarSign className="w-6 h-6" />,
  Ruler: <Ruler className="w-6 h-6" />,
};

function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { history, favorites } = useStorage();

  const filteredCalculators = CALCULATORS.filter(
    (calc) =>
      calc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      calc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      calc.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = [...new Set(CALCULATORS.map((c) => c.category))];

  return (
    <div className="min-h-screen">
      {/* Ad Banner */}
      <div className="bg-slate-100/80 dark:bg-slate-800/50 py-3">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-500 dark:text-slate-400">
          Header Ad Banner - 728x90
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-transparent" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Your all-in-one calculation toolkit</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="text-slate-900 dark:text-white">Smart </span>
            <span className="bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Calculations
            </span>
            <br />
            <span className="text-slate-900 dark:text-white">Made Simple</span>
          </h1>

          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
            Access 8+ professional calculators for finance, health, conversions, and more.
            Fast, accurate, and beautifully designed.
          </p>

          {/* Search Bar */}
          <div className="max-w-xl mx-auto">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-lg opacity-25 group-hover:opacity-40 transition-opacity" />
              <div className="relative flex items-center bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700">
                <Search className="absolute left-5 w-5 h-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search calculators..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full px-14 py-4 rounded-2xl bg-transparent text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none"
                />
                <button className="absolute right-2 p-2 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:shadow-lg transition-shadow">
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16 max-w-4xl mx-auto">
            {FEATURES.map((feature) => (
              <div
                key={feature.title}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/50 dark:bg-slate-800/50 backdrop-blur border border-slate-200/50 dark:border-slate-700/50"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <feature.icon className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200">{feature.title}</h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Favorites */}
      {favorites.length > 0 && (
        <section className="py-8 bg-gradient-to-r from-red-50 to-pink-50 dark:from-red-900/10 dark:to-pink-900/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <span className="text-red-500">❤️</span> Your Favorites
              </h2>
              <Link
                to="/favorites"
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {favorites.slice(0, 4).map((fav) => {
                const calc = CALCULATORS.find((c) => c.id === fav.type);
                if (!calc) return null;
                return (
                  <Link
                    key={fav.id}
                    to={calc.path}
                    className="flex-shrink-0 w-48 p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-red-500/10 to-pink-500/10 dark:from-red-500/20 dark:to-pink-500/20 flex items-center justify-center mb-3">
                      <span className="text-xl">{fav.icon}</span>
                    </div>
                    <h3 className="font-medium text-slate-800 dark:text-slate-200">{fav.name}</h3>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Calculator Cards */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {searchQuery ? (
            <>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-8">
                Search Results for "{searchQuery}"
              </h2>
              {filteredCalculators.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-slate-500 dark:text-slate-400">No calculators found. Try a different search term.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredCalculators.map((calc) => (
                    <Link
                      key={calc.id}
                      to={calc.path}
                      className="group p-6 rounded-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all hover:-translate-y-1"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                        {iconMap[calc.icon] || <Activity className="w-6 h-6" />}
                      </div>
                      <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {calc.name}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                        {calc.description}
                      </p>
                      <div className="mt-4 flex items-center text-sm text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        Open Calculator
                        <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </>
          ) : (
            categories.map((category) => (
              <div key={category} className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                    {category}
                  </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {CALCULATORS.filter((c) => c.category === category).map((calc) => (
                    <Link
                      key={calc.id}
                      to={calc.path}
                      className="group p-6 rounded-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur border border-slate-200/50 dark:border-slate-700/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all hover:-translate-y-1"
                    >
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/10 to-cyan-500/10 dark:from-blue-500/20 dark:to-cyan-500/20 flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform">
                        {iconMap[calc.icon] || <Activity className="w-6 h-6" />}
                      </div>
                      <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {calc.name}
                      </h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                        {calc.description}
                      </p>
                      <div className="mt-4 flex items-center text-sm text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                        Open Calculator
                        <ArrowRight className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Recent History */}
      {history.length > 0 && (
        <section className="py-8 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 flex items-center gap-2">
                <span>🕐</span> Recent Calculations
              </h2>
              <Link
                to="/history"
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                View all <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {history.slice(0, 4).map((item) => {
                const calc = CALCULATORS.find((c) => c.id === item.type);
                if (!calc) return null;
                return (
                  <div
                    key={item.id}
                    className="flex-shrink-0 w-48 p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700"
                  >
                    <p className="text-xs text-slate-400 mb-1">
                      {new Date(item.timestamp).toLocaleDateString()}
                    </p>
                    <p className="font-medium text-slate-800 dark:text-slate-200 text-sm truncate">
                      {calc.name}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-cyan-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Calculate Smarter?
          </h2>
          <p className="text-blue-100 mb-8">
            Explore our comprehensive suite of calculators designed to make your life easier.
          </p>
          <Link
            to="/emi-calculator"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:shadow-xl transition-shadow"
          >
            Get Started Free
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
