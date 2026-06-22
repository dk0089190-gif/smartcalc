import { Link } from 'react-router-dom';
import { Calculator, Users, Globe2, Star, Shield, Zap } from 'lucide-react';

function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="px-8 py-12 text-center bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-transparent">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/25 mb-6">
            <Calculator className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">About calculatorHub</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Your trusted all-in-one calculator platform for accurate financial, health, and everyday calculations.
          </p>
        </div>

        <div className="px-8 py-12 space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Our Mission</h2>
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              calculatorHub was created with a simple mission: to make complex calculations accessible to everyone.
              We believe that financial planning, health metrics, and everyday conversions should be easy, accurate,
              and free. Our platform brings together 8+ professional calculators designed to help you make informed
              decisions about your finances, health, and daily life.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-6">What We Offer</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-700/30 border border-slate-200/50 dark:border-slate-600/50">
                <Globe2 className="w-8 h-8 text-blue-500 mb-4" />
                <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Financial Tools</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  EMI Calculator, SIP Calculator, GST Calculator, and Currency Converter for all your financial needs.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-700/30 border border-slate-200/50 dark:border-slate-600/50">
                <Star className="w-8 h-8 text-cyan-500 mb-4" />
                <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Health & Wellness</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  BMI Calculator, Age Calculator with zodiac signs and birthday countdown.
                </p>
              </div>
              <div className="p-6 rounded-xl bg-slate-50 dark:bg-slate-700/30 border border-slate-200/50 dark:border-slate-600/50">
                <Zap className="w-8 h-8 text-amber-500 mb-4" />
                <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2">Everyday Tools</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Percentage Calculator and Unit Converter covering 10+ measurement categories.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Why Choose Us</h2>
            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200">Privacy First</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    All calculations are performed locally in your browser. We don't store your personal financial data.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-lg bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-4 h-4 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200">Lightning Fast</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Built with modern technologies for instant calculations and smooth user experience.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                  <Users className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-200">Free Forever</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    All calculators are completely free to use. No registration required.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="text-center pt-8 border-t border-slate-200 dark:border-slate-700">
            <p className="text-slate-600 dark:text-slate-400">
              Have questions or suggestions? Email us at{' '}
              <a href="mailto:dk0089190@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                dk0089190@gmail.com
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default AboutPage;
