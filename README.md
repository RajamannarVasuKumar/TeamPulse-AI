# TeamPulse AI - Predict Release Failure Before It Happens

TeamPulse AI is an autonomous engineering command center for Jira + Confluence + Rovo.
It predicts release failure, detects burnout, maps collaboration bottlenecks, and rebalances workload automatically.

## Live Demo

Live App: https://teampulse-ai.atlassian.net
Demo Video: https://youtu.be/teampulse-demo

## How To Test in 60 Seconds

1. Install app in Jira
2. Open any Jira Issue -> Click TeamPulse AI panel
3. Click Load Sample Sprint Data
4. See TeamPulse Score, Release Fail %, Why This Score?
5. Click Play 30s Executive Voice Pulse
6. Open Rovo -> Ask "Rebalance overloaded developer tasks"
7. See task assignee change + comment added

## Features

- TeamPulse Score (0-100): Explainable AI - Why this score?
- Risk Radar: Release Fail % with root cause
- Burnout Detector: Developer at 145% capacity alert
- Teamwork Graph: Bus Factor, Isolated Silos, Top Collaborators
- Rovo Assignable Agent: Real Jira reassign + Confluence report
- Voice Pulse: 30s Executive Summary with Web Speech fallback
- Auto Confluence Report: Weekly Pulse Report in 1 click

## Architecture - 18 Files

### Setup - 6 Files
- manifest.yml - Forge App + Rovo Agent + Permissions
- package.json - Dependencies + Scripts
- README.md - Setup + Test Guide
- LICENSE - MIT License
- .gitignore - Ignore node_modules
- .forgeignore - Ignore files for Forge deploy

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

Total = 6 + 6 + 2 + 4 = 18 Files

## Tech Stack

Atlassian Forge, Jira API, Confluence API, Rovo Agent, React, Node.js 22, Web Speech API

## Setup

```bash
npm install
forge register
forge deploy
forge install
