import React from 'react';
import { Award, Shield, Zap, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const BadgeSystem = ({ progress }) => {
  const milestones = [
    { threshold: 25, icon: <Zap size={16} />, label: 'Starter', color: '#6366f1' },
    { threshold: 50, icon: <Shield size={16} />, label: 'Consistent', color: '#a855f7' },
    { threshold: 75, icon: <Star size={16} />, label: 'Expert', color: '#ec4899' },
    { threshold: 100, icon: <Award size={16} />, label: 'Master', color: '#22c55e' }
  ];

  return (
    <div style={{ display: 'flex', gap: '8px', marginTop: '12px', flexWrap: 'wrap' }}>
      {milestones.map((milestone, index) => {
        const isEarned = progress >= milestone.threshold;
        return (
          <motion.div
            key={index}
            initial={false}
            animate={{ 
              scale: isEarned ? 1 : 0.8,
              opacity: isEarned ? 1 : 0.3,
              filter: isEarned ? 'grayscale(0%)' : 'grayscale(100%)'
            }}
            style={{
              padding: '6px 10px',
              borderRadius: '12px',
              backgroundColor: isEarned ? `${milestone.color}20` : 'var(--surface-light)',
              border: `1px solid ${isEarned ? milestone.color : 'transparent'}`,
              color: isEarned ? milestone.color : 'var(--text-muted)',
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.75rem',
              fontWeight: 600
            }}
            title={isEarned ? `Earned: ${milestone.label}` : `Locked: ${milestone.threshold}%`}
          >
            {milestone.icon}
            {milestone.label}
          </motion.div>
        );
      })}
    </div>
  );
};

export default BadgeSystem;
