import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ children, variant = "main", className = "", style = {}, ...props }) => {
  const cls = `btn-${variant} ${className}`;
  
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cls}
      style={style}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
