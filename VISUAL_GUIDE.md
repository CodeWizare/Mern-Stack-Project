# Visual MERN Stack Guide

## 🏗️ Complete Architecture Diagram

```
                         INTERNET / USER
                              |
                              | Browser
                              ↓
        ┌─────────────────────────────────────────┐
        │                                         │
        │          REACT FRONTEND                │
        │     (http://localhost:5173)            │
        │                                         │
        │  ┌──────────────────────────────────┐  │
        │  │   Pages                          │  │
        │  │  • Login/Signup                  │  │
        │  │  • Dashboard                     │  │
        │  │  • Products                      │  │
        │  │  • Customers                     │  │
        │  │  • Sales                         │  │
        │  └──────────────────────────────────┘  │
        │                                         │
        │  ┌──────────────────────────────────┐  │
        │  │   AuthContext                    │  │
        │  │  • signIn()                      │  │
        │  │  • signUp()                      │  │
        │  │  • User session                  │  │
        │  └──────────────────────────────────┘  │
        │                                         │
        │  ┌──────────────────────────────────┐  │
        │  │   mongodb.ts (axios client)      │  │
        │  │  • API.post()                    │  │
        │  │  • API.get()                     │  │
        │  │  • Add headers with JWT token    │  │
        │  └──────────────────────────────────┘  │
        │                                         │
        └─────────┬──────────────────────────────┘
                  │
                  │ HTTP/JSON
                  │ Port 5173
                  │
                  ↓
        ┌─────────────────────────────────────────┐
        │                                         │
        │      EXPRESS BACKEND                   │
        │   (http://localhost:5000/api)          │
        │                                         │
        │  ┌──────────────────────────────────┐  │
        │  │   CORS Middleware                │  │
        │  │  Allow localhost:5173            │  │
        │  └──────────────────────────────────┘  │
        │           ↓                             │
        │  ┌──────────────────────────────────┐  │
        │  │   Routes                         │  │
        │  │  • /auth (signup, signin)        │  │
        │  │  • /products (CRUD)              │  │
        │  │  • /customers (CRUD)             │  │
        │  │  • /sales (CRUD)                 │  │
        │  └──────────────────────────────────┘  │
        │           ↓                             │
        │  ┌──────────────────────────────────┐  │
        │  │   Auth Middleware                │  │
        │  │  • Verify JWT token              │  │
        │  │  • Allow/deny access             │  │
        │  └──────────────────────────────────┘  │
        │           ↓                             │
        │  ┌──────────────────────────────────┐  │
        │  │   Mongoose Models                │  │
        │  │  • User.js                       │  │
        │  │  • Product.js                    │  │
        │  │  • Customer.js                   │  │
        │  │  • Sale.js                       │  │
        │  └──────────────────────────────────┘  │
        │           ↓                             │
        │  ┌──────────────────────────────────┐  │
        │  │   Database Operations            │  │
        │  │  • find()                        │  │
        │  │  • save()                        │  │
        │  │  • update()                      │  │
        │  │  • delete()                      │  │
        │  └──────────────────────────────────┘  │
        │                                         │
        └─────────┬──────────────────────────────┘
                  │
                  │ MongoDB Protocol
                  │ Port 27017
                  │
                  ↓
        ┌─────────────────────────────────────────┐
        │                                         │
        │         MONGODB DATABASE               │
        │   (localhost:27017/MensAvenue)         │
        │                                         │
        │  Collections:                          │
        │  ┌──────────────────────────────────┐  │
        │  │ users                            │  │
        │  │ {                                │  │
        │  │   _id, email, password,          │  │
        │  │   createdAt                      │  │
        │  │ }                                │  │
        │  └──────────────────────────────────┘  │
        │                                         │
        │  ┌──────────────────────────────────┐  │
        │  │ products                         │  │
        │  │ {                                │  │
        │  │   _id, name, brand, category,    │  │
        │  │   basePrice, image, variants     │  │
        │  │ }                                │  │
        │  └──────────────────────────────────┘  │
        │                                         │
        │  ┌──────────────────────────────────┐  │
        │  │ customers                        │  │
        │  │ {                                │  │
        │  │   _id, name, phone, email,       │  │
        │  │   createdAt, updatedAt           │  │
        │  │ }                                │  │
        │  └──────────────────────────────────┘  │
        │                                         │
        │  ┌──────────────────────────────────┐  │
        │  │ sales                            │  │
        │  │ {                                │  │
        │  │   _id, customerId, items,        │  │
        │  │   subtotal, discount, gst,       │  │
        │  │   total, paymentMethod,          │  │
        │  │   createdAt, createdBy           │  │
        │  │ }                                │  │
        │  └──────────────────────────────────┘  │
        │                                         │
        └─────────────────────────────────────────┘
```

