import React, { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router-dom';
import { getHealth } from './services/api.js';
import PlaceholderPage from './pages/PlaceholderPage.jsx';
import AuthPage from './pages/AuthPage.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import EditorPage from './pages/EditorPage.jsx';

function HomePage() {
  const [backendStatus, setBackendStatus] = useState('Checking backend…');

  useEffect(() => {
    let active = true;

    getHealth()
      .then(() => {
        if (active) setBackendStatus('Backend: Connected');
      })
      .catch(() => {
        if (active) setBackendStatus('Backend: Unavailable');
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="content">
      <p className="eyebrow">Interactive architecture workspace</p>
      <h1>System Design Visualizer</h1>
      <p>Model, save, validate, and review system architectures as connected components.</p>
      <p className="status" aria-live="polite">{backendStatus}</p>
    </main>
  );
}

export default function App() {
  return (
    <>
      <header className="site-header">
        <Link to="/">System Design Visualizer</Link>
        <nav aria-label="Primary navigation">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/profile">Profile</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<AuthPage mode="login" />} />
        <Route path="/register" element={<AuthPage mode="register" />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/projects/:projectId/editor" element={<ProtectedRoute><EditorPage /></ProtectedRoute>} />
        <Route path="/projects/:projectId/analysis" element={<PlaceholderPage title="Architecture analysis" />} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="*" element={<PlaceholderPage title="Page not found" />} />
      </Routes>
    </>
  );
}
