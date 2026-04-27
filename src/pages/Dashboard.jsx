import React from 'react';
import { useProgress } from '../context/ProgressContext';
import CourseList from '../components/CourseList';
import ProgressChart from '../components/ProgressChart';
import { LayoutDashboard, TrendingUp, BookOpen, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const { courses } = useProgress();
  
  const totalCourses = courses.length;
  const completedCourses = courses.filter(c => c.progress === 100).length;
  const averageProgress = Math.round(courses.reduce((acc, c) => acc + c.progress, 0) / totalCourses);

  const stats = [
    { label: 'Total Courses', value: totalCourses, icon: <BookOpen />, color: 'var(--primary)' },
    { label: 'Avg. Progress', value: `${averageProgress}%`, icon: <TrendingUp />, color: 'var(--secondary)' },
    { label: 'Completed', value: completedCourses, icon: <CheckCircle />, color: 'var(--success)' },
  ];

  return (
    <div className="fade-in">
      <header className="flex-column-mobile" style={{ 
        marginBottom: '2rem', 
        gap: '1.5rem',
        textAlign: 'center'
      }}>
        <div className="header-text" style={{ flex: 1, textAlign: 'inherit' }}>
          <h1 style={{ fontWeight: 700, marginBottom: '0.5rem' }}>
            Hello, <span style={{ color: 'var(--primary)' }}>Student</span>
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>Keep track of your learning journey and milestones.</p>
        </div>
        <div className="glass-card" style={{ 
          padding: '0.75rem 1.5rem', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          gap: '10px',
          alignSelf: 'center'
        }}>
          <LayoutDashboard size={20} color="var(--primary)" />
          <span style={{ fontWeight: 600 }}>Dashboard</span>
        </div>
      </header>

      <style>{`
        @media (min-width: 768px) {
          header {
            text-align: left !important;
          }
          .glass-card {
            align-self: center !important;
          }
        }
      `}</style>

      {/* Stats Overview */}
      <div className="stats-grid" style={{ marginBottom: '2rem' }}>
        {stats.map((stat, i) => (
          <div key={i} className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div style={{ padding: '12px', borderRadius: '16px', backgroundColor: `${stat.color}20`, color: stat.color }}>
              {stat.icon}
            </div>
            <div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{stat.label}</p>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="responsive-grid dashboard-layout">
        {/* Main Content: Course List */}
        <section>
          <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Your Courses</h2>
          </div>
          <CourseList />
        </section>

        {/* Sidebar: Activity Chart */}
        <aside>
          <div className="glass-card" style={{ height: '100%' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem' }}>Weekly Activity</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
              Average progress across all courses over the last 7 days.
            </p>
            <ProgressChart />
            
            <div style={{ marginTop: '2rem' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '1rem' }}>Learning Tips</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <li style={{ fontSize: '0.85rem', padding: '10px', borderRadius: '12px', backgroundColor: 'var(--surface)' }}>
                  💡 Study for 25 mins, then take a 5 min break.
                </li>
                <li style={{ fontSize: '0.85rem', padding: '10px', borderRadius: '12px', backgroundColor: 'var(--surface)' }}>
                  🎯 Set a specific goal for each session.
                </li>
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Dashboard;