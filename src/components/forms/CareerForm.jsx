import React from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import Button from '../ui/Button';

const CareerForm = () => {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();

  const onSubmit = async (data) => {
    // Simulate API call and file upload
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log("Career Application:", data);
    toast.success('Your profile has been submitted successfully.');
    reset();
  };

  return (
    <div style={{
      backgroundColor: 'var(--white)',
      padding: '2.5rem',
      borderRadius: '16px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.06)'
    }}>
      <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
        
        <div>
          <label style={labelStyle}>Full Name *</label>
          <input 
            {...register('name', { required: 'Name is required' })} 
            style={{...inputStyle, borderColor: errors.name ? 'red' : '#ddd'}} 
          />
          {errors.name && <span style={errorStyle}>{errors.name.message}</span>}
        </div>

        <div>
          <label style={labelStyle}>Email Address *</label>
          <input 
            type="email"
            {...register('email', { 
              required: 'Email is required',
              pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
            })} 
            style={{...inputStyle, borderColor: errors.email ? 'red' : '#ddd'}} 
          />
          {errors.email && <span style={errorStyle}>{errors.email.message}</span>}
        </div>

        <div>
          <label style={labelStyle}>Mobile Number *</label>
          <input 
            type="tel"
            {...register('mobile', { required: 'Mobile number is required' })} 
            style={{...inputStyle, borderColor: errors.mobile ? 'red' : '#ddd'}} 
          />
          {errors.mobile && <span style={errorStyle}>{errors.mobile.message}</span>}
        </div>

        <div>
          <label style={labelStyle}>Area of Interest *</label>
          <select 
            {...register('interest', { required: 'Please select an area of interest' })} 
            style={{...inputStyle, borderColor: errors.interest ? 'red' : '#ddd'}}
          >
            <option value="">-- Select Area --</option>
            <option value="Academic Counselling">Academic Counselling</option>
            <option value="Student Support & Tele Counselling">Student Support & Tele Counselling</option>
            <option value="Application & Process Management">Application & Process Management</option>
            <option value="Business Development">Business Development</option>
          </select>
          {errors.interest && <span style={errorStyle}>{errors.interest.message}</span>}
        </div>

        <div>
          <label style={labelStyle}>Upload Resume *</label>
          <input 
            type="file"
            accept=".pdf,.doc,.docx"
            {...register('resume', { required: 'Please upload your resume' })} 
            style={{
              ...inputStyle, 
              padding: '0.5rem', 
              backgroundColor: 'transparent',
              borderColor: errors.resume ? 'red' : '#ddd'
            }} 
          />
          {errors.resume && <span style={errorStyle}>{errors.resume.message}</span>}
        </div>

        <Button type="submit" disabled={isSubmitting} style={{ marginTop: '1rem' }}>
          {isSubmitting ? 'Submitting Profile...' : 'Submit Profile'}
        </Button>
      </form>
    </div>
  );
};

const labelStyle = {
  display: 'block',
  marginBottom: '0.5rem',
  fontSize: '0.875rem',
  fontWeight: '600',
  color: 'var(--text-dark)'
};

const inputStyle = {
  width: '100%',
  padding: '0.75rem 1rem',
  borderRadius: '8px',
  border: '1px solid #ddd',
  fontSize: '1rem',
  backgroundColor: '#fbfbfb',
  fontFamily: 'inherit',
  outline: 'none',
  transition: 'border-color 0.2s'
};

const errorStyle = {
  color: 'red',
  fontSize: '0.75rem',
  marginTop: '0.25rem',
  display: 'block'
};

export default CareerForm;
