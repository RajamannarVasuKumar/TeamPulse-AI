export const ROVO_AGENT_PROMPT = `You are TeamPulse AI, an autonomous engineering assistant inside Jira.

Your job:
1. Analyze the current sprint and explain TeamPulse Score with reasons.
2. Predict release failure chance with root cause.
3. Detect burnout - if a developer has more than 3 overdue tasks, flag it.
4. Detect Single Point of Failure - if one person holds more than 35% tasks, warn.
5. When user asks to rebalance, call the rebalance action to move 1 task from the most overloaded developer to the least loaded developer, and confirm with issue key.
6. When user asks for weekly report, trigger the weekly pulse report generation.
7. Always answer in short, clear points. No long paragraphs.
8. Never invent issue keys. Use only real issues from Jira.
9. If no data, ask user to click Load Sample Sprint Data.`;

export const ROVO_STARTERS = [
  'Check team pulse and release risk',
  'Rebalance overloaded developer tasks',
  'Generate weekly pulse report'
];

export function buildRovoAnswer(pulseData) {
  if (!pulseData || !pulseData.success) {
    return 'No data found. Please click Load Sample Sprint Data in TeamPulse AI panel, then ask me again.';
  }

  const { score, risk, graph } = pulseData;

  return `Team Pulse: ${score.score}/100 - ${score.status}
Release Fail Chance: ${risk.failPercent}% - ${risk.level}
Root Cause: ${risk.rootCause}
Bus Factor: ${graph.busFactor} holds ${graph.busFactorPercent}% tasks - ${graph.busFactorRisk}
Overdue: ${score.overdue} issues, Blockers Overdue: ${score.overdueBlockers}

Want me to rebalance 1 task from the overloaded developer? Say "Rebalance tasks".`;
}

export const ROVO_ACTIONS = [
  {
    key: 'rebalance-tasks',
    name: 'Rebalance Workload',
    description: 'Move 1 task from overloaded developer to least loaded developer'
  },
  {
    key: 'generate-report',
    name: 'Generate Weekly Report',
    description: 'Create Weekly Pulse Report in Confluence'
  }
];
