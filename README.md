# 🎓 Smart Study Buddy

> An AI-powered study assistant for school students from **Class 6 to Class 12**.

Enter any topic, chapter name, or question — get instant:
- 📖 Clear, easy-to-understand explanation
- 🎯 Key point summary
- 🧠 Short revision quiz with expandable answers
- 💡 Memory tips and formulas

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- npm

### 1. Clone / Download the project

```bash
cd smart-study-buddy
```

### 2. Start the Backend

```bash
cd backend
npm install
npm run dev
# Server runs at http://localhost:5000
```

### 3. Start the Frontend (new terminal)

```bash
cd frontend
npm install
npm run dev
# App runs at http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) in your browser. ✅

---

## 📁 Project Structure

```
smart-study-buddy/
├── README.md
├── frontend/               # React + Vite + Tailwind CSS
│   ├── index.html
│   ├── vite.config.js      # Proxies /api → localhost:5000
│   ├── tailwind.config.js
│   └── src/
│       ├── App.jsx         # Root layout and state
│       ├── index.css       # Global styles
│       ├── components/
│       │   ├── Hero.jsx            # Landing hero section
│       │   ├── StudyForm.jsx       # Class/subject/topic inputs
│       │   ├── ResultSection.jsx   # Assembles result cards
│       │   ├── ExplanationCard.jsx
│       │   ├── KeyPointsCard.jsx
│       │   ├── QuizCard.jsx        # Expandable quiz answers
│       │   ├── MemoryTipsCard.jsx
│       │   ├── LoadingSkeleton.jsx # Skeleton loader
│       │   └── EmptyState.jsx      # Initial empty prompt
│       ├── hooks/
│       │   └── useStudyBuddy.js    # Form + API logic
│       └── utils/
│           └── api.js              # fetch wrapper
└── backend/
    ├── server.js           # Express API server
    └── data/
        └── mockResponses.js # Subject/topic mock data
```

---

## 🔌 API Reference

### `POST /api/generate`

**Request body:**
```json
{
  "class": "10",
  "subject": "Science",
  "topic": "Photosynthesis"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "class": "10",
    "subject": "Science",
    "topic": "Photosynthesis",
    "explanation": "...",
    "keyPoints": ["...", "..."],
    "quiz": [
      { "question": "...", "answer": "..." }
    ],
    "memoryTips": ["...", "..."],
    "generatedAt": "2026-05-09T..."
  }
}
```

**Health check:** `GET /api/health`

---

## 📚 Supported Subjects

| Subject | Topic Examples |
|---|---|
| Mathematics | Pythagoras, Algebra, Geometry |
| Science | Photosynthesis, Newton's Laws |
| Physics | Ohm's Law, Motion, Energy |
| Chemistry | Acids & Bases, Periodic Table |
| Biology | Cell Biology, DNA, Ecosystems |
| History | Independence Movement, Mughals |
| Geography | Monsoon, Himalayas, Latitude |
| English | Grammar, Comprehension, Essay |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite 6 |
| Styling | Tailwind CSS 3 |
| Backend | Node.js + Express |
| Data | Structured mock responses |
| HTTP | Vite dev proxy → Express |

---

## 🌐 Deployment

### Backend → Render

1. Push `backend/` to a GitHub repo (`.gitignore` is already included)
2. Create a **Web Service** on [render.com](https://render.com)
3. Build command: `npm install`
4. Start command: `node server.js`
5. Note your Render URL (e.g. `https://ssb-backend.onrender.com`)

### Frontend → Vercel

1. Push `frontend/` to a GitHub repo (`.gitignore` is already included)
2. Import project on [vercel.com](https://vercel.com)
3. In Vercel project settings → **Environment Variables**, add:
   ```
   VITE_API_URL = https://ssb-backend.onrender.com
   ```
   *(Do NOT include a trailing slash. Do NOT add `/api` — it's appended automatically.)*
4. Vercel will auto-deploy. Open your Vercel URL — it's live! ✅

> [!NOTE]
> For local dev, `VITE_API_URL` is not needed. Vite proxies `/api` → `http://localhost:5000` automatically.

---

## 🎯 Design Decisions

- **Mock data over real AI**: Works instantly with zero API keys. Swap `mockResponses.js` for a real Gemini/OpenAI call when ready.
- **Vite proxy**: Avoids CORS issues in development; no env var config needed locally.
- **Single API endpoint**: Keeps the backend surface area minimal and easy to reason about.
- **Custom hook**: `useStudyBuddy.js` separates all logic from UI, making components clean and testable.

---

*Built with ❤️ for students · Smart Study Buddy*
