import React from 'react';
import { motion } from 'framer-motion';

const defaultColors = [
  '#EAF4FF', '#F0FDF4', '#FFFBEB', '#FFF7ED', '#F5F3FF', '#F0FDFA'
];

const ServiceCard = ({ iconName, title, description, index = 0, customIcon }) => {
  const bgColor = defaultColors[index % defaultColors.length];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="svc"
    >
      <div className="svc-icon" style={{ background: bgColor }}>
        {customIcon || '🎓'}
      </div>
      <div className="svc-t">{title}</div>
      <div className="svc-d">{description}</div>
    </motion.div>
  );
};

export default ServiceCard;
