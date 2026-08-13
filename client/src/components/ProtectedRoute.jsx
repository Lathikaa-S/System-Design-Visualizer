import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute({ children }) {
  const { status } = useAuth();
  if (status === 'loading') return <main className="content"><p>Loading account…</p></main>;
  return status === 'authenticated' ? children : <Navigate to="/login" replace />;
}
