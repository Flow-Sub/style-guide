import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import DesignSystem from './pages/DesignSystem';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      {/* 
         Removed min-h-screen and overflow constraints here to let 
         the DesignSystem page handle its own specific full-screen scroll behavior.
      */}
      <div className="font-sans selection:bg-pgi-gold selection:text-white">
        <Routes>
          <Route path="/" element={<DesignSystem />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;