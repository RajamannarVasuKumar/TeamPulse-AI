export function explainScore(issues, scoreData) {
  if (!issues || issues.length === 0) {
    return {
      title: 'No data to explain',
      reasons: ['No Jira issues found in this project.'],
      suggestions: ['Click Load Sample Sprint Data to see a live demo.']
    };
  }

  const reasons = [];
  const suggestions = [];

  if (scoreData.overdueBlockers > 0) {
    reasons.push(`-${scoreData.overdueBlockers * 6} pts: ${scoreData.overdueBlockers} blocker bugs overdue`);
    suggestions.push(`Fix ${scoreData.overdueBlockers} overdue blockers first - highest impact.`);
  }

  if (scoreData.overdue > 0) {
    reasons.push(`-${scoreData.overdue * 4} pts: ${scoreData.overdue} issues overdue`);
    suggestions.push(`Review ${scoreData.overdue} overdue issues in today's standup.`);
  }

  if (scoreData.completionRate >= 70) {
    reasons.push(`+${scoreData.completionBonus} pts: ${scoreData.completionRate}% completion rate`);
  } else if (scoreData.completionRate < 40) {
    reasons.push(`Low completion: Only ${scoreData.completionRate}% issues done`);
    suggestions.push('Sprint scope is too large. Move low priority items to next sprint.');
  }

  if (scoreData.blockers > 0 && scoreData.overdueBlockers === 0) {
    reasons.push(`${scoreData.blockers} blockers active but none overdue yet`);
    suggestions.push('Blockers are under control. Keep daily check on them.');
  }

  if (reasons.length === 0) {
    reasons.push('All issues on track. No penalties applied.');
  }

  if (suggestions.length === 0) {
    suggestions.push('Team is healthy. Maintain current velocity.');
  }

  return {
    title: `Why Score ${scoreData.score}?`,
    score: scoreData.score,
    status: scoreData.status,
    reasons,
    suggestions
  };
}
