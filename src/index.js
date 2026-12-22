import Resolver from '@forge/resolver';
import api, { route } from '@forge/api';
import { calculatePulseScore } from './pulse-engine';
import { explainScore } from './explain-engine';
import { calculateRisk } from './risk-radar';
import { getSampleData } from './demo-seeder';
import { analyzeTeamworkGraph } from './teamwork-graph';
import { rebalanceWorkload } from './rovo-actions';
import { generateWeeklyReport } from './confluence-report';

const resolver = new Resolver();

resolver.define('getPulse', async ({ context }) => {
  try {
    const response = await api.asUser().requestJira(route`/rest/api/3/search?jql=project IS NOT EMPTY&maxResults=50`, {
      headers: { 'Accept': 'application/json' }
    });
    const data = await response.json();
    const issues = data.issues || [];
    const scoreData = calculatePulseScore(issues);
    const explanation = explainScore(issues, scoreData);
    const risk = calculateRisk(issues, scoreData);
    const graph = analyzeTeamworkGraph(issues);
    return { success: true, score: scoreData, explanation, risk, graph, totalIssues: issues.length };
  } catch (error) {
    return { success: false, error: error.message, fallback: true };
  }
});

resolver.define('getSamplePulse', async () => {
  const issues = getSampleData();
  const scoreData = calculatePulseScore(issues);
  const explanation = explainScore(issues, scoreData);
  const risk = calculateRisk(issues, scoreData);
  const graph = analyzeTeamworkGraph(issues);
  return { success: true, isSample: true, score: scoreData, explanation, risk, graph, totalIssues: issues.length };
});

resolver.define('rebalanceTasks', async ({ payload }) => {
  try {
    const result = await rebalanceWorkload(payload);
    return { success: true, result };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

resolver.define('generateReport', async () => {
  try {
    const result = await generateWeeklyReport();
    return { success: true, result };
  } catch (error) {
    return { success: false, error: error.message };
  }
});

export const handler = resolver.getDefinitions();
