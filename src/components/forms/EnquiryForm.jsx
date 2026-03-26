import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

const EnquiryForm = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    toast.success('Enquiry submitted successfully! Our counselors will contact you soon.', {
      style: { border: '1px solid #16A34A', padding: '16px', color: '#16A34A' }
    });
    reset();
    setIsSubmitting(false);
  };

  return (
    <div style={{
      backgroundColor: '#FFFFFF',
      border: '1.5px solid #DDE8F5',
      borderRadius: '16px',
      padding: '2.5rem',
      boxShadow: '0 4px 24px rgba(26,111,212,0.06)'
    }}>
      <h3 style={{ fontSize: '1.75rem', color: '#1E2A3A', marginBottom: '1.5rem' }}>Send an Enquiry</h3>
      
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div>
            <label style={labelStyle}>Full Name *</label>
            <input 
              type="text" 
              className="custom-input"
              {...register('name', { required: 'Name is required' })} 
            />
            {errors.name && <span style={errorStyle}>{errors.name.message}</span>}
          </div>
          <div>
            <label style={labelStyle}>Phone Number *</label>
            <input 
              type="tel" 
              className="custom-input"
              {...register('phone', { required: 'Phone is required' })} 
            />
            {errors.phone && <span style={errorStyle}>{errors.phone.message}</span>}
          </div>
        </div>

        <div>
          <label style={labelStyle}>Email Address *</label>
          <input 
            type="email" 
            className="custom-input"
            {...register('email', { 
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
            })} 
          />
          {errors.email && <span style={errorStyle}>{errors.email.message}</span>}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div>
            <label style={labelStyle}>Current Qualification</label>
            <select className="custom-input" {...register('qualification')}>
              <option value="">Select Qualification</option>
              <option value="high-school">High School (12th)</option>
              <option value="bachelors">Bachelor's Degree</option>
              <option value="masters">Master's Degree</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label style={labelStyle}>Preferred Destination</label>
            <select className="custom-input" {...register('destination')}>
              <option value="">Select Country</option>
              <option value="usa">USA</option>
              <option value="uk">UK</option>
              <option value="canada">Canada</option>
              <option value="australia">Australia</option>
              <option value="ireland">Ireland</option>
              <option value="new-zealand">New Zealand</option>
            </select>
          </div>
        </div>

        <div>
          <label style={labelStyle}>Your Message</label>
          <textarea 
            rows="4" 
            className="custom-input"
            style={{ resize: 'vertical' }}
            {...register('message')} 
          />
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className="submit-btn"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Enquiry'}
        </button>
      </form>

      <style>{`
        .custom-input {
          width: 100%;
          padding: 0.875rem 1rem;
          border-radius: 8px;
          border: 1.5px solid #DDE8F5;
          background-color: #F8FAFD;
          color: #1E2A3A;
          font-family: var(--body);
          font-size: 1rem;
          transition: all 0.3s ease;
          outline: none;
        }
        .custom-input:focus {
          background-color: #FFFFFF;
          border-color: #2D8BF0;
          box-shadow: 0 0 0 3px rgba(45,139,240,0.1);
        }
        .submit-btn {
          background-color: #1A6FD4;
          color: #FFFFFF;
          padding: 1rem;
          border-radius: 8px;
          font-weight: 600;
          font-size: 1.1rem;
          border: none;
          cursor: pointer;
          transition: background-color 0.3s ease;
          margin-top: 0.5rem;
        }
        .submit-btn:hover:not(:disabled) {
          background-color: #2D8BF0;
        }
        .submit-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
};

const labelStyle = {
  display: 'block',
  marginBottom: '0.5rem',
  color: '#4B6280',
  fontSize: '0.9rem',
  fontWeight: '600'
};
const errorStyle = { color: '#F97316', fontSize: '0.8rem', marginTop: '0.25rem', display: 'block' };

export default EnquiryForm;
