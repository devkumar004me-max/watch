import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Craftsmanship from './pages/Craftsmanship';
import Movement from './pages/Movement';
import Specs from './pages/Specs';
import Materials from './pages/Materials';
import Login from './pages/Login';
import Payment from './pages/Payment';
import ScrollToTop from './components/ScrollToTop';

const App: React.FC = () => {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/craftsmanship" element={<Craftsmanship />} />
        <Route path="/movement" element={<Movement />} />
        <Route path="/materials" element={<Materials />} />
        <Route path="/specs" element={<Specs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/reserve" element={<Payment />} />
        <Route path="/inquire" element={<Login />} />
      </Routes>
    </Router>
  );
};

export default App;
