export function getSampleData() {
  const today = new Date();
  const past = (days) => {
    const d = new Date(today);
    d.setDate(d.getDate() - days);
    return d.toISOString().split('T')[0];
  };
  const future = (days) => {
    const d = new Date(today);
    d.setDate(d.getDate() + days);
    return d.toISOString().split('T')[0];
  };

  const makeIssue = (key, summary, status, priority, assignee, duedate) => ({
    key,
    fields: {
      summary,
      status: { name: status },
      priority: { name: priority },
      assignee: { displayName: assignee, accountId: assignee.toLowerCase().replace(' ', '.') },
      duedate
    }
  });

  return [
    makeIssue('TP-1', 'Payment gateway timeout on checkout', 'In Progress', 'Highest', 'Ravi Kumar', past(4)),
    makeIssue('TP-2', 'Login API returns 500 on retry', 'In Progress', 'Highest', 'Ravi Kumar', past(3)),
    makeIssue('TP-3', 'Checkout page crashes on mobile', 'To Do', 'Highest', 'Ravi Kumar', past(5)),
    makeIssue('TP-4', 'Database migration for orders table', 'In Progress', 'Highest', 'Ravi Kumar', past(2)),
    makeIssue('TP-5', 'User profile image upload fails', 'To Do', 'High', 'Priya Sharma', past(2)),
    makeIssue('TP-6', 'Search filter slow for 10k products', 'In Progress', 'High', 'Priya Sharma', past(1)),
    makeIssue('TP-7', 'Email notification template update', 'To Do', 'Medium', 'Arjun Patel', future(2)),
    makeIssue('TP-8', 'Add dark mode to dashboard', 'To Do', 'Low', 'Arjun Patel', future(3)),
    makeIssue('TP-9', 'Fix footer links on landing page', 'Done', 'Low', 'Sneha Reddy', past(1)),
    makeIssue('TP-10', 'Update API documentation', 'Done', 'Low', 'Sneha Reddy', past(1)),
    makeIssue('TP-11', 'Improve onboarding flow', 'Done', 'Medium', 'Sneha Reddy', past(2)),
    makeIssue('TP-12', 'Add unit tests for cart module', 'Done', 'Medium', 'Arjun Patel', past(1))
  ];
}
