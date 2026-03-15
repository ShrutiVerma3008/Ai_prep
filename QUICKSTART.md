# 🚀 Quick Start Guide - Days 1-2 Complete Setup

This guide will walk you through setting up and running the AI Interview Prep Platform on Windows.

## 📋 Prerequisites Check

### Required Software
1. **Python 3.10+**: Check with `python --version`
2. **Node.js 18+**: Check with `node --version`
3. **PostgreSQL 14+**: Check with `psql --version`
4. **Redis**: Download from https://github.com/microsoftarchive/redis/releases

If any are missing, install them first!

---

## 🎯 Part 1: Backend Setup (10 minutes)

### Step 1: Navigate to Backend
```powershell
cd "d:\sem_6\ASP\AI Interview Prep Platform Builder\backend"
```

### Step 2: Create Virtual Environment
```powershell
python -m venv venv
```

### Step 3: Activate Virtual Environment
```powershell
.\venv\Scripts\activate
```
You should see `(venv)` in your terminal prompt.

### Step 4: Install Dependencies
```powershell
pip install -r requirements.txt
```
**Wait time:** ~2-3 minutes

### Step 5: Create .env File
```powershell
# Copy the example file
Copy-Item .env.example .env

# Edit .env file - IMPORTANT!
notepad .env
```

**Edit these values in .env:**
```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5434/interview_prep
REDIS_URL=redis://localhost:6379/0
OPENAI_API_KEY=sk-your-openai-key-here
SECRET_KEY=your-secret-key-generate-random-string-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
REFRESH_TOKEN_EXPIRE_DAYS=7
CORS_ORIGINS=http://localhost:3000
MAX_FILE_SIZE_MB=5
UPLOAD_DIR=./uploads
```

**Generate SECRET_KEY:**
```powershell
# Run this in Python to generate a random secret key
python -c "import secrets; print(secrets.token_hex(32))"
```

### Step 6: Setup PostgreSQL Database

**Option A: Using pgAdmin (GUI)**
1. Open pgAdmin
2. Connect to your PostgreSQL server
3. Right-click "Databases" → Create → Database
4. Name: `interview_prep`
5. Click Save

**Option B: Using Command Line**
```powershell
# Open PostgreSQL shell
psql -U postgres

# In psql shell, run:
CREATE DATABASE interview_prep;
\q
```

### Step 7: Start Redis Server
```powershell
# Option 1: If Redis is installed as a service
redis-server

# Option 2: If you have redis-server.exe
.\path\to\redis-server.exe
```
**Keep this terminal open!**

### Step 8: Run Backend Server
```powershell
# Make sure you're in backend folder with venv activated
python -m app.main
```

**You should see:**
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
INFO:     Started reloader process
INFO:     Started server process
INFO:     Waiting for application startup.
INFO:     Application startup complete.
```

**Keep this terminal open!**

### Step 9: Test Backend (Open NEW Terminal)
```powershell
# Test health endpoint
Invoke-WebRequest -Uri "http://localhost:8000/health" -Method GET

# Or use curl if available
curl http://localhost:8000/health
```

**Expected response:**
```json
{"status":"healthy"}
```

✅ **Backend is running!**

---

## 🎨 Part 2: Frontend Setup (5 minutes)

### Step 1: Open NEW Terminal & Navigate to Frontend
```powershell
cd "d:\sem_6\ASP\AI Interview Prep Platform Builder\frontend"
```

### Step 2: Install Dependencies
```powershell
npm install
```
**Wait time:** ~2-4 minutes (downloads ~300MB of node_modules)

### Step 3: Create .env.local File
```powershell
# Copy example
Copy-Item .env.local.example .env.local

# Edit if needed (should work as-is)
notepad .env.local
```

**Content should be:**
```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Step 4: Run Frontend Development Server
```powershell
npm run dev
```

**You should see:**
```
  ▲ Next.js 14.1.0
  - Local:        http://localhost:3000
  - Ready in 2.5s
```

✅ **Frontend is running!**

---

## 🎉 Part 3: Testing the Complete Application

### Open Your Browser
Visit: **http://localhost:3000**

### Test the Flow

#### 1. Landing Page ✅
- You should see the beautiful gradient landing page
- "Ace Your Next Interview with AI" hero text
- Feature cards for Mock Interview, DSA, Resume

