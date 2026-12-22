# TeamPulse AI - System Design

## 1. Problem Statement

Software teams fail releases not because of lack of effort, but because risks are invisible until too late.
- Overdue blockers are found on release day
- One overloaded developer silently burns out
- One person holds critical knowledge - Bus Factor risk
- Managers spend hours making weekly reports manually

TeamPulse AI solves this by making risk visible, explainable, and actionable in real time.

## 2. High Level Architecture

User - Jira Issue Panel / Rovo Chat
  |
  v
Frontend - src/frontend/index.jsx
- Dashboard UI
- Load Sample / Real Data Buttons
- Voice Pulse Button
  |
  v
Forge Resolver - src/index.js
- getPulse / getSamplePulse
- rebalanceTasks
- generateReport
  |
    + Pulse Engine - Score 0-100
    + Explain Engine - Why This Score
    + Risk Radar - Release Fail Percent
    + Teamwork Graph - Bus Factor + Silos
    + Rovo Actions - Real Jira Reassign
    + Confluence Report - Auto Page Create
    + Voice Pulse - Web Speech API
  |
  v
Atlassian Platform
- Jira API - Issues, Assignee, Comments
- Confluence API - Pages, Spaces
- Rovo Agent - Natural Language Actions

## 3. Data Flow

1. User opens Jira Issue - TeamPulse Panel loads
2. User clicks Load Sample Sprint Data - Demo Seeder returns 12 realistic issues
3. Pulse Engine calculates Score: 100 - Overdue Penalty - Blocker Penalty + Completion Bonus
4. Explain Engine converts math into human reasons: -24 pts, 4 blockers overdue
5. Risk Radar converts Score + Overdue Ratio into Release Fail Percent + Root Cause
6. Teamwork Graph counts tasks per person - Bus Factor + Top Collaborators + Silos
7. User clicks Rebalance - Rovo Action moves 1 task via Jira API + adds comment
8. User clicks Generate Report - Confluence API creates Weekly Report page
9. User clicks Voice Pulse - Web Speech API speaks 30s summary, no external API needed

## 4. Core Algorithms

### 4.1 TeamPulse Score

Score = 100
Score minus min(Overdue x 4, 40)
Score minus min(OverdueBlockers x 6, 30)
Score plus round(CompletionRate x 10)
Score = clamp Score 0 to 100

Status:
Score 85 and above = HEALTHY
Score 70 to 84 = WATCH
Score 50 to 69 = AT_RISK
Score below 50 = CRITICAL

### 4.2 Release Failure Prediction

Fail Percent = OverdueRatio x 40
Fail Percent plus BlockerRatio x 100
Fail Percent plus IncompleteRatio x 25
Fail Percent plus Score Penalty - 20 if Score below 50, 10 if Score below 70
Fail Percent = clamp 0 to 95

Level:
70 and above = CRITICAL
45 to 69 = HIGH
25 to 44 = MEDIUM
Below 25 = LOW

### 4.3 Teamwork Graph - Bus Factor

For each member:
Share Percent = MemberTasks / TotalTasks x 100
BusFactorPerson = Member with max Share Percent

Risk:
Share 70 and above = CRITICAL
Share 50 and above = HIGH
Share 35 and above = MEDIUM

## 5. Rovo Assignable Agent Design

Rovo is not only Q and A. It performs actions.

Action 1 - Rebalance Workload:
- Find most overloaded developer
- Find least loaded developer
- Call Jira PUT issue assignee
- Call Jira POST issue comment
- Return Issue Key + confirmation

Action 2 - Generate Report:
- Collect Pulse + Risk data
- Call Confluence POST content
- Return Page ID + Title

Safety:
- Only 1 task moved per action, no bulk change
- Never invent issue keys, use only real Jira data
- If no data, ask user to load sample data

## 6. Security and Privacy

- Uses Forge asUser - respects Jira permissions, no admin bypass
- No data stored outside Atlassian, no external database
- No API keys in code, no secrets in repo
- Voice uses browser Web Speech API, audio never leaves device
- Read/Write scopes limited to Jira work + Confluence content only

## 7. Scalability

- Stateless functions, no server to maintain
- Score calculation is O(n) - works for 10 or 10000 issues
- Sample data path is separate, does not affect real data
- Frontend is lightweight React, no heavy libraries

## 8. Failure Handling

- Empty Jira project - Score 0 + Load Sample Data hint, no crash
- Confluence space not found - Return preview, no crash
- Voice not supported - Return text summary
- API error - Resolver returns success false + fallback message

## 9. Future Scope

- Slack / Teams alert when Risk becomes CRITICAL
- Sprint-to-sprint trend graph
- AI suggestion for sprint planning based on past velocity

## 10. File Map - 20 Files

Setup: manifest.yml, package.json, README.md, LICENSE, .gitignore, .forgeignore, SYSTEM_DESIGN.md
Brain: src/index.js, src/pulse-engine.js, src/explain-engine.js, src/risk-radar.js, src/demo-seeder.js, src/confluence-report.js
Frontend: src/frontend/index.jsx, src/frontend/styles.css
Agent + Graph + Voice: src/rovo-agent.js, src/rovo-actions.js, src/teamwork-graph.js, src/voice-pulse.js
Demo: demo/index.html
