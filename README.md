# NeuralChat — AI Chat App

A minimal, beautifully designed AI chat app built with **React + Vite** (frontend) and **Express** (backend), powered by the **OpenAI API**.

## Features
- Chat with GPT-3.5-turbo
- Full chat history (persisted in `localStorage`)
- Loading states & error handling
- Clear chat button
- Dark glassmorphism UI

## Project Structure
```
ai-chat-app/
├── src/
│   ├── main.jsx              # React entry point
│   ├── App.jsx               # Root component + all state
│   ├── App.css               # Layout & header styles
│   ├── index.css             # Global CSS variables & resets
│   └── components/
│       ├── ChatWindow.jsx    # Message list or empty state
│       ├── MessageBubble.jsx # Individual chat bubble
│       ├── LoadingDots.jsx   # Animated typing indicator
│       └── PromptInput.jsx   # Textarea + send button
├── server/
│   └── index.js              # Express API proxy for OpenAI
├── index.html
├── vite.config.js
├── .env.example
└── package.json
```

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Add your OpenAI API key
```bash
cp .env.example .env
```
Then open `.env` and set:
```
OPENAI_API_KEY=sk-...your-key-here...
```

### 3. Run the app
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

## Available Scripts
| Command | Description |
|---|---|
| `npm run dev` | Start frontend (Vite) + backend (Express) together |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |

## Tech Stack
| Layer | Tech |
|---|---|
| Frontend | React 18 + Vite |
| Backend | Express.js |
| AI | OpenAI GPT-3.5-turbo |
| Styling | Vanilla CSS (dark theme) |
| State | React `useState` + `localStorage` |
