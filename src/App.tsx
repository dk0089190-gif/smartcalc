import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { StorageProvider } from './context/StorageContext';
import Layout from './components/layout/Layout';
import HomePage from './pages/HomePage';
import AgeCalculatorPage from './pages/AgeCalculatorPage';
import BMICalculatorPage from './pages/BMICalculatorPage';
import GSTCalculatorPage from './pages/GSTCalculatorPage';
import PercentageCalculatorPage from './pages/PercentageCalculatorPage';
import EMICalculatorPage from './pages/EMICalculatorPage';
import SIPCalculatorPage from './pages/SIPCalculatorPage';
import CurrencyConverterPage from './pages/CurrencyConverterPage';
import UnitConverterPage from './pages/UnitConverterPage';
import HistoryPage from './pages/HistoryPage';
import FavoritesPage from './pages/FavoritesPage';
import AboutPage from './pages/legal/AboutPage';
import ContactPage from './pages/legal/ContactPage';
import FAQPage from './pages/legal/FAQPage';
import PrivacyPage from './pages/legal/PrivacyPage';
import TermsPage from './pages/legal/TermsPage';

function App() {
  return (
    <ThemeProvider>
      <StorageProvider>
        <Router>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route path="age-calculator" element={<AgeCalculatorPage />} />
              <Route path="bmi-calculator" element={<BMICalculatorPage />} />
              <Route path="gst-calculator" element={<GSTCalculatorPage />} />
              <Route path="percentage-calculator" element={<PercentageCalculatorPage />} />
              <Route path="emi-calculator" element={<EMICalculatorPage />} />
              <Route path="sip-calculator" element={<SIPCalculatorPage />} />
              <Route path="currency-converter" element={<CurrencyConverterPage />} />
              <Route path="unit-converter" element={<UnitConverterPage />} />
              <Route path="history" element={<HistoryPage />} />
              <Route path="favorites" element={<FavoritesPage />} />
              <Route path="about" element={<AboutPage />} />
              <Route path="contact" element={<ContactPage />} />
              <Route path="faq" element={<FAQPage />} />
              <Route path="privacy" element={<PrivacyPage />} />
              <Route path="terms" element={<TermsPage />} />
            </Route>
          </Routes>
        </Router>
      </StorageProvider>
    </ThemeProvider>
  );
}

export default App;
