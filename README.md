# Sara — AI Weekly Planning Assistant

Sara is an AI-powered weekly planning assistant built with Next.js and Claude. She helps you plan your week, run daily standups, and do weekly reviews through a conversational chat interface.

## Features

- **Weekly Planning** — build a structured Mon–Sun schedule with goals and time blocks
- **Daily Standup** — quick morning check-in to stay on track
- **Weekly Review** — reflect on wins, blockers, and lessons learned
- **Smart Prioritization** — MoSCoW method, energy-aware scheduling, deep work blocks
- **Streaming responses** — real-time word-by-word output from Claude

## Stack

- **Next.js 16** + TypeScript
- **Tailwind CSS v4**
- **Anthropic Claude** (claude-sonnet-4-6) via streaming API

## Getting Started

1. Clone and install:
   ```bash
   git clone https://github.com/kshsn/sara
   cd sara
   npm install
   ```

2. Add your Anthropic API key:
   ```bash
   cp .env.example .env.local
   # Edit .env.local — add your ANTHROPIC_API_KEY
   ```

3. Run:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) and start planning with Sara.

## Environment Variables

| Variable | Description |
|----------|-------------|
| `ANTHROPIC_API_KEY` | Your key from [console.anthropic.com](https://console.anthropic.com) |

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/kshsn/sara&env=ANTHROPIC_API_KEY)
