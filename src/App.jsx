import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProgressProvider } from './context/ProgressContext';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Login from './pages/Login';
import { LogOut } from 'lucide-react';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  return currentUser ? children : <Navigate to="/login" />;
};

const Navigation = () => {
  const { currentUser, logout } = useAuth();
  if (!currentUser) return null;

  return (
    <nav className="flex-between" style={{ 
      padding: '1rem 0',
      marginBottom: '1rem',
      gap: '1rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <div style={{ 
          width: '32px', 
          height: '32px', 
          borderRadius: '8px', 
          background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 700,
          fontSize: '1.2rem'
        }}>
          G
        </div>
        <span style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '-0.02em' }} className="hide-mobile">
          Antigravity <span style={{ color: 'var(--primary)' }}>Tracker</span>
        </span>
      </div>
      <button 
        onClick={logout}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'none',
          border: '1px solid var(--glass-border)',
          color: 'var(--text-muted)',
          padding: '8px 16px',
          borderRadius: '10px',
          cursor: 'pointer',
          fontSize: '0.9rem',
          transition: 'all 0.2s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--error)'}
        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
      >
        <LogOut size={16} /> <span className="hide-small-mobile">Logout</span>
      </button>

      <style>{`
        @media (max-width: 480px) {
          .hide-mobile { display: none; }
          .hide-small-mobile { display: none; }
        }
      `}</style>
    </nav>
  );
};

function App() {
  return (
    <AuthProvider>
      <ProgressProvider>
        <Router>
          <main className="app-container">
            <Navigation />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route 
                path="/dashboard" 
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>
        </Router>
      </ProgressProvider>
    </AuthProvider>
  );
}

export default App;