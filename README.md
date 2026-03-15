# AI Interview Prep Platform

Production-ready MVP for AI-powered interview preparation with mock interviews, DSA problem recommendations, and resume analysis.

## 🚀 Features

- **AI Mock Interviews**: Record answers and get real-time AI feedback
- **DSA Problem Recommender**: Smart recommendations based on weak areas
- **Resume Analyzer**: ATS score and improvement suggestions

## 🏗️ Tech Stack

**Frontend:**
- Next.js 14 + TypeScript
- Tailwind CSS
- Axios
- React Hot Toast

**Backend:**
- FastAPI
- PostgreSQL (SQLAlchemy)
- Redis
- OpenAI API (Whisper + GPT-4)

## 📦 Quick Start

See [SETUP.md](./SETUP.md) for detailed installation instructions.

### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # or .\venv\Scripts\activate on Windows
pip install -r requirements.txt
cp .env.example .env  # Configure your environment
python -m app.main
```

### Frontend
```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

## 📁 Project Structure

```
├── backend/
│   ├── app/
│   │   ├── api/          # API endpoints
│   │   ├── models/       # Database models
│   │   ├── schemas/      # Pydantic schemas
│   │   ├── services/     # Business logic
│   │   └── utils/        # Helper functions
│   └── requirements.txt
├── frontend/
│   ├── app/              # Next.js pages
│   ├── components/       # React components
│   └── lib/              # API client & utilities
└── SETUP.md
```

## 🔑 Environment Variables

**Backend (.env):**
- `DATABASE_URL`: PostgreSQL connection string
- `REDIS_URL`: Redis connection string
- `OPENAI_API_KEY`: OpenAI API key
- `SECRET_KEY`: JWT secret key

**Frontend (.env.local):**
- `NEXT_PUBLIC_API_URL`: Backend API URL

## 📚 API Documentation

Once the backend is running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## 🎯 Roadmap

- [x] Authentication system
- [ ] Mock interview feature
- [ ] DSA problem recommender
- [ ] Resume analyzer
- [ ] Gamification & leaderboards
- [ ] Deployment

## 📄 License

MIT License - see LICENSE file for details
