import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import LegalModal from './components/LegalModal';
import SettingsModal from './components/SettingsModal';
import HomePage from './pages/HomePage';
import ToolsPage from './pages/ToolsPage';
import AboutPage from './pages/AboutPage';

const App: React.FC = () => {
  const [showLegalModal, setShowLegalModal] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  useEffect(() => {
    const hasAccepted = localStorage.getItem('arsienk_legal_accepted');
    if (hasAccepted !== 'true') {
      setShowLegalModal(true);
    }
  }, []);

  const handleAcceptLegal = () => {
    localStorage.setItem('arsienk_legal_accepted', 'true');
    setShowLegalModal(false);
  };

  return (
    <HashRouter>
      <div className="flex flex-col min-h-screen bg-secondary-50 dark:bg-secondary-950 font-sans">
        {showLegalModal && <LegalModal onAccept={handleAcceptLegal} />}
        {isSettingsModalOpen && <SettingsModal onClose={() => setIsSettingsModalOpen(false)} />}
        <Header onSettingsClick={() => setIsSettingsModalOpen(true)} />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tools" element={<ToolsPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;