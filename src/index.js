
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './index.css';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Guides from './pages/Guides';
import BuildSetup from './pages/BuildSetup';
import Reviews from './pages/Reviews';
import SubmitDevice from './pages/SubmitDevice';
import Blog from './pages/Blog';
import AboutContact from './pages/AboutContact';

function App() {
  return (
    <Router>
      <div className="bg-gray-100 min-h-screen">
        <nav className="bg-purple-700 text-white p-4 flex gap-4">
          <Link to="/">Home</Link>
          <Link to="/catalog">Catalog</Link>
          <Link to="/guides">Guides</Link>
          <Link to="/build-setup">Build Setup</Link>
          <Link to="/reviews">Reviews</Link>
          <Link to="/submit-device">Submit Device</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/about-contact">About/Contact</Link>
        </nav>
        <div className="p-4">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/guides" element={<Guides />} />
            <Route path="/build-setup" element={<BuildSetup />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/submit-device" element={<SubmitDevice />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/about-contact" element={<AboutContact />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
