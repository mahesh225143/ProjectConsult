import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import ServiceCard from '../components/ui/ServiceCard';
import DestinationCard from '../components/ui/DestinationCard';
import TestimonialCard from '../components/ui/TestimonialCard';
import { services } from '../data/services';
import { destinations } from '../data/destinations';
import { testimonials } from '../data/testimonials';
import toast from 'react-hot-toast';
import logo from '../assets/varseedux-logo.png';

const Home = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleQuickEnquiry = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Extracting fields from event directly to map to the new Google Form's strict entry IDs
    const name = e.target.customerName.value;
    const phone = e.target.phone.value;
    const destination = e.target.destination.value || '';

    // Direct mapping to the second form's exact entry IDs
    const formData = new URLSearchParams();
    formData.append("entry.1865197353", name); // Your Name
    formData.append("entry.1564749135", phone); // Phone Number
    formData.append("entry.1127762740", destination); // Preferred Destination

    const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSePcSeXQbr2aSta2uxIsrWBaGJiqZP75is0ayw4VXx0XHw0lw/formResponse";

    try {
      await fetch(formUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formData.toString()
      });
      toast.success('Quick Enquiry submitted! We will call you soon.', {
        style: { border: '1px solid #16A34A', padding: '16px', color: '#16A34A' }
      });
      e.target.reset();
    } catch (error) {
      toast.error('Submission failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* HERO */}
      <section className="hero sec-white">
        <div className="hero-in">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="hero-eyebrow"><span className="eyebrow-dot"></span>Trusted by Students Worldwide</div>
            <h1 className="hero-h1">Transforming Aspirations into<br /><em>Global Education</em> Realities</h1>
            <p className="hero-sub">Expert counselling for USA, UK, Canada, Australia, Ireland & New Zealand — from course selection to visa approval.</p>
            <div className="hero-btns">
              <button className="btn-main" onClick={() => navigate('/contact')}>Book Free Consultation</button>
              <button className="btn-sec" onClick={() => navigate('/services')}>Explore Services →</button>
            </div>
            <div className="hero-flags">
              <span className="flag-chip">🇺🇸 USA</span>
              <span className="flag-chip">🇬🇧 UK</span>
              <span className="flag-chip">🇦🇺 Australia</span>
              <span className="flag-chip">🇨🇦 Canada</span>
              <span className="flag-chip">🇮🇪 Ireland</span>
              <span className="flag-chip">🇳🇿 New Zealand</span>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ position: 'relative', width: '340px', height: '340px' }}>
              {/* Spinning SVG Text Ring */}
              <motion.svg 
                animate={{ rotate: 360 }} 
                transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                width="100%" height="100%" viewBox="0 0 340 340"
                style={{ position: 'absolute', top: 0, left: 0 }}
              >
                <defs>
                  <path id="circlePath" d="M 170, 170 m -125, 0 a 125,125 0 1,1 250,0 a 125,125 0 1,1 -250,0" />
                </defs>
                {/* Outer & Inner Rings */}
                <circle cx="170" cy="170" r="160" fill="none" stroke="var(--blue)" strokeWidth="1.5" />
                <circle cx="170" cy="170" r="90" fill="none" stroke="var(--blue)" strokeWidth="1.5" />
                {/* Text stretched around */}
                <text fill="var(--blue)" style={{ fontSize: '30px', fontWeight: 700, fontFamily: 'var(--sans)', letterSpacing: '4px' }}>
                  <textPath href="#circlePath" startOffset="50%" textAnchor="middle" textLength="750" lengthAdjust="spacing">
                    Varseedux Study Abroad Pvt Ltd
                  </textPath>
                </text>
              </motion.svg>
              {/* Center Logo Graphic */}
              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '130px', height: '130px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img src={logo} alt="Varseedux" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* HERO BOTTOM STRIP */}
        <div style={{ background: 'var(--blue)', marginTop: '40px' }}>
          <div style={{ maxWidth: '960px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', textAlign: 'center' }} className="responsive-stats">
            <div style={{ padding: '18px 12px', borderRight: '1px solid rgba(255,255,255,0.12)' }}>
              <span style={{ fontSize: '22px', fontWeight: 800, color: 'white', display: 'block' }}>6</span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--body)' }}>Destinations</span>
            </div>
            <div style={{ padding: '18px 12px', borderRight: '1px solid rgba(255,255,255,0.12)' }}>
              <span style={{ fontSize: '22px', fontWeight: 800, color: 'white', display: 'block' }}>10+</span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--body)' }}>Years Experience</span>
            </div>
            <div style={{ padding: '18px 12px' }}>
              <span style={{ fontSize: '22px', fontWeight: 800, color: 'var(--amber)', display: 'block' }}>95%</span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)', fontFamily: 'var(--body)' }}>Visa Success Rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="sec sec-off">
        <div className="sec-in">
          <div className="about-grid responsive-about">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="label">Who We Are</p>
              <h2 className="h2">Shaping Global Education Journeys</h2>
              <p style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: 1.8, fontFamily: 'var(--body)', marginBottom: '16px' }}>
                Varseedux Study Abroad is a global education consulting firm dedicated to guiding students toward world-class academic opportunities. We specialize in personalized advisory services that help students make informed decisions about their international education journey.
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: 1.8, fontFamily: 'var(--body)', marginBottom: '16px' }}>
                With a strong foundation built on expertise, we ensure that every student receives the highest quality of guidance, tailored exactly to their career goals and academic aspirations. 
              </p>
              <p style={{ fontSize: '13px', color: 'var(--text2)', lineHeight: 1.8, fontFamily: 'var(--body)', marginBottom: '16px' }}>
                We support students in pursuing higher education across top destinations worldwide, simplifying the complex application and visa processes into a clear, structured roadmap.
              </p>
              <div className="quote-box">
                <p>"At Varseedux, our mission is to empower students to achieve their full potential through global education — our consistent success reflects our commitment to excellence."</p>
              </div>
              <div className="feature-row">
                <div className="feat"><div className="feat-icon" style={{ background: '#EAF4FF' }}>🎯</div><div><div className="feat-title">Expert Counsellors</div><div className="feat-desc">Decade of experience</div></div></div>
                <div className="feat"><div className="feat-icon" style={{ background: '#FFF7ED' }}>💡</div><div><div className="feat-title">Smart Technology</div><div className="feat-desc">Advanced guidance tools</div></div></div>
                <div className="feat"><div className="feat-icon" style={{ background: '#F0FDF4' }}>🤝</div><div><div className="feat-title">Student-First</div><div className="feat-desc">Genuine care always</div></div></div>
                <div className="feat"><div className="feat-icon" style={{ background: '#FFFBEB' }}>🏆</div><div><div className="feat-title">Proven Results</div><div className="feat-desc">95% visa success</div></div></div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="about-visual">
              <div className="globe-ring">🌍</div>
              <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text)', marginBottom: '4px' }}>Global Education Partner</div>
              <div style={{ fontSize: '12px', color: 'var(--text2)', fontFamily: 'var(--body)', marginBottom: '6px' }}>End-to-end study abroad support</div>
              <div className="country-chips">
                <span className="cchip">🇺🇸 USA</span><span className="cchip">🇬🇧 UK</span><span class="cchip">🇦🇺 Australia</span>
                <span className="cchip">🇨🇦 Canada</span><span className="cchip">🇮🇪 Ireland</span><span class="cchip">🇳🇿 New Zealand</span>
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

      {/* SERVICES */}
      <section className="sec sec-white">
        <div className="sec-in">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <svg width="80" height="80" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="50" y="140" width="100" height="10" fill="var(--brand)" />
              <rect x="80" y="90" width="40" height="30" rx="2" stroke="var(--brand)" strokeWidth="4" />
              <line x1="100" y1="120" x2="100" y2="140" stroke="var(--brand)" strokeWidth="4" />
              <path d="M120 130 h 20 v -20 h -20 z M60 130 h 15 l 5 -10 h -15 z" stroke="var(--accent)" strokeWidth="2" fill="var(--bg-page)" />
              <circle cx="100" cy="50" r="15" stroke="var(--text)" strokeWidth="4" fill="var(--bg-page)" />
              <path d="M80 90 Q100 60 120 90" stroke="var(--text)" strokeWidth="4" fill="none" strokeLinecap="round" />
            </svg>
          </div>
          <p className="label">What We Do</p>
          <h2 className="h2">Strategic Guidance for Your<br />Study Abroad Journey</h2>
          <p className="sub">We act as your strategic partner — from counselling to visa approval, every step covered.</p>
          <div className="svc-grid responsive-3col">
            {services.map((svc, i) => (
              <ServiceCard
                key={i}
                index={i}
                title={svc.title}
                description={svc.description}
                customIcon={['🎓', '📊', '🏛️', '📝', '✈️', '💳'][i]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="destinations" className="sec sec-blue" style={{ scrollMarginTop: '80px' }}>
        <div className="sec-in">
          <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '12px' }}>
            <svg width="80" height="80" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="80" stroke="var(--brand)" strokeWidth="4" strokeDasharray="10 5" fill="var(--bg-page)" />
              <path d="M40 100 Q100 0 160 100" stroke="var(--brand)" strokeWidth="3" fill="none" />
              <path d="M40 100 Q100 200 160 100" stroke="var(--brand)" strokeWidth="3" fill="none" />
              <path d="M100 20 Q50 100 100 180" stroke="var(--brand)" strokeWidth="3" fill="none" />
              <circle cx="70" cy="60" r="6" fill="var(--accent)" />
              <circle cx="130" cy="50" r="6" fill="var(--accent)" />
              <circle cx="150" cy="120" r="6" fill="var(--accent)" />
              <circle cx="50" cy="110" r="6" fill="var(--accent)" />
            </svg>
          </div>
          <p className="label">Study Abroad</p>
          <h2 className="h2">Choose Your Destination</h2>
          <p className="sub">From world-ranked universities in the USA to tech hubs in Ireland — find your perfect destination.</p>
          <div className="dest-grid responsive-3col">
            {destinations.map((d, i) => (
              <DestinationCard key={d.id || i} dest={d} />
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="sec sec-white">
        <div className="sec-in">
          <p className="label">Student Stories</p>
          <h2 className="h2">What Our Students Say</h2>
          <p className="sub">Real stories from students who trusted Varseedux for their study abroad journey.</p>
          <div className="testi-grid responsive-2col">
            {testimonials.slice(0, 4).map((t, i) => (
              <TestimonialCard
                key={i}
                index={i}
                quote={t.quote}
                name={t.name}
                university={t.university}
                initials={t.name.substring(0, 2).toUpperCase()}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <div className="cta-strip">
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
          <svg width="60" height="60" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M50 80 Q100 20 150 80 L150 140 Q100 180 50 140 Z" stroke="white" strokeWidth="6" fill="var(--accent)" />
            <circle cx="80" cy="100" r="8" fill="white" />
            <circle cx="120" cy="100" r="8" fill="white" />
            <path d="M150 80 Q180 50 190 70" stroke="white" strokeWidth="4" strokeLinecap="round" />
          </svg>
        </div>
        <h2>Ready to Study Abroad?</h2>
        <p>Book a free consultation and get a clear roadmap for your international education journey.</p>
        <p style={{ fontStyle: 'italic', marginBottom: '24px', fontWeight: 600, color: 'rgba(255,255,255,0.95)' }}>
          "Varseedux is built on the belief that the right guidance can transform global education journeys."
        </p>
        <button className="btn-white" onClick={() => navigate('/contact')}>Book Free Consultation →</button>
      </div>

      <style>{`
        @media(max-width: 900px) {
          .hero-in { grid-template-columns: 1fr; }
          .responsive-stats { grid-template-columns: repeat(2, 1fr) !important; gap: 1px; }
          .responsive-about { grid-template-columns: 1fr; }
          .responsive-3col { grid-template-columns: repeat(2, 1fr); }
          .responsive-2col { grid-template-columns: 1fr; }
        }
        @media(max-width: 600px) {
          .responsive-3col { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Home;