---

## 📊 Request/Response Flow

```
USER ACTION (Frontend)
     │
     ↓
  React Component
     │
     ↓
  mongodb.ts (axios)
  POST /api/products
  Headers: { Authorization: "Bearer JWT_TOKEN" }
  Body: { name, brand, category, price }
     │
     ↓ (HTTP)
     │
EXPRESS SERVER (Backend)
     │
     ├─→ CORS Middleware (Allow localhost:5173)
     │
     ├─→ Auth Middleware (Verify JWT token)
     │
     ├─→ Route Handler (POST /api/products)
     │   {
     │     Create new Product()
     │     await product.save()
     │   }
     │
     ├─→ Mongoose Model (Product)
     │
     └─→ MongoDB Database
         INSERT new product
         Return inserted document
     │
     ↓ (JSON)
     │
  axios response in Frontend
     │
     ↓
  React updates state
     │
     ↓
  UI displays new product
```

---

## 🔄 Authentication Flow

```
SIGNUP FLOW:
┌─────────────────┐
│  User enters    │
│  email & pwd    │
└────────┬────────┘
         ↓
┌─────────────────────────────────────────┐
│ Frontend: POST /api/auth/signup         │
│ { email, password }                     │
└────────┬────────────────────────────────┘
         ↓ (axios)
┌─────────────────────────────────────────┐
│ Backend: authMiddleware check           │
│ ✗ No auth needed for signup             │
└────────┬────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│ Backend: Check if email exists          │
│ db.users.findOne({ email })             │
└────────┬────────────────────────────────┘
         ↓
    ✓ Email doesn't exist
         ↓
┌─────────────────────────────────────────┐
│ Hash password with bcryptjs             │
│ await bcrypt.hash(password, 10)         │
└────────┬────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│ Save user to MongoDB                    │
│ db.users.insertOne({                    │
│   email, password: hashedPassword       │
│ })                                      │
└────────┬────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│ Create JWT token                        │
│ jwt.sign({ id }, JWT_SECRET)            │
└────────┬────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│ Send response to Frontend               │
│ { token, user: { id, email } }          │
└────────┬────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│ Frontend: Store token in localStorage   │
│ localStorage.setItem('authToken', token)│
└────────┬────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│ Frontend: Redirect to Login page        │
│ User can now login with credentials     │
└─────────────────────────────────────────┘


SIGNIN FLOW:
┌─────────────────┐
│  User enters    │
│  email & pwd    │
└────────┬────────┘
         ↓
┌─────────────────────────────────────────┐
│ Frontend: POST /api/auth/signin         │
│ { email, password }                     │
└────────┬────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│ Backend: Find user by email             │
│ db.users.findOne({ email })             │
└────────┬────────────────────────────────┘
         ↓
    ✓ User found
         ↓
┌─────────────────────────────────────────┐
│ Compare passwords with bcrypt           │
│ bcrypt.compare(inputPwd, storedPwd)     │
└────────┬────────────────────────────────┘
         ↓
    ✓ Password matches
         ↓
┌─────────────────────────────────────────┐
│ Create JWT token                        │
│ jwt.sign({ id }, JWT_SECRET)            │
└────────┬────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│ Send response to Frontend               │
│ { token, user: { id, email } }          │
└────────┬────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│ Frontend: Store token in localStorage   │
│ localStorage.setItem('authToken', token)│
└────────┬────────────────────────────────┘
         ↓
┌─────────────────────────────────────────┐
│ Frontend: Auto-redirect to Dashboard    │
│ User can now access protected features  │
└─────────────────────────────────────────┘


PROTECTED API CALL FLOW:
┌───────────────────────────┐
│ User clicks "Add Product" │
└────────┬──────────────────┘
         ↓
┌───────────────────────────────────────────────┐
│ Frontend: GET token from localStorage         │
│ const token = localStorage.getItem('authToken')
└────────┬──────────────────────────────────────┘
         ↓
┌───────────────────────────────────────────────┐
│ Frontend: POST /api/products                  │
│ Headers: {                                    │
│   Authorization: "Bearer " + token            │
│ }                                             │
│ Body: { name, brand, category, price }       │
└────────┬──────────────────────────────────────┘
         ↓
┌───────────────────────────────────────────────┐
│ Backend: authMiddleware check                 │
│ token = req.headers.authorization?.split(' ')│
│ jwt.verify(token, JWT_SECRET)                │
└────────┬──────────────────────────────────────┘
         ↓
    ✓ Token valid
    req.userId is set
         ↓
┌───────────────────────────────────────────────┐
│ Backend: Route handler continues              │
│ Save product to MongoDB                       │
│ Return product data                           │
└────────┬──────────────────────────────────────┘
         ↓
┌───────────────────────────────────────────────┐
│ Frontend: Display product in list             │
│ ✅ Product added successfully!                │
└───────────────────────────────────────────────┘
```

