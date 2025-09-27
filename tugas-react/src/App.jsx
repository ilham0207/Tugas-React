// src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Team from './pages/Team';
import Contact from './pages/Contact';

function App() {
  return (
    <div>
      {/* Navbar tampil di semua halaman */}
      <Navbar />

      {/* Routing halaman */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/team" element={<Team />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* Footer */}
      <footer className="bg-primary text-white text-center py-3 mt-4">
        <p className="mb-0">
          &copy; {new Date().getFullYear()} MyCompany. All rights reserved.
        </p>
      </footer>
    </div>
  );
}

export default App;
