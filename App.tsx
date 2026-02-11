import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Modal from './components/Modal';
import LeadCaptureWidget from './components/LeadCaptureWidget';
import { ModalProvider } from './context/ModalContext';
import HomePage from './pages/HomePage';
import TutorsPage from './pages/TutorsPage';
import AboutUsPage from './pages/AboutUsPage';
import TutoringJobsPage from './pages/TutoringJobsPage';
import ContactPage from './pages/ContactPage';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
};

const AppContent: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <div className="antialiased text-lta-charcoal bg-lta-white selection:bg-lta-green/30">
        <Navigation />
        
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tutors" element={<TutorsPage />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/tutoring-jobs" element={<TutoringJobsPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>

        <Footer />
        
        <Modal>
          <LeadCaptureWidget />
        </Modal>
      </div>
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <ModalProvider>
      <AppContent />
    </ModalProvider>
  );
};

export default App;
