import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { createProject, deleteProject, getProjectStats, listProjects } from '../services/projects.js';

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, logout, token } = useAuth();
  const [projects, setProjects] = useState([]);
  const [stats, setStats] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState('');
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([listProjects(token), getProjectStats(token)])
      .then(([projectResult, statsResult]) => {
        if (!active) return;
        setProjects(projectResult.projects); setStats(statsResult.stats); setStatus('ready');
      })
      .catch((requestError) => {
        if (!active) return;
        setError(requestError.message); setStatus('error');
      });
    return () => { active = false; };
  }, [token]);

  async function create(event) {
    event.preventDefault(); setError(''); setSubmitting(true);
    try {
      const result = await createProject(token, { name, description, components: [], connections: [] });
      navigate(`/projects/${result.project._id}/editor`);
    } catch (requestError) { setError(requestError.message || 'Unable to create project.'); }
    finally { setSubmitting(false); }
  }

  async function remove(id) {
    if (!window.confirm('Delete this project? This cannot be undone.')) return;
    setError('');
    try {
      await deleteProject(token, id);
      setProjects((current) => current.filter((project) => project._id !== id));
      setStats((current) => current ? { ...current, projects: Math.max(0, current.projects - 1) } : current);
    } catch (requestError) { setError(requestError.message || 'Unable to delete project.'); }
  }

  function handleLogout() { logout(); navigate('/login'); }
  return (
    <main className="content dashboard">
      <p className="eyebrow">Dashboard</p><h1>Hello, {user.name}</h1>
      {stats && <p className="status">{stats.projects} projects · {stats.components} components · {stats.connections} connections</p>}
      <form className="auth-form" onSubmit={create}>
        <label>Project name<input maxLength="120" value={name} onChange={(event) => setName(event.target.value)} required /></label>
        <label>Description<input maxLength="1000" value={description} onChange={(event) => setDescription(event.target.value)} /></label>
        <button disabled={submitting}>{submitting ? 'Creating…' : 'Create project'}</button>
      </form>
      {error && <p className="form-error" role="alert">{error}</p>}
      {status === 'loading' ? <p>Loading projects…</p> : status === 'error' ? <button onClick={() => window.location.reload()}>Retry</button> : projects.length ? (
        <ul className="project-list">{projects.map((project) => <li key={project._id}><div><strong>{project.name}</strong><span>{project.description || 'No description'}</span></div><button onClick={() => navigate(`/projects/${project._id}/editor`)}>Open</button><button className="danger" onClick={() => remove(project._id)}>Delete</button></li>)}</ul>
      ) : <p>No projects yet. Create one to start designing.</p>}
      <button className="secondary" onClick={handleLogout}>Log out</button>
    </main>
  );
}
