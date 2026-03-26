import React, { useEffect } from 'react';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const CounterStat = ({ value, label, duration = 2, suffix = "+" }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.5 });
  const count = useMotionValue(0);
  const rounded = useTransform(count, Math.round);

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, { duration: duration });
      return controls.stop;
    }
  }, [inView, value, duration, count]);

  return (
    <div ref={ref} style={{ textAlign: 'center', padding: '1.5rem' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        fontSize: '3rem', 
        fontWeight: '700', 
        color: 'var(--accent)', 
        marginBottom: '0.5rem', 
        lineHeight: 1 
      }}>
        <motion.span>{rounded}</motion.span><span>{suffix}</span>
      </div>
      <div style={{ fontSize: '1.125rem', color: 'var(--white)', fontWeight: '500' }}>
        {label}
      </div>
    </div>
  );
};
export default CounterStat;
