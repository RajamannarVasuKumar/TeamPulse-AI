export function calculatePulseScore(issues) {
  if (!issues || issues.length === 0) {
    return {
      score: 0,
      status: 'NO_DATA',
      message: 'No issues found. Click Load Sample Sprint Data.',
      total: 0,
      overdue: 0,
      blockers: 0,
      done: 0,
      inProgress: 0
    };
  }

  let score = 100;
  let overdue = 0;
  let blockers = 0;
  let done = 0;
  let inProgress = 0;
  let overdueBlockers = 0;

  const now = new Date();

  for (const issue of issues) {
    const status = issue.fields?.status?.name || '';
    const priority = issue.fields?.priority?.name || '';
    const dueDate = issue.fields?.duedate ? new Date(issue.fields.duedate) : null;
    const lowerStatus = status.toLowerCase();

    if (lowerStatus.includes('done') || lowerStatus.includes('closed')) {
      done++;
    } else {
      inProgress++;
    }

    if (priority.toLowerCase() === 'highest' || priority.toLowerCase() === 'blocker') {
      blockers++;
    }

    if (dueDate && dueDate < now && !lowerStatus.includes('done')) {
      overdue++;
      if (priority.toLowerCase() === 'highest' || priority.toLowerCase() === 'blocker') {
        overdueBlockers++;
      }
    }
  }

  const overduePenalty = Math.min(overdue * 4, 40);
  const blockerPenalty = Math.min(overdueBlockers * 6, 30);
  const completionRate = done / issues.length;
  const completionBonus = Math.round(completionRate * 10);

  score = score - overduePenalty - blockerPenalty + completionBonus;
  score = Math.max(0, Math.min(100, Math.round(score)));

  let status = 'HEALTHY';
  if (score < 50) status = 'CRITICAL';
  else if (score < 70) status = 'AT_RISK';
  else if (score < 85) status = 'WATCH';

  return {
    score,
    status,
    total: issues.length,
    overdue,
    blockers,
    overdueBlockers,
    done,
    inProgress,
    completionRate: Math.round(completionRate * 100),
    overduePenalty,
    blockerPenalty,
    completionBonus
  };
}
