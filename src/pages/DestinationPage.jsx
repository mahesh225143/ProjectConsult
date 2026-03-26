import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { destinations } from '../data/destinations';
import { motion } from 'framer-motion';

const DestinationPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dest, setDest] = useState(null);

  useEffect(() => {
    const found = destinations.find(d => d.id === id);
    if (found) {
      setDest(found);
    } else {
      navigate('/destinations/usa');
    }
  }, [id, navigate]);

  if (!dest) return null;

  return (
    <div>
      {/* HERO */}
      <section className="hero sec-white" style={{ paddingBottom: '64px', borderBottom: '1px solid var(--border)' }}>
        <div className="hero-in" style={{ gridTemplateColumns: '1fr', textAlign: 'center' }}>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="hero-eyebrow"><span className="eyebrow-dot"></span>{dest.flag} Study in {dest.name}</div>
            <h1 className="hero-h1">Your Journey to <em>{dest.name}</em></h1>
            <p className="hero-sub" style={{ margin: '0 auto 28px' }}>
              {dest.description}
            </p>
            <div className="hero-btns" style={{ justifyContent: 'center' }}>
              <button className="btn-main" onClick={() => navigate('/contact')}>Apply for {dest.name}</button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="sec sec-off">
        <div className="sec-in">
          <p className="label">Destination Overview</p>
          <h2 className="h2">Why Study in the {dest.name}?</h2>
          <p className="sub" style={{ marginBottom: '32px' }}>{dest.highlight}</p>
          
          <div className="feature-row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {dest.whyChoose.map((reason, i) => (
              <div key={i} className="feat">
                <div className="feat-icon" style={{ background: '#EAF4FF' }}>✓</div>
                <div>
                  <div className="feat-title" style={{ fontSize: '14px' }}>{reason}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REQUIREMENTS */}
      <section className="sec sec-white">
        <div className="sec-in about-grid responsive-about">
          <div>
            <p className="label">Admissions</p>
            <h2 className="h2">Key Requirements</h2>
            <div style={{ background: 'var(--blue-xlt)', borderLeft: '3px solid var(--blue)', borderRadius: '0 12px 12px 0', padding: '16px 20px', margin: '20px 0' }}>
              <p style={{ fontSize: '13px', color: 'var(--blue)', lineHeight: 1.6, fontFamily: 'var(--body)' }}>
                Preparing for {dest.name} requires careful documentation and passing standard proficiency tests.
              </p>
            </div>
            
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '24px' }}>
              {dest.requirements.map((req, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '13px', color: 'var(--text)', fontWeight: 600 }}>
                  <span style={{ color: 'var(--blue)', fontSize: '16px' }}>•</span> {req}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="info-card" style={{ padding: '40px' }}>
            <div className="ic-title">Need Help Applying?</div>
            <div className="ic-sub">Our experts specialize in {dest.name} admissions.</div>
            
            <div style={{ marginTop: '24px' }}>
              <div className="ic-row" style={{ marginBottom: '12px' }}><div className="ic-icon">✓</div><div><div className="ic-val">University Shortlisting</div></div></div>
              <div className="ic-row" style={{ marginBottom: '12px' }}><div className="ic-icon">✓</div><div><div className="ic-val">SOP & Resume</div></div></div>
              <div className="ic-row" style={{ marginBottom: '12px' }}><div className="ic-icon">✓</div><div><div className="ic-val">Visa Interview Prep</div></div></div>
            </div>
            
            <button 
              className="btn-main" 
              style={{ width: '100%', marginTop: '24px', background: 'var(--amber)', color: 'white' }}
              onClick={() => navigate('/contact')}
            >
              Get Free Assessment →
            </button>
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width: 900px) {
          .responsive-about { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default DestinationPage;
