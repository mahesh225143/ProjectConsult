import React from 'react';
import { useNavigate } from 'react-router-dom';
import { exams } from '../data/exams';

const TestPreparation = () => {
  const navigate = useNavigate();

  return (
    <div>
      <section className="hero sec-white" style={{ paddingBottom: '40px', borderBottom: '1px solid var(--border)' }}>
        <div className="hero-in" style={{ gridTemplateColumns: '1fr', textAlign: 'center' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
              <svg width="120" height="120" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Books */}
                <rect x="60" y="140" width="80" height="15" fill="var(--brand)" rx="2" />
                <rect x="70" y="125" width="60" height="12" fill="var(--accent)" rx="2" />
                {/* Certificates / Papers */}
                <path d="M40 90 L80 70 L90 100 Z" fill="var(--bg-section-2)" stroke="var(--brand)" strokeWidth="3" />
                <path d="M160 80 L120 60 L110 90 Z" fill="var(--bg-section-2)" stroke="var(--accent)" strokeWidth="3" />
                {/* Student */}
                <circle cx="100" cy="60" r="18" stroke="var(--text)" strokeWidth="4" fill="var(--bg-page)" />
                <path d="M70 120 Q100 80 130 120" stroke="var(--text)" strokeWidth="4" fill="none" strokeLinecap="round" />
              </svg>
            </div>
            <div className="hero-eyebrow"><span className="eyebrow-dot"></span>Test Preparation</div>
            <h1 className="hero-h1">Strategic <em>Exam</em> Preparation</h1>
            <p className="hero-sub" style={{ margin: '0 auto 28px' }}>
              Aligning your test strategy with academic goals, university requirements, and target destinations to achieve the perfect score.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec-off">
        <div className="sec-in">
          
          {/* English Tests */}
          <p style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '1.5px', margin: '0 0 14px', fontFamily: 'var(--body)' }}>
            🌍 English Proficiency Tests
          </p>
          <div className="test-grid responsive-4col">
            <div className="test-card">
              <span className="t-badge" style={{ background: '#EAF4FF', color: '#0C447C' }}>Most Popular</span>
              <div className="t-name">IELTS</div>
              <div className="t-full">International English Language Testing System</div>
            </div>
            <div className="test-card">
              <span className="t-badge" style={{ background: '#F0FDF4', color: '#166534' }}>USA Preferred</span>
              <div className="t-name">TOEFL</div>
              <div className="t-full">Test of English as a Foreign Language</div>
            </div>
            <div className="test-card">
              <span className="t-badge" style={{ background: '#FFFBEB', color: '#92400E' }}>Fast Results</span>
              <div className="t-name">PTE</div>
              <div className="t-full">Pearson Test of English Academic</div>
            </div>
            <div className="test-card">
              <span className="t-badge" style={{ background: '#F5F3FF', color: '#5B21B6' }}>Take at Home</span>
              <div className="t-name">Duolingo</div>
              <div className="t-full">Duolingo English Test — flexible & online</div>
            </div>
          </div>

          {/* Academic Tests */}
          <p style={{ fontSize: '11px', fontWeight: 700, color: 'var(--text)', textTransform: 'uppercase', letterSpacing: '1.5px', margin: '40px 0 14px', fontFamily: 'var(--body)' }}>
            🎓 Academic & Entrance Exams
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '14px' }} className="responsive-3col">
            <div className="test-card">
              <span className="t-badge" style={{ background: '#FFF0F3', color: '#9F1239' }}>Postgraduate</span>
              <div className="t-name">GRE</div>
              <div className="t-full">Graduate Record Examinations</div>
            </div>
            <div className="test-card">
              <span className="t-badge" style={{ background: '#F0FDF4', color: '#166534' }}>Business School</span>
              <div className="t-name">GMAT</div>
              <div className="t-full">Graduate Management Admission Test</div>
            </div>
            <div className="test-card">
              <span className="t-badge" style={{ background: '#FFF7ED', color: '#9A3412' }}>Undergraduate</span>
              <div className="t-name">SAT</div>
              <div className="t-full">Scholastic Assessment Test</div>
            </div>
          </div>

          {/* Not Sure Banner */}
          <div style={{ background: 'var(--blue-xlt)', border: '1.5px solid var(--border2)', borderRadius: '16px', padding: '24px 28px', marginTop: '40px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text)' }}>Not sure which test to take?</div>
              <div style={{ fontSize: '13px', color: 'var(--text2)', fontFamily: 'var(--body)', marginTop: '4px' }}>Speak with our experts and get a clear, personalised roadmap.</div>
            </div>
            <button className="btn-main" style={{ whiteSpace: 'nowrap' }} onClick={() => navigate('/contact')}>Speak with an Expert →</button>
          </div>

        </div>
      </section>

      <style>{`
        @media(max-width: 900px) {
          .responsive-4col { grid-template-columns: repeat(2, 1fr); }
          .responsive-3col { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media(max-width: 600px) {
          .responsive-4col { grid-template-columns: 1fr; }
          .responsive-3col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default TestPreparation;