#### 2. Sign Up ✅
1. Click "Get Started" or "Sign Up"
2. Fill in:
   - Full Name: `Test User`
   - Email: `test@example.com`
   - Password: `password123` (minimum 8 characters)
3. Click "Sign Up"
4. Should redirect to Login page with success toast

#### 3. Login ✅
1. Enter credentials:
   - Email: `test@example.com`
   - Password: `password123`
2. Click "Login"
3. Should redirect to Dashboard with "Welcome back!" toast

#### 4. Dashboard ✅
- See your stats (all zeros for now)
- Three feature cards:
  - AI Mock Interview (Available)
  - DSA Problems (Coming Soon)
  - Resume Analyzer (Coming Soon)

#### 5. Logout ✅
- Click "Logout" button
- Should redirect to landing page with success toast

---

## 🧪 Part 4: Testing Backend API Directly

### Test Signup Endpoint
```powershell
$body = @{
    email = "test2@example.com"
    password = "password123"
    full_name = "Test User 2"
} | ConvertTo-Json

Invoke-WebRequest -Uri "http://localhost:8000/api/auth/signup" `
    -Method POST `
    -Body $body `
    -ContentType "application/json"
```

### Test Login Endpoint
```powershell
$body = @{
    email = "test2@example.com"
    password = "password123"
} | ConvertTo-Json

$response = Invoke-WebRequest -Uri "http://localhost:8000/api/auth/login" `
    -Method POST `
    -Body $body `
    -ContentType "application/json"

$response.Content
```

**Expected response:**
```json
{
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "token_type": "bearer"
}
```

---

## 📊 Part 5: Verify Database

### Check PostgreSQL
```powershell
# Connect to database
psql -U postgres -d interview_prep

# View users table
SELECT * FROM users;

# Exit
\q
```

**You should see your test users in the database!**

---

## 🎯 What You Have Now (Days 1-2 Complete)

### ✅ Backend
- **FastAPI server** running on port 8000
- **PostgreSQL database** with 5 tables (users, interviews, problems, resumes, attempts)
- **JWT Authentication** working (signup, login, refresh)
- **Redis** connected for caching
- **API Documentation** at http://localhost:8000/docs

### ✅ Frontend
- **Next.js app** running on port 3000
- **Landing page** with gradient design
- **Authentication pages** (signup, login)
- **Protected dashboard** with auth check
- **API client** with auto token refresh

### ✅ Features Working
- User registration
- User login with JWT tokens
- Protected routes
- Logout functionality
- Toast notifications
- Responsive design

---

## 🐛 Troubleshooting

### Port Already in Use
```powershell
# Find process using port 8000
netstat -ano | findstr :8000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

### Database Connection Error
1. Verify PostgreSQL is running (check Services)
2. Check password in .env matches PostgreSQL password
3. Ensure database `interview_prep` exists

### Redis Connection Error
1. Download Redis from: https://github.com/microsoftarchive/redis/releases
2. Extract and run `redis-server.exe`
3. Verify REDIS_URL in .env is correct

### Module Not Found (Frontend)
```powershell
# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
npm install
```

### ImportError (Backend)
```powershell
# Ensure venv is activated
.\venv\Scripts\activate

# Reinstall requirements
pip install -r requirements.txt
```

---

## 🚀 Next Steps

Now that Days 1-2 foundation is complete, you're ready for:

**Days 3-5: AI Mock Interview Feature**
- Audio recording in browser
- Whisper API integration for speech-to-text
- GPT-4 feedback generation
- Confidence scoring algorithm

Would you like me to implement the Mock Interview feature next?

---

## 📸 Screenshots Expected

### Landing Page
- Gradient blue-purple header
- "Ace Your Next Interview with AI" heading
- 3 feature cards
- Stats section

### Dashboard
- Header with "InterviewAI" logo
- 4 stat cards (interviews, problems, resume, points)
- 3 feature navigation cards

### API Docs
Visit http://localhost:8000/docs to see interactive Swagger UI

---

## ✅ Success Checklist

- [ ] Backend running on http://localhost:8000
- [ ] Frontend running on http://localhost:3000
- [ ] PostgreSQL database created
- [ ] Redis server running
- [ ] Can signup new user
- [ ] Can login
- [ ] Can access dashboard
- [ ] Can logout
- [ ] API docs accessible at /docs

**If all checked, you're ready to proceed! 🎉**
