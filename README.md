# TeamPulse AI - Predict Release Failure Before It Happens

TeamPulse AI is an autonomous engineering command center for Jira + Confluence + Rovo.
It predicts release failure, detects burnout, maps collaboration bottlenecks, and rebalances workload automatically.

## Live Demo

**Live Demo - Click Here:** https://rajamannarvasukumar.github.io/TeamPulse-AI/

**Demo Video - Click Here:** https://youtube.com/shorts/PQudkiV4akY?si=RFuFe6WQUIDDPhdB

**GitHub / Installation:** https://github.com/rajamannarvasukumar/TeamPulse-AI

**System Design -** See SYSTEM_DESIGN.md for full architecture

## How To Test in 60 Seconds

1. Open Live Demo Link above - Click Load Sample Sprint Data
2. See TeamPulse Score 68 - AT_RISK - Release Fail 78 Percent - CRITICAL
3. See Why This Score - Minus 24 pts, 4 blockers overdue
4. See Teamwork Graph - Ravi Kumar holds 33 Percent tasks - Bus Factor risk
5. Click Rebalance - Moves 1 task from overloaded to free developer
6. Click Play 30s Executive Voice Pulse - Speaks summary, no external API
7. Open Rovo - Ask Rebalance overloaded developer tasks - See task assignee change + comment added

## Features - 7 Power Features

- TeamPulse Score (0-100) - Explainable AI - Why this score?
- Risk Radar - Release Fail Percent with root cause + Recommendation
- Burnout Detector - Developer at 145 Percent capacity alert - Overloaded detection
- Teamwork Graph - Bus Factor, Isolated Silos, Top Collaborators
- Rovo Assignable Agent - Real Jira reassign + Confluence report
- Voice Pulse - 30s Executive Summary with Web Speech fallback
- Auto Confluence Report - Weekly Pulse Report in 1 click

## Architecture - 20 Files

### Setup - 7 Files
- manifest.yml - Forge App + Rovo Agent + Permissions
- package.json - Dependencies + Scripts
- README.md - Setup + Test Guide
- LICENSE - MIT License
- .gitignore - Ignore node_modules
- .forgeignore - Ignore files for Forge deploy
- SYSTEM_DESIGN.md - Full System Design - Architecture + Algorithms + Security + Scalability

### Brain - 6 Files
- src/index.js - Resolver + API Entry
- src/pulse-engine.js - Score Calculation
- src/explain-engine.js - Why This Score?
- src/risk-radar.js - Release Failure Prediction
- src/demo-seeder.js - Sample Sprint Data
- src/confluence-report.js - Auto Report

### Frontend - 2 Files
- src/frontend/index.jsx - Dashboard UI
- src/frontend/styles.css - Dashboard Styles

### Rovo + Graph + Voice - 4 Files
- src/rovo-agent.js - Rovo Agent Prompt
- src/rovo-actions.js - Assignable Actions - Reassign Task
- src/teamwork-graph.js - Bus Factor + Silo Detection
- src/voice-pulse.js - Voice Summary

### Live Demo - 1 File
- demo/index.html - Live Demo for Judges - Works on Phone + Laptop, No Setup - Score + Risk + Rebalance + Voice

Total = 7 + 6 + 2 + 4 + 1 = 20 Files

## Core Algorithms

TeamPulse Score:
Score = 100 minus min(Overdue x 4, 40) minus min(OverdueBlockers x 6, 30) plus round(CompletionRate x 10)
Status - 85 and above HEALTHY, 70 to 84 WATCH, 50 to 69 AT_RISK, below 50 CRITICAL

Release Failure Prediction:
Fail Percent = OverdueRatio x 40 plus BlockerRatio x 100 plus IncompleteRatio x 25 plus Score Penalty
Level - 70 and above CRITICAL, 45 to 69 HIGH, 25 to 44 MEDIUM, below 25 LOW

Bus Factor:
Share Percent = MemberTasks / TotalTasks x 100
Risk - Share 70 and above CRITICAL, 50 and above HIGH, 35 and above MEDIUM

## How It Works

User - Jira Issue Panel / Rovo Chat
Frontend - src/frontend/index.jsx - Dashboard UI
Forge Resolver - src/index.js - getPulse, rebalanceTasks, generateReport
Pulse Engine - Score 0 to 100
Explain Engine - Why This Score
Risk Radar - Release Fail Percent
Teamwork Graph - Bus Factor + Silos
Rovo Actions - Real Jira Reassign
Confluence Report - Auto Page Create
Voice Pulse - Web Speech API
Atlassian Platform - Jira API, Confluence API, Rovo Agent

Full Architecture - See SYSTEM_DESIGN.md

## Security and Privacy

- Uses Forge asUser - Respects Jira permissions, no admin bypass
- No data stored outside Atlassian, no external database
- No API keys in code, no secrets in repo
- Voice uses browser Web Speech API, audio never leaves device
- Read/Write scopes limited to Jira work + Confluence content only

## Tech Stack

Atlassian Forge, Jira API, Confluence API, Rovo Agent, React, Node.js 22, Web Speech API, GitHub Pages

## Setup - For Developers With Laptop

Step 1 - npm install
Step 2 - forge register
Step 3 - forge deploy
Step 4 - forge install

For Judges - No Setup Needed - Use Live Demo Link Above

## Team

Built by Rajamannar Vasu Kumar

## License

MIT License - See LICENSE file
