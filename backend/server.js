const express = require('express');
const cors = require('cors');
const { getMockResponse } = require('./data/mockResponses');

const app = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────────────
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. curl, Render health checks)
    if (!origin) return callback(null, true);
    const allowed = [
      'http://localhost:5173',
      'http://127.0.0.1:5173',
      'http://localhost:4173', // vite preview
    ];
    // Allow any Vercel deployment URL
    if (allowed.includes(origin) || origin.endsWith('.vercel.app')) {
      return callback(null, true);
    }
    callback(new Error('Not allowed by CORS'));
  },
  methods: ['GET', 'POST', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}));
app.use(express.json());

// ── Health check ──────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Smart Study Buddy API is running 🎓' });
});

// ── Main endpoint: Generate Study Material ────────────────────────
app.post('/api/generate', (req, res) => {
  try {
    const { class: className, subject, topic } = req.body;

    // Validate inputs
    if (!className || !subject || !topic) {
      return res.status(400).json({
        error: 'Missing required fields: class, subject, and topic are all required.',
      });
    }

    if (!topic.trim() || topic.trim().length < 2) {
      return res.status(400).json({
        error: 'Topic must be at least 2 characters long.',
      });
    }

    // Simulate a short processing delay (makes UX feel more realistic)
    const delay = Math.floor(Math.random() * 800) + 600; // 600–1400ms

    setTimeout(() => {
      const studyMaterial = getMockResponse(subject, topic.trim(), className);
      res.json({
        success: true,
        data: studyMaterial,
      });
    }, delay);

  } catch (error) {
    console.error('Error generating study material:', error);
    res.status(500).json({
      error: 'Something went wrong. Please try again.',
    });
  }
});

// ── Start server ──────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🎓 Smart Study Buddy API running on http://localhost:${PORT}`);
  console.log(`📚 Health check: http://localhost:${PORT}/api/health\n`);
});
