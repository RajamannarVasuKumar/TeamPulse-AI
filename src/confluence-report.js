import api, { route } from '@forge/api';
import { getSampleData } from './demo-seeder';
import { calculatePulseScore } from './pulse-engine';
import { calculateRisk } from './risk-radar';

export async function generateWeeklyReport() {
  try {
    const issues = getSampleData();
    const scoreData = calculatePulseScore(issues);
    const risk = calculateRisk(issues, scoreData);
    const today = new Date().toISOString().split('T')[0];

    const content = `<h1>TeamPulse Weekly Report - ${today}</h1>
<p><strong>TeamPulse Score:</strong> ${scoreData.score}/100 - ${scoreData.status}</p>
<p><strong>Release Fail Chance:</strong> ${risk.failPercent}% - ${risk.level}</p>
<p><strong>Root Cause:</strong> ${risk.rootCause}</p>
<p><strong>Recommendation:</strong> ${risk.recommendation}</p>
<h2>Sprint Summary</h2>
<ul>
<li>Total Issues: ${scoreData.total}</li>
<li>Done: ${scoreData.done}</li>
<li>In Progress: ${scoreData.inProgress}</li>
<li>Overdue: ${scoreData.overdue}</li>
<li>Overdue Blockers: ${scoreData.overdueBlockers}</li>
<li>Completion Rate: ${scoreData.completionRate}%</li>
</ul>
<p><em>Generated automatically by TeamPulse AI</em></p>`;

    const spacesRes = await api.asUser().requestConfluence(route`/wiki/rest/api/space?limit=1`, {
      headers: { 'Accept': 'application/json' }
    });
    const spacesData = await spacesRes.json();
    const spaceKey = spacesData.results?.[0]?.key;

    if (!spaceKey) {
      return { success: false, message: 'No Confluence space found', preview: content };
    }

    const createRes = await api.asUser().requestConfluence(route`/wiki/rest/api/content`, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'page',
        title: `TeamPulse Weekly Report - ${today}`,
        space: { key: spaceKey },
        body: { storage: { value: content, representation: 'storage' } }
      })
    });

    const created = await createRes.json();

    return {
      success: true,
      message: `Weekly report created in Confluence space ${spaceKey}`,
      pageId: created.id,
      pageTitle: created.title,
      preview: content
    };
  } catch (error) {
    return { success: false, message: error.message };
  }
}
