import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import CurrencyConverter from './components/CurrencyConverter';
import CurrencyList from './components/CurrencyList';
import Title from './components/ui/Title';

import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="app-container">

        <Title text="Selamat Datang di CurrenSync" />

        <div className="nav-bar">
          <Link className="nav-link" to="/converter">Converter</Link>
          <Link className="nav-link" to="/list">Live Rates</Link>
        </div>

        <Routes>
          <Route path="/converter" element={<CurrencyConverter />} />
          <Route path="/list" element={<CurrencyList />} />
          <Route
            path="*"
            element={<p className="not-found-text">404 Page Not Found</p>}
          />
        </Routes>

      </div>
    </Router>
  );
}

export default App;
