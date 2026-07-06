import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';

// Layout
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Pages
import LandingPage from './pages/LandingPage';
import AdvisorPage from './pages/AdvisorPage';
import ResultsPage from './pages/ResultsPage';
import PlansPage from './pages/PlansPage';
import PlanDetailPage from './pages/PlanDetailPage';
import ProductivityPage from './pages/ProductivityPage';
import DashboardPage from './pages/DashboardPage';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-surface-950 text-slate-100 font-sans">
          {/* Global Navbar */}
          <Navbar />

          {/* Page Routing */}
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/advisor" element={<AdvisorPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="/plans" element={<PlansPage />} />
              <Route path="/plan/:id" element={<PlanDetailPage />} />
              <Route path="/productivity" element={<ProductivityPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>

          {/* Global Footer */}
          <Footer />
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
