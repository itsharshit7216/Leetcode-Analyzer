# 🧑‍💻 LeetCode Progress Analyzer

> A **production-ready developer dashboard** that analyzes your LeetCode journey with beautiful charts, difficulty breakdowns, topic insights, and AI-powered recommendations.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-38bdf8?logo=tailwindcss)
![Chart.js](https://img.shields.io/badge/Chart.js-4-ff6384?logo=chartdotjs)

---

## ✨ Features

| Feature | Description |
|---|---|
| 📊 **Statistics Cards** | Total, Easy, Medium, Hard solved with completion bars |
| 🍩 **Difficulty Pie Chart** | Visual breakdown of Easy / Medium / Hard distribution |
| 📊 **Topic Bar Chart** | Top 10 most-solved topic areas (horizontal) |
| 📈 **Submission Trend** | Weekly submission activity over the last 6 months |
| 🤖 **AI Suggestion Engine** | Rule-based recommendations based on your solve profile |
| ✅ **Recent Submissions** | Last 10 accepted submissions |
| 🌑 **Dark Dashboard UI** | GitHub/Linear-inspired dark theme with ambient glows |
| 📱 **Fully Responsive** | Works beautifully on mobile, tablet, and desktop |
| ⚡ **Server-Side Proxy** | Bypasses LeetCode CORS via a Next.js API route |

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: TypeScript 5
- **Styling**: [TailwindCSS v4](https://tailwindcss.com/)
- **Charts**: [Chart.js](https://www.chartjs.org/) + [react-chartjs-2](https://react-chartjs-2.js.org/)
- **API**: LeetCode GraphQL (`https://leetcode.com/graphql`)
- **Font**: Inter (Google Fonts)

---

## 📁 Project Structure

```
leetcode-analyzer/
├── app/
│   ├── api/leetcode/route.ts   # Server-side GraphQL proxy (CORS bypass)
│   ├── layout.tsx              # Root layout + SEO metadata
│   ├── page.tsx                # Main dashboard page
│   └── globals.css             # Global styles + animations
├── components/
│   ├── UsernameInput.tsx        # Search input with keyboard support
│   ├── StatCard.tsx             # Reusable metric card with progress bar
│   ├── DifficultyPieChart.tsx   # Chart.js Doughnut chart
│   ├── TopicBarChart.tsx        # Chart.js horizontal Bar chart
│   ├── SubmissionLineChart.tsx  # Chart.js Line chart with gradient fill
│   ├── SuggestionBox.tsx        # AI recommendation cards
│   └── LoadingSpinner.tsx       # Animated dual-ring spinner
├── hooks/
│   └── useLeetcodeData.ts       # Data fetching hook with status management
├── lib/
│   └── leetcodeApi.ts           # LeetCode GraphQL client + type definitions
└── utils/
    └── suggestionEngine.ts      # Pure function suggestion generator
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Clone the repo
git clone https://github.com/yourname/leetcode-analyzer
cd leetcode-analyzer

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Usage

1. Enter a valid **LeetCode username** in the search box (e.g. `neal_wu`, `tourist`)
2. Click **Analyze** or press **Enter**
3. The dashboard populates with stats, charts, and personalized AI recommendations

---

## 🔧 Configuration

No configuration needed. The app proxies all requests through a Next.js server-side API route at `/api/leetcode?username=<username>`, so no API keys or environment variables are required.

---

## 🌍 Deployment

### Deploy on Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

```bash
npm install -g vercel
vercel
```

### Deploy on any Node host

```bash
npm run build
npm start
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 📸 Screenshots

> _Add screenshots here after running the app locally._

| Landing Page | Dashboard with Data |
|---|---|
| `screenshot-idle.png` | `screenshot-dashboard.png` |

---

## 🤖 AI Suggestion Logic

The suggestion engine (`utils/suggestionEngine.ts`) evaluates:

- **Easy-heavy profile** (>65% Easy) → prompts stepping up
- **Low Medium ratio** (<30%) → recommends Medium topics
- **Zero Hard solved** (after 30+ problems) → encourages first Hard
- **Low Hard ratio** (<10%) → encourages consistency
- **Balanced profile** (Medium ≥ 40%, Hard ≥ 10%) → positive reinforcement
- **Narrow topic range** (<5 topics) → recommends diversification
- **Low calendar activity** (<10 active days) → encourages daily habits
- **High streaks** (30+ active days) → celebrates consistency

---

## 📄 License

MIT — free for personal and commercial use.

---

<div align="center">
  Built with ❤️ using Next.js 14, Chart.js, and TailwindCSS
</div>
