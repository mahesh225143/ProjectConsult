import React, { useState } from 'react';
import toast from 'react-hot-toast';

const Career = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success('Profile submitted! Our HR team will review it.', {
      style: { border: '1px solid #0D9488', padding: '16px', color: '#0D9488' }
    });
    e.target.reset();
    setIsSubmitting(false);
  };

  return (
    <div>
      <section className="hero sec-white" style={{ paddingBottom: '40px', borderBottom: '1px solid var(--border)' }}>
        <div className="hero-in" style={{ gridTemplateColumns: '1fr', textAlign: 'center' }}>
          <div>
            <div className="hero-eyebrow"><span className="eyebrow-dot" style={{ background: 'var(--teal)' }}></span>Careers at Varseedux</div>
            <h1 className="hero-h1">Build Your Career with <em>Varseedux</em></h1>
            <p className="hero-sub" style={{ margin: '0 auto 28px' }}>
              We're always interested in connecting with talented, driven professionals passionate about global education.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec-off">
        <div className="sec-in">
          <p className="label" style={{ color: 'var(--teal)' }}>Join Our Team</p>
          <h2 className="h2">Career Opportunities</h2>
          <p className="sub">Explore various roles where you can make a real difference in student's lives.</p>
          
          <div className="career-grid responsive-4col">
            <div className="career-card"><div className="cc-icon">🎓</div><div className="cc-t">Academic Counselling</div><div className="cc-d">Guide students through course and university selection.</div></div>
            <div className="career-card"><div className="cc-icon">📞</div><div className="cc-t">Tele Counselling</div><div className="cc-d">Support students through calls and online sessions.</div></div>
            <div className="career-card"><div className="cc-icon">📋</div><div className="cc-t">Process Management</div><div className="cc-d">Oversee applications and documentation workflows.</div></div>
            <div className="career-card"><div className="cc-icon">📈</div><div className="cc-t">Business Development</div><div className="cc-d">Grow partnerships and expand our student reach.</div></div>
          </div>
          
          <form 
            onSubmit={handleSubmit}
            style={{ background: 'var(--teal-lt)', borderRadius: '16px', padding: '24px 28px', marginTop: '32px' }}
          >
            <div style={{ fontSize: '16px', fontWeight: 700, color: '#0F766E', marginBottom: '6px' }}>Share your profile with us</div>
            <div style={{ fontSize: '13px', color: '#115E59', fontFamily: 'var(--body)', marginBottom: '20px' }}>
              No active openings right now, but we review profiles regularly. Be part of a mission-driven team.
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '14px', marginBottom: '16px' }} className="responsive-4col">
              <input required className="f-inp" placeholder="Full Name" style={{ background: 'white' }} />
              <input required type="email" className="f-inp" placeholder="Email Address" style={{ background: 'white' }} />
              <input required type="tel" className="f-inp" placeholder="Mobile Number" style={{ background: 'white' }} />
              <select required className="f-sel" style={{ background: 'white' }}>
                <option value="">Area of Interest</option>
                <option>Academic Counselling</option>
                <option>Tele Counselling</option>
                <option>Process Management</option>
                <option>Business Development</option>
              </select>
            </div>
            
            <button disabled={isSubmitting} type="submit" style={{ background: 'var(--teal)', color: 'white', fontSize: '13px', fontWeight: 700, padding: '12px 26px', borderRadius: '12px', border: 'none', cursor: 'pointer', fontFamily: 'var(--sans)' }}>
              {isSubmitting ? 'Submitting...' : 'Submit Your Profile →'}
            </button>
          </form>
        </div>
      </section>

      <style>{`
        @media(max-width: 900px) {
          .responsive-4col { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media(max-width: 600px) {
          .responsive-4col { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default Career;
