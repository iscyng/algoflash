# ⚡ AlgoFlash

**LeetCode Mastery in Your Pocket** — A mobile-first flashcard app for mastering algorithms through spaced repetition.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)

## 🚀 Quick Start

### Prerequisites

- **Node.js 18+** — [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

### Run the Demo

```bash
# 1. Clone the repo
git clone https://github.com/yourusername/algoflash.git
cd algoflash

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open **http://localhost:3000** in your browser.

### View on Mobile

To test on your phone (same WiFi network):

```bash
npm run dev -- -H 0.0.0.0
```

Then open `http://YOUR_COMPUTER_IP:3000` on your phone.

Find your IP:
- **Mac:** `ipconfig getifaddr en0`
- **Windows:** `ipconfig` → look for IPv4 Address
- **Linux:** `hostname -I`

## 📱 Features

| Feature | Description |
|---------|-------------|
| **Daily Deck** | Tinder-style swipe interface for flashcard review |
| **Spaced Repetition** | SM-2 algorithm schedules reviews for optimal retention |
| **Flip Cards** | Front shows problem, back reveals solution + intuition |
| **Multi-Language** | Solutions in Python, TypeScript, Java, C++ |
| **Problem Library** | Search & filter by difficulty and pattern tags |
| **Streak Tracker** | GitHub-style activity heatmap |

## 🗂️ Pages

| Route | Description |
|-------|-------------|
| `/` | Home dashboard |
| `/study` | Daily Deck — swipe through due cards |
| `/library` | Browse all problems |
| `/library/[slug]` | Individual problem view |
| `/profile` | Stats & settings |
| `/login` | Auth page (demo mode) |

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **UI Components:** Radix UI
- **Code Highlighting:** react-syntax-highlighter

## 📁 Project Structure

```
src/
├── app/                  # Pages (Next.js App Router)
├── components/
│   ├── ui/              # Base components (Button, Card, etc.)
│   ├── flashcard.tsx    # Flip card component
│   ├── swipe-deck.tsx   # Swipeable card stack
│   └── ...
└── lib/
    ├── sm2.ts           # Spaced repetition algorithm
    ├── mock-data.ts     # Sample problems (no backend needed)
    └── utils.ts
```

## 🎯 Demo Data

The app comes with **10 classic LeetCode problems** pre-loaded:

- Two Sum
- Valid Parentheses
- Maximum Subarray
- Merge Two Sorted Lists
- Best Time to Buy and Sell Stock
- Longest Substring Without Repeating Characters
- Binary Tree Level Order Traversal
- Climbing Stairs
- Container With Most Water
- LRU Cache

No database setup required — everything runs locally with mock data.

## 📄 License

MIT
