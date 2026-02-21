#!/bin/bash
# MERN Stack - Quick Start Commands

# ============================================
# MERN STACK SETUP - COPY & PASTE COMMANDS
# ============================================

# TERMINAL 1: Start Backend
# =========================================
cd c:\mern\project-bolt-sb1-vuqcntfp\backend
npm run dev

# Expected Output:
# ✓ Server running on http://localhost:5000
# ✓ MongoDB connected


# TERMINAL 2: Start Frontend (NEW TERMINAL)
# =========================================
cd c:\mern\project-bolt-sb1-vuqcntfp\project
npm run dev

# Expected Output:
# Local: http://localhost:5173/


# BROWSER: Open Application
# =========================================
# 1. Go to: http://localhost:5173
# 2. Click "Sign Up"
# 3. Enter: email@test.com / password123
# 4. Click "Sign Up"
# 5. Login with same credentials
# 6. Add products/customers/sales
# 7. See data appear in MongoDB


# TERMINAL 3: Check Database (OPTIONAL)
# =========================================
mongosh
use MensAvenue
db.users.find()
db.products.find()
db.customers.find()
db.sales.find()


# ============================================
# ALTERNATIVE: One Line Each
# ============================================

# Terminal 1:
npm --prefix c:\mern\project-bolt-sb1-vuqcntfp\backend run dev

# Terminal 2:
npm --prefix c:\mern\project-bolt-sb1-vuqcntfp\project run dev


# ============================================
# RESTART/RESET
# ============================================

# Kill all processes (if needed):
# Press Ctrl+C in each terminal

# Clear localStorage (browser):
# Open DevTools → Console → 
# localStorage.clear()

# Reset database (careful!):
mongosh
use MensAvenue
db.users.deleteMany({})
db.products.deleteMany({})
db.customers.deleteMany({})
db.sales.deleteMany({})


# ============================================
# USEFUL COMMANDS
# ============================================

# Reinstall dependencies:
npm --prefix c:\mern\project-bolt-sb1-vuqcntfp\backend install
npm --prefix c:\mern\project-bolt-sb1-vuqcntfp\project install

# Check if MongoDB is running:
mongosh --version

# Check if Node is installed:
node --version
npm --version

# Stop all Node processes:
taskkill /F /IM node.exe

# Change backend port (in backend/.env):
PORT=3001

# View logs real-time:
# Backend terminal shows all API calls
# Frontend browser console (F12) shows errors


# ============================================
# TROUBLESHOOTING
# ============================================

# MongoDB Connection Error
# → Restart MongoDB service
# → Windows: Services → MongoDB Server → Restart

# EADDRINUSE Port 5000 in use
# → Change PORT in backend/.env
# → Or: lsof -i :5000 && kill -9 <PID>

# Module not found
# → npm install
# → rm -r node_modules (then npm install again)

# CORS Error
# → Check backend CORS settings
# → Check API URL in frontend .env.local

# Token Error
# → localStorage.clear() in browser
# → Login again

# Can't connect frontend to backend
# → Verify backend running on localhost:5000
# → Check VITE_API_URL in .env.local
# → Check API_BASE_URL in mongodb.ts


# ============================================
# DOCUMENTATION
# ============================================

# Read these files for details:
# - QUICKSTART.md (5-min guide)
# - MERN_SETUP_GUIDE.md (complete)
# - ARCHITECTURE.md (design)
# - VISUAL_GUIDE.md (diagrams)
# - QUICK_REFERENCE.md (lookup)

# ============================================
# QUICK STATUS CHECK
# ============================================

# Is backend running?
curl http://localhost:5000/health

# Is database running?
mongosh --eval "db.version()"

# Is frontend running?
# http://localhost:5173 in browser


# ============================================
# DONE! YOU'RE READY!
# ============================================

# Frontend: http://localhost:5173
# Backend: http://localhost:5000/api
# Database: localhost:27017/MensAvenue

# Happy coding! 🚀
