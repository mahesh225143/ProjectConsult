import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div>
      {/* Reusing the About section design from HTML */}
      <section className="sec sec-off" style={{ paddingTop: '100px' }}>
        <div className="sec-in">
          <div className="about-grid" style={{ gridTemplateColumns: '1fr', textAlign: 'center', marginBottom: '40px' }}>
            <p className="label">About Varseedux</p>
            <h2 className="h2" style={{ maxWidth: '800px', margin: '0 auto 20px' }}>
              Bridging the gap between ambitious students and world-class universities around the globe.
            </h2>
          </div>

          <div className="about-grid responsive-about">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="label">Our Mission</p>
              <h2 className="h2">Shaping Global Education Journeys</h2>
              <p style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: 1.8, fontFamily: 'var(--body)', marginBottom: '16px' }}>
                Varseedux Study Abroad is a global education consulting firm dedicated to guiding students toward world-class academic opportunities. We specialize in personalized advisory services that help students make informed decisions about their international education journey.
              </p>
              <div className="quote-box">
                <p>"Empowering students to achieve their full potential through global education — our consistent success reflects our commitment to excellence."</p>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: 1.8, fontFamily: 'var(--body)' }}>
                Headquartered in Hyderabad, we have consistently grown into a trusted partner for students. Our process is highly personalized—we do not believe in a one-size-fits-all approach. We take the time to evaluate your unique academic profile, aspirations, and financial constraints.
              </p>
            </motion.div>
            
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="about-visual">
              <div className="globe-ring">🌍</div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>Global Education Partner</div>
              <div style={{ fontSize: '12px', color: 'var(--text2)', fontFamily: 'var(--body)', marginBottom: '6px' }}>End-to-end study abroad support</div>
              <div className="country-chips">
                <span className="cchip">🇺🇸 USA</span><span className="cchip">🇬🇧 UK</span><span className="cchip">🇦🇺 Australia</span>
                <span className="cchip">🇨🇦 Canada</span><span className="cchip">🇮🇪 Ireland</span><span className="cchip">🇳🇿 New Zealand</span>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', marginTop: '20px' }}>
                <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--teal)' }}>10+</div>
                  <div style={{ fontSize: '10px', color: 'var(--text3)', fontFamily: 'var(--body)' }}>Years</div>
                </div>
                <div style={{ background: 'white', border: '1px solid var(--border)', borderRadius: '12px', padding: '12px', textAlign: 'center' }}>
                  <div style={{ fontSize: '18px', fontWeight: 800, color: 'var(--amber)' }}>95%</div>
                  <div style={{ fontSize: '10px', color: 'var(--text3)', fontFamily: 'var(--body)' }}>Visa Pass</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="sec sec-white">
        <div className="sec-in">
          <p className="label">Why Us</p>
          <h2 className="h2">The Varseedux Advantage</h2>
          
          <div className="feature-row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginTop: '30px' }}>
            <div className="feat"><div className="feat-icon" style={{ background: '#EAF4FF', width: '50px', height: '50px', fontSize: '24px' }}>🎓</div><div><div className="feat-title" style={{ fontSize: '14px' }}>Expertise</div><div className="feat-desc" style={{ fontSize: '12px' }}>A decade of experience with custom strategies.</div></div></div>
            <div className="feat"><div className="feat-icon" style={{ background: '#FFFBEB', width: '50px', height: '50px', fontSize: '24px' }}>🤝</div><div><div className="feat-title" style={{ fontSize: '14px' }}>Integrity</div><div className="feat-desc" style={{ fontSize: '12px' }}>Transparent, honest, student-first approach.</div></div></div>
            <div className="feat"><div className="feat-icon" style={{ background: '#F0FDFA', width: '50px', height: '50px', fontSize: '24px' }}>💻</div><div><div className="feat-title" style={{ fontSize: '14px' }}>Technology</div><div className="feat-desc" style={{ fontSize: '12px' }}>Streamlined tech-driven application portal.</div></div></div>
            <div className="feat"><div className="feat-icon" style={{ background: '#FFF7ED', width: '50px', height: '50px', fontSize: '24px' }}>📈</div><div><div className="feat-title" style={{ fontSize: '14px' }}>Results</div><div className="feat-desc" style={{ fontSize: '12px' }}>95% visa success and top 500 placements.</div></div></div>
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

export default About;
