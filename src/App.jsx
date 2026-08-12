import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useWindowWidth } from './hooks/useWindowWidth'; 

import TopSection from './components/TopSection';
import AboutBrand from './components/AboutBrand';
import BrandElement from './components/BrandElement';
import Pricing from './components/Pricing';
import Portfolio from './components/Portfolio';
import GuidelineBonus from './components/GuidelineBonus';
import ContactForm from './components/ContactForm';
import Workflow from './components/Workflow';
import Policy from './components/Policy';
import Comparison from './components/Comparison';
import Guarantees from './components/Guarantees';
import Footer from './components/Footer';
import ComparisonTablet from './components/ComparisonTablet';
import './App.css';

const LandingPage = () => {
  const width = useWindowWidth();

  return (
    <main className="app">
      <TopSection />
      <AboutBrand />
      <BrandElement />
      <Pricing />
      <Portfolio />
      <GuidelineBonus />
      <ContactForm />
      <Workflow />

      {width > 992 ? (
        <Comparison />
      ) : (
        width > 768 && <ComparisonTablet />
      )}

      {width > 768 && <Guarantees />}
      
      <Footer />
    </main>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/policy" element={<Policy />} />
      </Routes>
    </Router>
  );
}

export default App;