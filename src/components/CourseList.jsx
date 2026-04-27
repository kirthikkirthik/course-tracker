import React from 'react';
import { useProgress } from '../context/ProgressContext';
import ProgressBar from './ProgressBar';
import BadgeSystem from './BadgeSystem';
import { motion } from 'framer-motion';

const CourseCard = ({ course }) => {
  const { updateProgress } = useProgress();

  return (
    <motion.div 
      layout
      className="glass-card"
      style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
    >
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start',
        gap: '10px',
        flexWrap: 'wrap'
      }}>
        <div style={{ flex: 1, minWidth: '150px' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 600, lineHeight: 1.2 }}>{course.title}</h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>By {course.instructor}</p>
        </div>
        <div style={{ 
          fontSize: '1.25rem', 
          fontWeight: 700, 
          color: 'var(--primary)',
          textShadow: '0 0 10px var(--primary-glow)',
          whiteSpace: 'nowrap'
        }}>
          {course.progress}%
        </div>
      </div>

      <ProgressBar progress={course.progress} />

      <div style={{ marginTop: 'auto' }}>
        <label style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>
          Update Progress
        </label>
        <input
          type="range"
          min="0"
          max="100"
          value={course.progress}
          onChange={(e) => updateProgress(course.id, parseInt(e.target.value))}
          style={{
            width: '100%',
            cursor: 'pointer',
            accentColor: 'var(--primary)',
          }}
        />
      </div>

      <BadgeSystem progress={course.progress} />
    </motion.div>
  );
};

const CourseList = () => {
  const { courses } = useProgress();

  return (
    <div style={{ 
      display: 'grid', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))', 
      gap: '20px',
      marginTop: '20px'
    }}>
      {courses.map(course => (
        <CourseCard key={course.id} course={course} />
      ))}
    </div>
  );
};

export default CourseList;