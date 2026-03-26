import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/varseedux-logo.png';

const Footer = () => {
  return (
    <>
      <footer className="footer">
        <div className="footer-in">
          <div className="footer-grid">
            <div>
              <div className="f-logo">
                <img src={logo} alt="V" style={{ width: '30px', height: '30px', borderRadius: '8px', objectFit: 'contain', marginRight: '8px' }} />
                Varseedux
              </div>
              <p className="f-about">
                Empowering students to achieve their full potential through expert global education guidance. Trusted by students across 6 countries.
              </p>
              <div style={{ display:'flex', gap:'8px', marginTop:'16px' }}>
                <a href="https://www.instagram.com/varseedux/" target="_blank" rel="noopener noreferrer" className="soc">📷</a>
                <a href="https://www.facebook.com/profile.php?id=61555925498374" target="_blank" rel="noopener noreferrer" className="soc">👥</a>
                <a href="http://wa.me/+919966406405" target="_blank" rel="noopener noreferrer" className="soc">💬</a>
              </div>
            </div>
            
            <div>
              <div className="f-head">Quick Links</div>
              <Link to="/about" className="f-link">About Us</Link>
              <Link to="/services" className="f-link">Services</Link>
              <Link to="/test-preparation" className="f-link">Test Preparation</Link>
              <Link to="/career" className="f-link">Career</Link>
              <Link to="/contact" className="f-link">Contact</Link>
            </div>
            
            <div>
              <div className="f-head">Destinations</div>
              <Link to="/destinations/usa" className="f-link">🇺🇸 United States</Link>
              <Link to="/destinations/uk" className="f-link">🇬🇧 United Kingdom</Link>
              <Link to="/destinations/australia" className="f-link">🇦🇺 Australia</Link>
              <Link to="/destinations/canada" className="f-link">🇨🇦 Canada</Link>
              <Link to="/destinations/ireland" className="f-link">🇮🇪 Ireland</Link>
              <Link to="/destinations/new-zealand" className="f-link">🇳🇿 New Zealand</Link>
            </div>
            
            <div>
              <div className="f-head">Contact</div>
              <span className="f-link">📍 Hyderabad, India</span>
              <a href="mailto:info@varseedux.com" className="f-link">📧 info@varseedux.com</a>
              <a href="tel:+919966406405" className="f-link">📱 +91 9966 406 405</a>
              <span className="f-link">🌐 varseedux.com</span>
            </div>
          </div>
          
          <div className="f-bottom">
            <div className="f-copy">© {new Date().getFullYear()} Varseedux Study Abroad Pvt Ltd. All rights reserved.</div>
            <div className="f-copy">Designed with care for every student's dream</div>
          </div>
        </div>
      </footer>

      {/* WA FLOAT */}
      <a 
        href="http://wa.me/+919966406405" 
        target="_blank" 
        rel="noopener noreferrer"
        style={{ 
          position: 'fixed', 
          bottom: '24px', 
          right: '24px', 
          zIndex: 9999,
          width: '60px',
          height: '60px',
          background: '#25D366',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 8px 24px rgba(37, 211, 102, 0.4)',
          textDecoration: 'none',
          fontSize: '30px',
          transition: 'transform 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        <span style={{ transform: 'translateY(-2px)' }}>💬</span>
      </a>
      
      <style>{`
        @media(max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr; gap: 24px; }
          .f-bottom { flex-direction: column; gap: 12px; text-align: center; }
        }
        @media(max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </>
  );
};

export default Footer;
