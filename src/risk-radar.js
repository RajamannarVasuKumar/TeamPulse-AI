export function calculateRisk(issues, scoreData) {
  if (!issues || issues.length === 0) {
    return {
      failPercent: 0,
      level: 'UNKNOWN',
      message: 'No data. Load sample data to see risk.',
      rootCause: 'No issues found',
      recommendation: 'Click Load Sample Sprint Data'
    };
  }

  let failPercent = 0;

  const overdueRatio = scoreData.total > 0 ? scoreData.overdue / scoreData.total : 0;
  const blockerRatio = scoreData.total > 0 ? scoreData.overdueBlockers / scoreData.total : 0;
  const incompleteRatio = 1 - scoreData.completionRate / 100;

  failPercent += Math.round(overdueRatio * 40);
  failPercent += Math.round(blockerRatio * 100);
  failPercent += Math.round(incompleteRatio * 25);
  failPercent += scoreData.score < 50 ? 20 : scoreData.score < 70 ? 10 : 0;

  failPercent = Math.max(0, Math.min(95, failPercent));

  let level = 'LOW';
  if (failPercent >= 70) level = 'CRITICAL';
  else if (failPercent >= 45) level = 'HIGH';
  else if (failPercent >= 25) level = 'MEDIUM';

  let rootCause = 'Team is on track';
  let recommendation = 'Maintain current velocity';

  if (scoreData.overdueBlockers > 0) {
    rootCause = `${scoreData.overdueBlockers} overdue blocker bugs are blocking release`;
    recommendation = 'Fix overdue blockers first, then re-check risk';
  } else if (scoreData.overdue > 3) {
    rootCause = `${scoreData.overdue} issues overdue, sprint scope at risk`;
    recommendation = 'Move low priority issues to next sprint';
  } else if (scoreData.completionRate < 40) {
    rootCause = `Only ${scoreData.completionRate}% completed, velocity is low`;
    recommendation = 'Reduce sprint scope or add one developer';
  }

  return {
    failPercent,
    level,
    message: `Release Fail Chance: ${failPercent}%`,
    rootCause,
    recommendation,
    overdueRatio: Math.round(overdueRatio * 100),
    completionRate: scoreData.completionRate
  };
}
