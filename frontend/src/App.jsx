import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import FraudDetector from './pages/FraudDetector';
import BulkDetector from './pages/BulkDetector'; 

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/detect" element={<FraudDetector />} />
          <Route path="/bulk" element={<BulkDetector />} /> 
        </Routes>
      </div>
    </Router>
  );
}

export default App;