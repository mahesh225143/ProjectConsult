import React, { useState } from 'react';
import toast from 'react-hot-toast';

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const formData = new FormData(e.target);
    const data = new URLSearchParams(formData);
    const formAction = e.target.action;

    try {
      // Submitting via fetch in 'no-cors' mode with proper urlencoded format
      await fetch(formAction, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: data.toString()
      });
      toast.success('Enquiry submitted successfully! Our counselors will reach out.', {
        style: { border: '1px solid #16A34A', padding: '16px', color: '#16A34A' }
      });
      e.target.reset();
    } catch (error) {
      toast.error('There was an error submitting the form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <section className="sec sec-off" style={{ paddingTop: '80px', paddingBottom: '80px' }}>
        <div className="sec-in">
          <p className="label" style={{ textAlign: 'left', marginBottom: '8px' }}>GET IN TOUCH</p>
          <h2 className="h2" style={{ textAlign: 'left', marginBottom: '12px', fontSize: '32px' }}>Start Your Journey Today</h2>
          <p className="sub" style={{ textAlign: 'left', marginBottom: '40px', maxWidth: '600px' }}>Whether exploring or ready to apply — our counsellors are here for you at every step.</p>
          
          <div className="contact-grid responsive-contact">
            {/* Left Info Column */}
            <div>
              <div className="contact-info-card">
                <div className="cic-title">Contact Varseedux</div>
                <div className="cic-sub">Expert guidance, one call away</div>
                
                <div className="cic-rows">
                  <div className="cic-row">
                    <div className="cic-icon">📍</div>
                    <div>
                      <div className="cic-lbl">Location</div>
                      <div className="cic-val">Hyderabad, Telangana, India</div>
                    </div>
                  </div>
                  <div className="cic-row">
                    <div className="cic-icon">📧</div>
                    <div>
                      <div className="cic-lbl">Email</div>
                      <a href="mailto:info@varseedux.com" className="cic-val cic-val-a">info@varseedux.com</a>
                    </div>
                  </div>
                  <div className="cic-row">
                    <div className="cic-icon">📱</div>
                    <div>
                      <div className="cic-lbl">Phone</div>
                      <a href="tel:+919966406405" className="cic-val cic-val-a">+91 9966 406 405</a>
                    </div>
                  </div>
                  <div className="cic-row">
                    <div className="cic-icon">🌐</div>
                    <div>
                      <div className="cic-lbl">Website</div>
                      <a href="https://varseedux.com" target="_blank" rel="noopener noreferrer" className="cic-val cic-val-a">varseedux.com</a>
                    </div>
                  </div>
                </div>
                
                <div className="cic-socials">
                  <a href="https://www.instagram.com/varseedux/" target="_blank" rel="noopener noreferrer" className="cic-soc">📷</a>
                  <a href="https://www.facebook.com/profile.php?id=61555925498374" target="_blank" rel="noopener noreferrer" className="cic-soc">👥</a>
                  <a href="http://wa.me/+919966406405" target="_blank" rel="noopener noreferrer" className="cic-soc">💬</a>
                </div>
                
                <a href="http://wa.me/+919966406405" target="_blank" rel="noopener noreferrer" className="cic-wa-btn">
                  <span style={{ fontSize: '18px' }}>💬</span>
                  Chat on WhatsApp Now
                </a>
              </div>

              <div style={{ marginTop: '16px', background: 'white', border: '1.5px solid var(--border)', borderRadius: '16px', padding: '24px' }}>
                <div style={{ fontSize: '14px', fontWeight: 800, color: 'var(--blue)', marginBottom: '8px' }}>Office Hours</div>
                <div style={{ fontSize: '13px', color: 'var(--text2)', fontFamily: 'var(--body)', lineHeight: 1.7 }}>
                  Mon – Sat: 9:00 AM – 7:00 PM<br/>Sunday: 10:00 AM – 4:00 PM (by appointment)
                </div>
              </div>
            </div>

            {/* Right Form Column */}
            <form 
              id="gform"
              className="contact-form-card" 
              action="https://docs.google.com/forms/d/e/1FAIpQLSfC84iAyZZwMkeK69IPL5kCJ3IRZEYpH8sjU8bMYthzoFAGJg/formResponse" 
              onSubmit={handleSubmit}
            >
              <div className="cfc-title">Book a Free Consultation</div>
              <div className="cfc-sub">Our counsellor will reach out within 24 hours</div>
              
              <div className="cfc-row">
                <div><label className="cfc-lbl">First Name *</label><input required name="entry.2079112163" className="cfc-inp" placeholder="Ravi" /></div>
                <div><label className="cfc-lbl">Last Name *</label><input required name="entry.1934037846" className="cfc-inp" placeholder="Sharma" /></div>
              </div>
              <div className="cfc-row">
                <div><label className="cfc-lbl">Email *</label><input required type="email" name="entry.1755857086" className="cfc-inp" placeholder="ravi@email.com" /></div>
                <div><label className="cfc-lbl">Phone *</label><input required type="tel" name="entry.915050141" className="cfc-inp" placeholder="+91 99999 99999" /></div>
              </div>
              <div className="cfc-row">
                <div><label className="cfc-lbl">Qualification</label><input name="entry.898348432" className="cfc-inp" placeholder="B.Tech / B.Com / etc." /></div>
                <div>
                  <label className="cfc-lbl">Preferred Destination</label>
                  <select name="entry.1155689725" className="cfc-inp" style={{ appearance: 'none' }}>
                    <option value="">Select destination</option>
                    <option value="USA">USA</option>
                    <option value="UK">UK</option>
                    <option value="Australia">Australia</option>
                    <option value="Canada">Canada</option>
                    <option value="Ireland">Ireland</option>
                    <option value="New Zealand">New Zealand</option>
                  </select>
                </div>
              </div>
              
              <div className="cfc-field">
                <label className="cfc-lbl">Purpose of Enquiry *</label>
                <select name="entry.1659024067" className="cfc-inp" style={{ appearance: 'none' }} required>
                  <option value="">Select purpose</option>
                  <option value="Study Abroad Guidance">Study Abroad Guidance</option>
                  <option value="University Selection">University Selection</option>
                  <option value="Visa Assistance">Visa Assistance</option>
                  <option value="Test Preparation">Test Preparation</option>
                  <option value="Education Loan">Education Loan</option>
                </select>
              </div>
              <div className="cfc-field" style={{ marginBottom: 0 }}>
                <label className="cfc-lbl">Message</label>
                <textarea name="entry.2021484639" className="cfc-inp" rows="4" placeholder="Tell us about your goals and questions..."></textarea>
              </div>
              
              <button disabled={isSubmitting} type="submit" className="cfc-submit">
                {isSubmitting ? 'Submitting...' : 'Submit Enquiry →'}
              </button>
            </form>
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width: 900px) {
          .responsive-contact { grid-template-columns: 1fr; }
          .cfc-row { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
};

export default Contact;
