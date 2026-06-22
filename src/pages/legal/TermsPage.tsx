import { FileText, Scale, AlertCircle, CheckCircle, Ban } from 'lucide-react';

function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="px-8 py-12 text-center bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-transparent">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/25 mb-6">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">Terms & Conditions</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">Last updated: January 2024</p>
        </div>

        <div className="px-8 py-12">
          <div className="space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                <Scale className="w-6 h-6 text-blue-500" />
                Acceptance of Terms
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                By accessing and using calculatorHub, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these terms, please do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                <CheckCircle className="w-6 h-6 text-green-500" />
                Use License
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                calculatorHub is provided for personal, non-commercial use. You are granted a limited, non-exclusive, non-transferable license to access and use the calculators for their intended purposes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                <AlertCircle className="w-6 h-6 text-amber-500" />
                Disclaimer
              </h2>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                The calculators and information provided by calculatorHub are for informational and educational purposes only. They are not intended to be and should not be used as:
              </p>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400 list-disc list-inside">
                <li>Professional financial advice</li>
                <li>Medical diagnosis or health assessment</li>
                <li>Legal guidance</li>
                <li>A substitute for professional consultation</li>
              </ul>
              <p className="text-slate-600 dark:text-slate-400 mt-4">
                Always consult with qualified professionals (financial advisors, doctors, etc.) for important decisions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center gap-2">
                <Ban className="w-6 h-6 text-red-500" />
                Restrictions
              </h2>
              <p className="text-slate-600 dark:text-slate-400">
                You agree not to:
              </p>
              <ul className="mt-4 space-y-2 text-slate-600 dark:text-slate-400 list-disc list-inside">
                <li>Copy, modify, or distribute any part of the service</li>
                <li>Use the service for any unlawful purpose</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with or disrupt the service</li>
                <li>Remove any copyright or proprietary notices</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Limitation of Liability</h2>
              <p className="text-slate-600 dark:text-slate-400">
                calculatorHub and its creators shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service. We make no warranties, express or implied, regarding the accuracy, completeness, or usefulness of any information provided.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Accuracy of Information</h2>
              <p className="text-slate-600 dark:text-slate-400">
                While we strive for accuracy, we make no guarantees about the completeness, reliability, or accuracy of any calculations or information on our site. Use at your own risk.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Modifications</h2>
              <p className="text-slate-600 dark:text-slate-400">
                We reserve the right to modify these terms at any time. Continued use of the service after changes constitutes acceptance of those changes.
              </p>
            </section>

            <section className="pt-8 border-t border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-4">Questions?</h2>
              <p className="text-slate-600 dark:text-slate-400">
                If you have any questions about these Terms & Conditions, please contact us at{' '}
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

export default TermsPage;
