import React from 'react';
import { motion } from 'framer-motion';

const ProgressBar = ({ progress, height = '12px', color = 'var(--primary)' }) => {
  return (
    <div style={{ 
      width: '100%', 
      height, 
      backgroundColor: 'var(--surface-light)', 
      borderRadius: '50px',
      overflow: 'hidden',
      position: 'relative',
      margin: '10px 0'
    }}>
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${progress}%` }}
        transition={{ type: 'spring', stiffness: 50, damping: 20 }}
        style={{
          height: '100%',
          backgroundColor: color,
          borderRadius: '50px',
          boxShadow: `0 0 15px ${color}80`
        }}
      />
    </div>
  );
};

export default ProgressBar;