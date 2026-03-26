import React from 'react';
import ServiceCard from '../components/ui/ServiceCard';
import { services } from '../data/services';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const navigate = useNavigate();

  return (
    <div>
      <section className="hero sec-white" style={{ paddingBottom: '64px', borderBottom: '1px solid var(--border)' }}>
        <div className="hero-in" style={{ gridTemplateColumns: '1fr', textAlign: 'center' }}>
          <div>
            <div className="hero-eyebrow"><span className="eyebrow-dot"></span>What We Do</div>
            <h1 className="hero-h1">Strategic Guidance for Your <em>Study Abroad</em> Journey</h1>
            <p className="hero-sub" style={{ margin: '0 auto 28px' }}>
              We break down the complex study abroad process into manageable steps, offering personalized attention and strategic insights at every critical juncture.
            </p>
          </div>
        </div>
      </section>

      <section className="sec sec-off">
        <div className="sec-in">
          <p className="label">Comprehensive Support</p>
          <h2 className="h2">Services Offered</h2>
          <p className="sub" style={{ marginBottom: '32px' }}>We act as your strategic partner — from counselling to visa approval, every step covered.</p>
          
          <div className="svc-grid responsive-3col">
            {services.map((svc, i) => {
              const icons = ['🎓','📊','🏛️','📝','✈️','💳','💼','📝','🎯'];
              return (
                <ServiceCard 
                  key={svc.id} 
                  index={i} 
                  title={svc.title} 
                  description={svc.description} 
                  customIcon={icons[i] || '🎓'} 
                />
              );
            })}
          </div>
        </div>
      </section>

      <div className="cta-strip">
        <h2>Ready to Study Abroad?</h2>
        <p>Book a free consultation and get a clear roadmap for your international education journey.</p>
        <button className="btn-white" onClick={() => navigate('/contact')}>Book Free Consultation →</button>
      </div>

      <style>{`
        @media(max-width: 900px) {
          .responsive-3col { grid-template-columns: repeat(2, 1fr); }
        }
        @media(max-width: 600px) {
          .responsive-3col { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Services;
