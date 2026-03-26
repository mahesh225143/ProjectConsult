import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import logo from '../../assets/varseedux-logo.png';

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path) => location.pathname === path ? 'nl on' : 'nl';

  return (
    <>
      <nav className="nav">
        <Link to="/" className="logo">
          <img src={logo} alt="V" style={{ width: '30px', height: '30px', borderRadius: '8px', objectFit: 'contain' }} />
          Varseedux
        </Link>
        
        {/* Desktop Nav */}
        <div className="nav-links desktop-only">
          <Link to="/" className={isActive('/')}>Home</Link>
          <Link to="/about" className={isActive('/about')}>About</Link>
          <Link to="/services" className={isActive('/services')}>Services</Link>
          <Link to="/test-preparation" className={isActive('/test-preparation')}>Test Prep</Link>
          <Link to="/career" className={isActive('/career')}>Career</Link>
          <Link to="/contact" className={isActive('/contact')}>Contact</Link>
        </div>

        <Link to="/contact" className="desktop-only">
          <button className="nav-btn">Book Consultation</button>
        </Link>

        {/* Mobile Toggle */}
        <button 
          className="mobile-only" 
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{ fontSize: '1.25rem', color: 'var(--blue)' }}
        >
          {mobileOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            style={{
              position: 'fixed',
              top: '60px', right: 0, bottom: 0, width: '80%',
              background: 'var(--white)',
              zIndex: 100,
              padding: '28px',
              display: 'flex', flexDirection: 'column', gap: '16px',
              borderLeft: '1px solid var(--border)'
            }}
          >
            <Link to="/" onClick={() => setMobileOpen(false)} className={isActive('/')}>Home</Link>
            <Link to="/about" onClick={() => setMobileOpen(false)} className={isActive('/about')}>About</Link>
            <Link to="/services" onClick={() => setMobileOpen(false)} className={isActive('/services')}>Services</Link>
            <Link to="/test-preparation" onClick={() => setMobileOpen(false)} className={isActive('/test-preparation')}>Test Prep</Link>
            <Link to="/career" onClick={() => setMobileOpen(false)} className={isActive('/career')}>Career</Link>
            <Link to="/contact" onClick={() => setMobileOpen(false)} className={isActive('/contact')}>Contact</Link>
            
            <Link to="/contact" onClick={() => setMobileOpen(false)} style={{ marginTop: '16px' }}>
              <button className="nav-btn" style={{ width: '100%' }}>Book Consultation</button>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .mobile-only { display: none; }
        @media(max-width: 900px) {
          .desktop-only { display: none !important; }
          .mobile-only { display: block; }
        }
      `}</style>
    </>
  );
};

export default Navbar;
