import { Shield, Lock, Eye, Database, UserCheck, AlertTriangle } from 'lucide-react';

function PrivacyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="px-8 py-12 text-center bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-transparent">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/25 mb-6">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">Privacy Policy</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">Last updated: January 2024</p>
        </div>

        <div className="px-8 py-12 prose dark:prose-invert max-w-none">
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                <Eye className="w-6 h-6 text-blue-500" />
                Information We Collect
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                calculatorHub is designed with privacy in mind. We collect minimal information to provide our services:
              </p>
              <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-400 list-disc list-inside">
                <li><strong>Calculation Data:</strong> All calculations are performed locally in your browser. We do not store your calculation inputs or results on our servers.</li>
                <li><strong>Usage Analytics:</strong> We may collect anonymous usage statistics to improve our services, such as which calculators are most popular.</li>
                <li><strong>Browser Data:</strong> Your preferences (like theme choice and favorites) are stored locally in your browser using localStorage.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                <Lock className="w-6 h-6 text-green-500" />
                How We Use Your Information
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Any information we collect is used solely to:
              </p>
              <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-400 list-disc list-inside">
                <li>Provide and maintain our calculator services</li>
                <li>Improve user experience based on anonymous usage patterns</li>
                <li>Display relevant advertisements to support our free service</li>
                <li>Communicate with you if you contact us directly</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                <Database className="w-6 h-6 text-purple-500" />
                Data Storage
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                Your calculation history and favorites are stored locally in your browser. This means:
              </p>
              <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-400 list-disc list-inside">
                <li>Your data never leaves your device</li>
                <li>Clearing browser data will remove your history and favorites</li>
                <li>We cannot access your stored data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-amber-500" />
                Third-Party Services
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                We use the following third-party services:
              </p>
              <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-400 list-disc list-inside">
                <li><strong>Google AdSense:</strong> For displaying advertisements. Google may use cookies to serve ads based on your prior visits to our website.</li>
                <li><strong>Exchange Rate API:</strong> For real-time currency conversion rates.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                <UserCheck className="w-6 h-6 text-cyan-500" />
                Your Rights
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                You have complete control over your data:
              </p>
              <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-400 list-disc list-inside">
                <li>Clear your browser data to remove all locally stored information</li>
                <li>Use private/incognito mode to prevent any local storage</li>
                <li>Disable JavaScript to prevent all data processing</li>
              </ul>
            </section>

            <section className="pt-8 border-t border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Contact Us</h2>
              <p className="text-slate-600 dark:text-slate-400">
                If you have any questions about this Privacy Policy, please contact us at{' '}
                <a href="mailto:dk0089190@gmail.com" className="text-blue-600 dark:text-blue-400 hover:underline">
                  dk0089190@gmail.com
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PrivacyPage;
