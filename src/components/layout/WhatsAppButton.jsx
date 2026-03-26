import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppButton = () => {
  return (
    <div style={{
      position: 'relative',
      display: 'inline-block',
      margin: '2rem auto 0'
    }}>
      <motion.a
        href="http://wa.me/+919966406405"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat with us on WhatsApp"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '60px',
          height: '60px',
          backgroundColor: '#25D366',
          color: 'white',
          borderRadius: '50%',
          boxShadow: '0 4px 10px rgba(0,0,0,0.2)',
          position: 'relative',
        }}
      >
        <FaWhatsapp size={32} />
        <span className="pulse-ring"></span>
      </motion.a>
    </div>
  );
};

export default WhatsAppButton;
