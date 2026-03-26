import React, { useState } from 'react';
import { motion } from 'framer-motion';

const testColors = ['#1A6FD4', '#0D9488', '#7C3AED', '#F97316'];

const TestimonialCard = ({ quote, name, university, initials, index = 0 }) => {
  const [expanded, setExpanded] = useState(false);
  const avatarColor = testColors[index % testColors.length];
  
  const maxLength = 140;
  const isLong = quote.length > maxLength;
  const displayQuote = (expanded || !isLong) ? quote : quote.slice(0, maxLength) + '...';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="testi"
    >
      <div className="stars">★★★★★</div>
      <p className="testi-q">
        "{displayQuote}"
        {isLong && (
          <span 
            onClick={() => setExpanded(!expanded)} 
            style={{ color: 'var(--blue)', fontSize: '13px', fontWeight: '700', cursor: 'pointer', marginLeft: '6px' }}
          >
            {expanded ? 'Show Less' : 'Read More'}
          </span>
        )}
      </p>
      <div className="testi-by">
        <div className="avatar" style={{ background: avatarColor }}>{initials}</div>
        <div>
          <div className="t-name">{name}</div>
          <div className="t-uni">{university}</div>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
