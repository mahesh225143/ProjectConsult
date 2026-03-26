import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import WhatsAppButton from './components/layout/WhatsAppButton';
import useScrollAnimation from './hooks/useScrollAnimation';

import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import TestPreparation from './pages/TestPreparation';
import Career from './pages/Career';
import Contact from './pages/Contact';

import USA from './pages/destinations/USA';
import UK from './pages/destinations/UK';
import Australia from './pages/destinations/Australia';
import Canada from './pages/destinations/Canada';
import Ireland from './pages/destinations/Ireland';
import NewZealand from './pages/destinations/NewZealand';

const ScrollHandler = () => {
  useScrollAnimation();
  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollHandler />
      <Toaster position="top-right" />
      <Navbar />
      <main style={{ minHeight: '100vh' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/test-preparation" element={<TestPreparation />} />
          <Route path="/career" element={<Career />} />
          <Route path="/contact" element={<Contact />} />
          
          <Route path="/destinations/usa" element={<USA />} />
          <Route path="/destinations/uk" element={<UK />} />
          <Route path="/destinations/australia" element={<Australia />} />
          <Route path="/destinations/canada" element={<Canada />} />
          <Route path="/destinations/ireland" element={<Ireland />} />
          <Route path="/destinations/new-zealand" element={<NewZealand />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
