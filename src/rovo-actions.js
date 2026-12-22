import api, { route } from '@forge/api';

export async function rebalanceWorkload(payload) {
  const fromPerson = payload?.fromPerson || 'Ravi Kumar';
  const toPerson = payload?.toPerson || 'Arjun Patel';

  try {
    const searchRes = await api.asUser().requestJira(route`/rest/api/3/search?jql=assignee = "${fromPerson}" AND status != Done&maxResults=10`, {
      headers: { 'Accept': 'application/json' }
    });
    const searchData = await searchRes.json();
    const issues = searchData.issues || [];

    if (issues.length === 0) {
      return {
        success: false,
        message: `No open tasks found for ${fromPerson} to rebalance`,
        moved: 0
      };
    }

    const issueToMove = issues[0];
    const issueKey = issueToMove.key;

    const usersRes = await api.asUser().requestJira(route`/rest/api/3/user/search?query=${toPerson}`, {
      headers: { 'Accept': 'application/json' }
    });
    const users = await usersRes.json();
    const targetUser = users[0];

    if (!targetUser) {
      return { success: false, message: `User ${toPerson} not found`, moved: 0 };
    }

    await api.asUser().requestJira(route`/rest/api/3/issue/${issueKey}/assignee`, {
      method: 'PUT',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ accountId: targetUser.accountId })
    });

    await api.asUser().requestJira(route`/rest/api/3/issue/${issueKey}/comment`, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({
        body: {
          type: 'doc',
          version: 1,
          content: [{
            type: 'paragraph',
            content: [{ type: 'text', text: `TeamPulse AI: Rebalanced from ${fromPerson} to ${toPerson} to reduce burnout and release risk.` }]
          }]
        }
      })
    });

    return {
      success: true,
      message: `Moved ${issueKey} from ${fromPerson} to ${toPerson}`,
      moved: 1,
      issueKey,
      fromPerson,
      toPerson
    };
  } catch (error) {
    return { success: false, message: error.message, moved: 0 };
  }
}
