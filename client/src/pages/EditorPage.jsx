import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { addEdge, Background, Controls, ReactFlow, useEdgesState, useNodesState } from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { useAuth } from '../context/AuthContext.jsx';
import { getProject, updateProject } from '../services/projects.js';
import { validateProject } from '../services/projects.js'; import ValidationPanel from '../components/ValidationPanel.jsx';
import { analyzeProject } from '../services/projects.js';import AIAnalysisPanel from '../components/AIAnalysisPanel.jsx';

const componentTypes = ['Client', 'Web App', 'Mobile App', 'API Server', 'Load Balancer', 'Database', 'Cache', 'Queue', 'External API', 'Authentication Service'];

export default function EditorPage() {
  const { projectId } = useParams();
  const { token } = useAuth();
  const [project, setProject] = useState(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [status, setStatus] = useState('loading');
  const [validation,setValidation]=useState(null),[validating,setValidating]=useState(false),[validationError,setValidationError]=useState('');
  const[analysis,setAnalysis]=useState(null),[analyzing,setAnalyzing]=useState(false),[analysisError,setAnalysisError]=useState('');

  useEffect(() => {
    getProject(token, projectId)
      .then(({ project: loadedProject }) => {
        setProject(loadedProject);
        setNodes(loadedProject.components.map((component) => ({
          id: component.id, position: component.position,
          data: { ...component, label: `${component.name} (${component.technology || component.type})` },
        })));
        setEdges(loadedProject.connections.map((connection) => ({ ...connection, label: connection.label || connection.protocol })));
        setStatus('ready');
      })
      .catch(() => setStatus('error'));
  }, [projectId, setEdges, setNodes, token]);

  function addComponent(type) {
    const id = crypto.randomUUID();
    setNodes((current) => [...current, {
      id, position: { x: 100 + current.length * 30, y: 100 + current.length * 30 },
      data: { id, type, name: `New ${type}`, technology: '', description: '', label: `New ${type} (${type})` },
    }]);
  }

  function updateSelected(field, value) {
    setNodes((current) => current.map((node) => node.id === selectedNode.id ? {
      ...node, data: { ...node.data, [field]: value, label: `${field === 'name' ? value : node.data.name} (${field === 'technology' ? value : node.data.technology || node.data.type})` },
    } : node));
    setSelectedNode((current) => ({ ...current, data: { ...current.data, [field]: value } }));
  }

  async function save() {
    setStatus('saving');
    try {
      const components = nodes.map((node) => ({ id: node.id, type: node.data.type, name: node.data.name, technology: node.data.technology, description: node.data.description, position: node.position, configuration: {} }));
      const connections = edges.map((edge) => ({ id: edge.id, source: edge.source, target: edge.target, protocol: edge.data?.protocol || 'HTTPS', label: edge.label || '' }));
      const { project: savedProject } = await updateProject(token, projectId, { name: project.name, description: project.description, components, connections });
      setProject(savedProject); setStatus('saved');
    } catch { setStatus('error'); }
  }
  async function validate(){setValidating(true);setValidationError('');try{setValidation(await validateProject(token,projectId))}catch(e){setValidationError(e.message||'Validation failed.')}finally{setValidating(false)}}
  async function analyze(){setAnalyzing(true);setAnalysisError('');try{const r=await analyzeProject(token,projectId);setAnalysis(r.aiAnalysis)}catch(e){setAnalysisError(e.message||'AI analysis failed. Please try again.')}finally{setAnalyzing(false)}}

  if (status === 'loading') return <main className="content"><p>Loading project…</p></main>;
  if (status === 'error') return <main className="content"><p className="form-error">Project unavailable or save failed.</p><Link to="/dashboard">Back to dashboard</Link></main>;
  return <main className="editor"><aside><Link to="/dashboard">← Dashboard</Link><h3>Components</h3>{componentTypes.map((type) => <button key={type} onClick={() => addComponent(type)}>{type}</button>)}<button onClick={save} disabled={status === 'saving'}>{status === 'saving' ? 'Saving…' : 'Save architecture'}</button><button onClick={validate} disabled={validating}>Validate Architecture</button><button onClick={analyze} disabled={analyzing}>Analyze with AI</button>{status === 'saved' && <p>Saved successfully.</p>}</aside><section><ReactFlow nodes={nodes} edges={edges} onNodesChange={onNodesChange} onEdgesChange={onEdgesChange} onConnect={(params) => setEdges((current) => addEdge({ ...params, id: crypto.randomUUID(), label: 'HTTPS' }, current))} onNodeClick={(_, node) => setSelectedNode(node)} onNodesDelete={() => setSelectedNode(null)} fitView><Background /><Controls /></ReactFlow></section><aside>{selectedNode && <>{['name', 'technology', 'description'].map((field) => <label key={field}>{field}<input value={selectedNode.data[field] || ''} onChange={(event) => updateSelected(field, event.target.value)} /></label>)}</>}<ValidationPanel result={validation} loading={validating} error={validationError} onSelect={(ids)=>setNodes(n=>n.map(x=>({...x,selected:ids.includes(x.id)})))}/><AIAnalysisPanel analysis={analysis} loading={analyzing} error={analysisError}/></aside></main>;
}
