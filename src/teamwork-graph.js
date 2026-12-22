export function analyzeTeamworkGraph(issues) {
  if (!issues || issues.length === 0) {
    return {
      busFactor: 'Unknown',
      busFactorRisk: 'No data',
      silos: [],
      topCollaborators: [],
      message: 'No data to analyze'
    };
  }

  const memberCount = {};
  const memberDone = {};

  for (const issue of issues) {
    const name = issue.fields?.assignee?.displayName || 'Unassigned';
    memberCount[name] = (memberCount[name] || 0) + 1;
    const status = (issue.fields?.status?.name || '').toLowerCase();
    if (status.includes('done') || status.includes('closed')) {
      memberDone[name] = (memberDone[name] || 0) + 1;
    }
  }

  const members = Object.keys(memberCount);
  const total = issues.length;

  let busFactorPerson = '';
  let busFactorPercent = 0;
  for (const name of members) {
    const percent = Math.round((memberCount[name] / total) * 100);
    if (percent > busFactorPercent) {
      busFactorPercent = percent;
      busFactorPerson = name;
    }
  }

  let busFactorRisk = 'LOW';
  if (busFactorPercent >= 70) busFactorRisk = 'CRITICAL';
  else if (busFactorPercent >= 50) busFactorRisk = 'HIGH';
  else if (busFactorPercent >= 35) busFactorRisk = 'MEDIUM';

  const silos = [];
  for (const name of members) {
    const count = memberCount[name];
    const doneCount = memberDone[name] || 0;
    if (count <= 1 && doneCount === 0) {
      silos.push({
        person: name,
        message: `${name} has only ${count} task and no completed work - isolated silo risk`
      });
    }
  }

  const topCollaborators = members
    .map((name) => ({
      name,
      tasks: memberCount[name],
      completed: memberDone[name] || 0,
      share: Math.round((memberCount[name] / total) * 100)
    }))
    .sort((a, b) => b.tasks - a.tasks)
    .slice(0, 3);

  return {
    busFactor: busFactorPerson,
    busFactorPercent,
    busFactorRisk,
    busFactorMessage: busFactorPercent >= 35
      ? `${busFactorPerson} holds ${busFactorPercent}% of tasks - Single Point of Failure`
      : `${busFactorPerson} holds ${busFactorPercent}% - Work is balanced`,
    silos,
    topCollaborators,
    totalMembers: members.length,
    totalTasks: total
  };
}
