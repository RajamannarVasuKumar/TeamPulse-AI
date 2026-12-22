import React, { useState } from 'react';
import { invoke } from '@forge/bridge';
import { buildVoiceSummary, playVoicePulse, stopVoicePulse } from '../voice-pulse';

export default function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState('');

  const loadSample = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await invoke('getSamplePulse');
      setData(res);
    } catch (e) {
      setError('Failed to load sample data. Try again.');
    }
    setLoading(false);
  };

  const loadReal = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await invoke('getPulse');
      if (res.success) setData(res);
      else setError(res.error || 'No data found');
    } catch (e) {
      setError('Failed to load Jira data.');
    }
    setLoading(false);
  };

  const handleRebalance = async () => {
    setLoading(true);
    try {
      const res = await invoke('rebalanceTasks', { fromPerson: 'Ravi Kumar', toPerson: 'Arjun Patel' });
      alert(res.result?.message || res.message || 'Rebalance done');
      await loadSample();
    } catch (e) {
      alert('Rebalance failed. Try again.');
    }
    setLoading(false);
  };

  const handleReport = async () => {
    setLoading(true);
    try {
      const res = await invoke('generateReport');
      alert(res.result?.message || res.message || 'Report created');
    } catch (e) {
      alert('Report failed. Try again.');
    }
    setLoading(false);
  };

  const handleVoice = () => {
    if (playing) {
      stopVoicePulse();
      setPlaying(false);
      return;
    }
    const result = playVoicePulse(data, () => setPlaying(false));
    if (result.success) setPlaying(true);
    else alert(result.text);
  };

  const score = data?.score;
  const risk = data?.risk;
  const graph = data?.graph;

  return (
    <div className="teampulse">
      <h1>TeamPulse AI</h1>
      <p className="subtitle">Predict Release Failure Before It Happens</p>

      <div className="buttons">
        <button onClick={loadSample} disabled={loading}>{loading ? 'Loading...' : 'Load Sample Sprint Data'}</button>
        <button onClick={loadReal} disabled={loading}>Load Real Jira Data</button>
      </div>

      {error && <p className="error">{error}</p>}

      {!data && !error && <p className="hint">Click Load Sample Sprint Data to see live demo in 60 seconds.</p>}

      {score && (
        <div>
          <div className="score-card">
            <div className="score-number">{score.score}</div>
            <div>TeamPulse Score / 100</div>
            <div className="status">{score.status} | Release Fail: {risk.failPercent}% - {risk.level}</div>
          </div>

          <div className="card">
            <h3>Why This Score?</h3>
            {data.explanation.reasons.map((r, i) => <p key={i}>• {r}</p>)}
            <h4>What To Do:</h4>
            {data.explanation.suggestions.map((s, i) => <p key={i}>→ {s}</p>)}
          </div>

          <div className="card">
            <h3>Risk Radar</h3>
            <p><b>Root Cause:</b> {risk.rootCause}</p>
            <p><b>Recommendation:</b> {risk.recommendation}</p>
            <p>Overdue: {score.overdue} | Overdue Blockers: {score.overdueBlockers} | Done: {score.done} / {score.total}</p>
          </div>

          <div className="card">
            <h3>Teamwork Graph</h3>
            <p><b>Bus Factor:</b> {graph.busFactorMessage}</p>
            <p><b>Top Collaborators:</b></p>
            {graph.topCollaborators.map((m, i) => <p key={i}>{i + 1}. {m.name} - {m.tasks} tasks ({m.share}%)</p>)}
            {graph.silos.length > 0 && <p><b>Silos:</b> {graph.silos.map(s => s.person).join(', ')}</p>}
          </div>

          <div className="buttons">
            <button onClick={handleVoice}>{playing ? 'Stop Voice Pulse' : 'Play 30s Executive Voice Pulse'}</button>
            <button onClick={handleRebalance}>Rebalance Overloaded Tasks</button>
            <button onClick={handleReport}>Generate Weekly Report</button>
          </div>
        </div>
      )}
    </div>
  );
}
