# AI Interview Prep Platform - Setup Guide

## Backend Setup

### Prerequisites
- Python 3.10+
- PostgreSQL 14+
- Redis

### Installation

1. **Navigate to backend directory:**
```bash
cd backend
```

2. **Create virtual environment:**
```bash
python -m venv venv
```

3. **Activate virtual environment:**
```bash
# Windows
.\venv\Scripts\activate

# Linux/Mac
source venv/bin/activate
```

4. **Install dependencies:**
```bash
pip install -r requirements.txt
```

5. **Create .env file:**
```bash
cp .env.example .env
```

6. **Configure .env:**
```env
DATABASE_URL=postgresql://postgres:password@localhost:5432/interview_prep
REDIS_URL=redis://localhost:6379/0
OPENAI_API_KEY=your_openai_api_key
SECRET_KEY=generate_with_openssl_rand_hex_32
```

7. **Create database:**
```bash
psql -U postgres
CREATE DATABASE interview_prep;
\q
```

8. **Run the server:**
```bash
python -m app.main
```

Backend will run on `http://localhost:8000`

API Docs: `http://localhost:8000/docs`

## Frontend Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Navigate to frontend directory:**
```bash
cd frontend
```

2. **Install dependencies:**
```bash
npm install
# or
yarn install
```

3. **Create .env.local:**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

4. **Run development server:**
```bash
npm run dev
# or
yarn dev
```

Frontend will run on `http://localhost:3000`

## Testing the Setup

1. **Check backend health:**
```bash
curl http://localhost:8000/health
```

2. **Test signup:**
```bash
curl -X POST http://localhost:8000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "password123", "full_name": "Test User"}'
```

3. **Test login:**
```bash
curl -X POST http://localhost:8000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "test@example.com", "password": "password123"}'
```

## Next Steps

After successful setup:
1. ✅ Backend running on port 8000
2. ✅ Frontend running on port 3000
3. ✅ PostgreSQL database created
4. ✅ Redis running
5. ⏭️ Ready for feature implementation

## Troubleshooting

**Port already in use:**
```bash
# Find and kill process
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :8000
kill -9 <PID>
```

**Database connection error:**
- Verify PostgreSQL is running
- Check DATABASE_URL in .env
- Ensure database exists

**Redis connection error:**
- Verify Redis is running
- Check REDIS_URL in .env
