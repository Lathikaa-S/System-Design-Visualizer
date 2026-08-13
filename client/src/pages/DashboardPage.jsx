import React,{useEffect,useState}from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import {listProjects,createProject,deleteProject}from '../services/projects.js';

export default function DashboardPage() {
  const navigate = useNavigate(); const { user, logout,token } = useAuth();const[projects,setProjects]=useState([]),[state,setState]=useState('loading'),[name,setName]=useState(''),[description,setDescription]=useState('');useEffect(()=>{listProjects(token).then(r=>{setProjects(r.projects);setState('ready')}).catch(()=>setState('error'))},[token]);async function create(e){e.preventDefault();try{const r=await createProject(token,{name,description,components:[],connections:[]});navigate(`/projects/${r.project._id}/editor`)}catch{setState('error')}}async function remove(id){if(confirm('Delete this project?')){try{await deleteProject(token,id);setProjects(p=>p.filter(x=>x._id!==id))}catch{setState('error')}}}
  function handleLogout() { logout(); navigate('/login'); }

  return <main className="content"><p className="eyebrow">Dashboard</p><h1>Hello, {user.name}</h1><form className="auth-form" onSubmit={create}><input placeholder="Project name" value={name} onChange={e=>setName(e.target.value)} required/><input placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)}/><button>Create project</button></form>{state==='loading'?<p>Loading projects…</p>:state==='error'?<p className="form-error">Unable to load projects.</p>:projects.length?<ul>{projects.map(p=><li key={p._id}><strong>{p.name}</strong> — {p.description} <button onClick={()=>navigate(`/projects/${p._id}/editor`)}>Open</button><button onClick={()=>remove(p._id)}>Delete</button></li>)}</ul>:<p>No projects yet. Create one to start designing.</p>}<button onClick={handleLogout}>Log out</button></main>;
}
