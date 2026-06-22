import { useState } from 'react';
import { HelpCircle, ChevronDown } from 'lucide-react';

const FAQ_DATA = [
  {
    category: 'General',
    questions: [
      {
        q: 'Is calculatorHub free to use?',
        a: 'Yes! All calculators on calculatorHub are completely free to use. No registration, no hidden fees, and no limits on usage.',
      },
      {
        q: 'Do I need to create an account?',
        a: 'No, you can use all calculators without creating an account. However, creating an account allows you to save your calculation history and favorites across devices.',
      },
      {
        q: 'Is my data private and secure?',
        a: 'Yes, all calculations are performed locally in your browser. We don\'t store your personal financial or health data on our servers. Your privacy is our priority.',
      },
    ],
  },
  {
    category: 'Financial Calculators',
    questions: [
      {
        q: 'How accurate are the EMI calculations?',
        a: 'Our EMI calculator uses the standard mathematical formula for EMI calculation. Results are accurate for planning purposes. However, actual EMI may vary slightly based on your lender\'s specific calculation method.',
      },
      {
        q: 'What is SIP and how does the SIP Calculator work?',
        a: 'SIP (Systematic Investment Plan) is a method of investing a fixed amount regularly in mutual funds. Our calculator shows projected returns based on your monthly investment, expected return rate, and investment duration.',
      },
      {
        q: 'Where do the currency exchange rates come from?',
        a: 'Currency exchange rates are fetched in real-time from reliable exchange rate APIs. Rates are updated frequently to ensure accuracy.',
      },
    ],
  },
  {
    category: 'Health Calculators',
    questions: [
      {
        q: 'What is BMI and how is it calculated?',
        a: 'BMI (Body Mass Index) is calculated by dividing your weight in kilograms by your height in meters squared. It\'s used as a general indicator of body fat but may not be accurate for all body types.',
      },
      {
        q: 'Is BMI an accurate measure of health?',
        a: 'BMI is a useful screening tool but not a diagnostic measure. It doesn\'t account for muscle mass, bone density, age, or ethnicity. For a complete health assessment, consult a healthcare professional.',
      },
    ],
  },
  {
    category: 'Technical',
    questions: [
      {
        q: 'Which browsers are supported?',
        a: 'calculatorHub works on all modern browsers including Chrome, Firefox, Safari, and Edge. We recommend using the latest version of your preferred browser for the best experience.',
      },
      {
        q: 'Can I use calculatorHub on my phone?',
        a: 'Yes! calculatorHub is fully responsive and works great on mobile phones and tablets. You can even add it to your home screen for quick access.',
      },
      {
        q: 'How can I suggest a new calculator?',
        a: 'We love hearing suggestions from our users! Please use our contact form to submit your ideas for new calculators or improvements to existing ones.',
      },
    ],
  },
];

function FAQPage() {
  const [openItems, setOpenItems] = useState<string[]>([]);

  const toggleItem = (id: string) => {
    setOpenItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl rounded-2xl shadow-xl border border-slate-200/50 dark:border-slate-700/50 overflow-hidden">
        <div className="px-8 py-12 text-center bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-transparent">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/25 mb-6">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-slate-800 dark:text-white mb-4">Frequently Asked Questions</h1>
          <p className="text-lg text-slate-600 dark:text-slate-400">
            Find answers to common questions about calculatorHub
          </p>
        </div>

        <div className="px-8 py-12">
          {FAQ_DATA.map((category) => (
            <div key={category.category} className="mb-12 last:mb-0">
              <h2 className="text-xl font-bold text-slate-800 dark:text-slate-200 mb-6">
                {category.category}
              </h2>
              <div className="space-y-4">
                {category.questions.map((item, index) => {
                  const itemId = `${category.category}-${index}`;
                  const isOpen = openItems.includes(itemId);
                  return (
                    <div
                      key={itemId}
                      className="rounded-xl border border-slate-200 dark:border-slate-600 overflow-hidden"
                    >
                      <button
                        onClick={() => toggleItem(itemId)}
                        className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                      >
                        <span className="font-medium text-slate-800 dark:text-slate-200 pr-4">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-6 pb-4">
                          <p className="text-slate-600 dark:text-slate-400">{item.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FAQPage;