---

## 🛠 File Dependencies

```
Frontend: src/pages/Products.tsx
    ↓ imports
    ├─→ AuthContext (useAuth hook)
    │   ├─→ AuthContext.tsx
    │   └─→ Creates signIn/signUp/signOut
    │
    └─→ mongodb.ts (mongoAPI)
        ├─→ axios (HTTP client)
        └─→ Routes to backend /api endpoints


Backend: server.js
    ↓ requires
    ├─→ express
    ├─→ cors
    ├─→ mongoose
    │
    ├─→ routes/auth.js
    │   ├─→ jsonwebtoken (JWT)
    │   ├─→ bcryptjs
    │   └─→ models/User.js
    │
    ├─→ routes/products.js
    │   ├─→ models/Product.js
    │   └─→ middleware/auth.js (JWT verify)
    │
    └─→ MongoDB (mongoose connection)
        └─→ Collections


MongoDB: Collections
    ├─→ users (auth)
    ├─→ products (inventory)
    ├─→ customers (CRM)
    └─→ sales (transactions)
```

---

## 💾 Data Storage Diagram

```
Frontend (Browser)
┌────────────────────────┐
│ localStorage           │
│                        │
│ Key: authToken         │
│ Value: JWT Token       │
│        (expires 7 days)│
│                        │
│ Key: user (optional)   │
│ Value: { id, email }   │
└────────────────────────┘

Backend (Node Process)
┌────────────────────────┐
│ .env (process.env)     │
│                        │
│ MONGODB_URI            │
│ JWT_SECRET             │
│ PORT                   │
└────────────────────────┘

Database (Persistent)
┌────────────────────────┐
│ MongoDB Collections    │
│                        │
│ users: [...]           │
│ products: [...]        │
│ customers: [...]       │
│ sales: [...]           │
└────────────────────────┘
```

---

## 🎯 Summary

- **Frontend** sends HTTP requests with JWT tokens
- **Backend** validates tokens and processes requests
- **Database** stores all data persistently
- **CORS** allows frontend to communicate with backend
- **JWT** ensures only authenticated users access protected routes
- **bcryptjs** secures passwords in database
- **Mongoose** provides schema validation

**Everything is connected and ready to use! 🎉**
