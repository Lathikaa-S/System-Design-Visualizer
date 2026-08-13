import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { getTeams } from '../services/auth.js';

export default function ProfilePage() {
  const { user, token } = useAuth();
  const [teams, setTeams] = useState([]);
  const [state, setState] = useState('loading');

  useEffect(() => {
    getTeams(token)
      .then(({ teams: responseTeams }) => { setTeams(responseTeams); setState('ready'); })
      .catch(() => setState('error'));
  }, [token]);

  return <main className="content"><p className="eyebrow">Profile</p><h1>{user.name}</h1><p>{user.email}</p><h2>Teams</h2>{state === 'loading' && <p>Loading teams…</p>}{state === 'error' && <p className="form-error">Unable to load teams.</p>}{state === 'ready' && (teams.length ? <ul>{teams.map((team) => <li key={team.id}>{team.name} — {team.role}</li>)}</ul> : <p>You are not a member of a team yet.</p>)}</main>;
}
