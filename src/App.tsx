import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import OffersSection from './components/OffersSection';
import SelectOptionSection from './components/SelectOptionSection';
import ConsultationsSection from './components/ConsultationsSection';
import CheckupSection from './components/CheckupSection';
import HealthAreasSection from './components/HealthAreasSection';
import AppSection from './components/AppSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={
            <>
              <Header />
              <main>
                <HeroSection />
                <OffersSection />
                <SelectOptionSection />
                <ConsultationsSection />
                <CheckupSection />
                <HealthAreasSection />
                <AppSection />
                <FinalCTASection />
              </main>
              <Footer />
            </>
          } />
          <Route path="/politica-de-privacidade" element={<PrivacyPolicy />} />
          <Route path="/termos-de-uso" element={<Terms />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;