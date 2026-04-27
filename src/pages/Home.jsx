import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Rocket, Shield, BarChart3, ChevronRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="fade-in" style={{ textAlign: 'center', padding: '2rem 0.5rem' }}>
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <h1 style={{ fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1 }}>
          Master Your <span style={{ color: 'var(--primary)' }}>Learning</span> Journey
        </h1>
        <p style={{ fontSize: 'clamp(1rem, 4vw, 1.25rem)', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto 3rem' }}>
          Track your progress, earn achievements, and visualize your growth with our premium online course progress tracker.
        </p>
        
        <div className="flex-column-mobile" style={{ 
          gap: '1rem', 
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <Link to="/login" style={{ 
            width: '100%',
            maxWidth: '300px',
            textDecoration: 'none',
            backgroundColor: 'var(--primary)',
            color: 'white',
            padding: '1rem 2rem',
            borderRadius: '12px',
            fontWeight: 600,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            boxShadow: '0 10px 20px var(--primary-glow)'
          }}>
            Get Started <ChevronRight size={20} />
          </Link>
          <a href="#features" style={{ 
            width: '100%',
            maxWidth: '300px',
            textDecoration: 'none',
            backgroundColor: 'var(--glass)',
            color: 'var(--text)',
            padding: '1rem 2rem',
            borderRadius: '12px',
            fontWeight: 600,
            border: '1px solid var(--glass-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            Learn More
          </a>
        </div>
      </motion.div>

      <style>{`
        @media (min-width: 768px) {
          a, .Link {
            width: auto !important;
          }
        }
      `}</style>

      <div id="features" style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '2rem', 
        marginTop: '6rem' 
      }}>
        {[
          { icon: <BarChart3 color="var(--primary)" />, title: 'Real-time Charts', desc: 'Visualize your progress with beautiful, interactive activity charts.' },
          { icon: <Rocket color="var(--secondary)" />, title: 'Gamified Experience', desc: 'Earn badges and unlock milestones as you complete your courses.' },
          { icon: <Shield color="var(--accent)" />, title: 'Cloud Sync', desc: 'Your progress is securely saved and synced across all your devices.' }
        ].map((feature, i) => (
          <div key={i} className="glass-card" style={{ padding: '2.5rem' }}>
            <div style={{ marginBottom: '1.5rem' }}>{feature.icon}</div>
            <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{feature.title}</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
