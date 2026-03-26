import React from 'react';
import { motion } from 'framer-motion';

const SectionHeading = ({ title, subtitle, center = false }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      style={{ 
        marginBottom: '3rem', 
        textAlign: center ? 'center' : 'left' 
      }}
    >
      <h2 style={{ 
        fontSize: '2.5rem', 
        fontWeight: '700', 
        marginBottom: '1rem',
        color: 'var(--text)'
      }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{
          fontSize: '1.125rem',
          color: 'var(--text2)',
          maxWidth: '800px',
          margin: center ? '0 auto' : '0'
        }}>
          {subtitle}
        </p>
      )}
      <div style={{
        height: '4px',
        width: '60px',
        backgroundColor: 'var(--blue)',
        marginTop: '1.5rem',
        margin: center ? '1.5rem auto 0' : '1.5rem 0 0',
        borderRadius: '2px'
      }} />
    </motion.div>
  );
};

export default SectionHeading;
