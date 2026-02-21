# MERN Stack Setup - Visual Quick Reference

## 🎬 30-Second Summary

```
┌──────────────────────────────────────────────────────┐
│         YOUR PROJECT IS NOW MERN STACK!              │
├──────────────────────────────────────────────────────┤
│                                                      │
│  MongoDB (localhost:27017)                          │
│        ↑                                             │
│        │ Mongoose                                   │
│        │                                             │
│  Express Backend (localhost:5000)                   │
│        ↑                                             │
│        │ API Calls                                  │
│        │                                             │
│  React Frontend (localhost:5173)                    │
│        ↑                                             │
│        │ Browser                                    │
│        │                                             │
│     Your Users                                      │
│                                                      │
└──────────────────────────────────────────────────────┘
```

---

## 🚀 Start Here (2 Commands)

### Command 1: Start Backend
```bash
cd backend && npm run dev
```

### Command 2: Start Frontend (NEW TERMINAL)
```bash
cd project && npm run dev
```

### Result:
- Backend: http://localhost:5000/api ✅
- Frontend: http://localhost:5173 ✅
- Database: MongoDB connected ✅

---

## 📱 User Journey

```
1. User opens http://localhost:5173
   ↓
2. Sees Login / Sign Up page
   ↓
3. Clicks "Sign Up"
   ↓
4. Enters email & password
   ↓
5. Submits form
   ↓
6. Frontend sends: POST /api/auth/signup
   ↓
7. Backend creates user in MongoDB
   ↓
8. Backend sends back JWT token
   ↓
9. Frontend stores token & redirects to login
   ↓
10. User enters credentials again
    ↓
11. Frontend sends: POST /api/auth/signin
    ↓
12. Backend verifies & returns token
    ↓
13. Frontend stores token & shows Dashboard
    ↓
14. User can now add products, customers, sales
    ↓
15. All requests include JWT token for security
```

---

## 🎯 Key Folders

```
backend/
├── server.js              ← Start here
├── models/                ← Database schemas
├── routes/                ← API endpoints
└── middleware/            ← JWT check

project/
├── src/
│   ├── pages/            ← Page components
│   ├── contexts/         ← Auth logic
│   └── lib/mongodb.ts    ← API client
└── .env.local            ← Config
```

---

## 🔗 API Quick Reference

**Auth:**
```
POST /api/auth/signup     → Create user
POST /api/auth/signin     → Login
GET  /api/auth/user       → Current user
```

**Products:**
```
GET    /api/products      → List all
POST   /api/products      → Add one
PUT    /api/products/:id  → Update
DELETE /api/products/:id  → Delete
```

**Customers:**
```
GET    /api/customers     → List all
POST   /api/customers     → Add one
PUT    /api/customers/:id → Update
DELETE /api/customers/:id → Delete
```

**Sales:**
```
GET    /api/sales         → List all
POST   /api/sales         → Add one
PUT    /api/sales/:id     → Update
DELETE /api/sales/:id     → Delete
```

---

## 💾 Database Quick Commands

```bash
# Open MongoDB shell
mongosh

# Switch to database
use MensAvenue

# View data
db.users.find()
db.products.find()
db.customers.find()
db.sales.find()

# Count records
db.products.countDocuments()

# Find specific
db.customers.findOne({ phone: "9876543210" })
```

---

## ✅ Checklist Before Running

- ☐ MongoDB installed & running
- ☐ Node.js 16+ installed
- ☐ Backend `.env` file created
- ☐ Frontend `.env.local` file created
- ☐ Both projects have `npm install` run
- ☐ You have 2 terminals ready

---

## 🚨 Common Issues

| Issue | Fix |
|-------|-----|
| MongoDB won't connect | Restart MongoDB service |
| Port 5000 in use | Change PORT in backend/.env |
| `Cannot find module` | Run `npm install` again |
| CORS error | Check API_URL in .env.local |
| Token error | Clear localStorage, logout & login again |

---

## 🎨 What You Can Do Now

✅ Create user accounts with email/password
✅ Secure login with JWT tokens
✅ Store & manage products
✅ Track customers
✅ Record sales with GST calculation
✅ View dashboard with data
✅ Full CRUD operations
✅ Responsive mobile-friendly UI

---

## 📚 Documentation

| File | Purpose |
|------|---------|
| QUICKSTART.md | 5-min setup |
| MERN_SETUP_GUIDE.md | Complete guide |
| ARCHITECTURE.md | System design |
| SETUP_COMPLETE.md | Full reference |

---

## 🎯 Test It (5 Steps)

1. **Start backend & frontend** (see above)
2. **Open** http://localhost:5173
3. **Sign up** with test@email.com / password123
4. **Login** with same credentials
5. **Add a product** and see it in database

**Done!** You're using a full MERN stack! 🎉

---

## 💡 Pro Tips

- Use MongoDB Compass for visual database browsing
- Check Network tab in browser DevTools to see API calls
- Backend logs show all requests
- Tokens expire after 7 days (see JWT config)
- Always include auth token in API headers

---

**Happy coding! 🚀**
