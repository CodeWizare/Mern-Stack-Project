# Mens Avenue - Clothing Store ERP/CRM System

A full-stack ERP/CRM application for managing a men's clothing store in Pune, India.

## Features

### Authentication
- Secure admin login with Supabase Auth
- JWT-based authentication
- Protected routes

### Inventory Management
- Add, edit, and delete products
- Product variants (size, color, stock)
- Low stock alerts (stock < 5)
- Category management

### Billing System
- Create new bills
- Add products to cart with variant selection
- Apply discounts
- Automatic GST calculation (18%)
- Auto stock reduction on sale
- Customer selection

### Customer CRM
- Add and manage customers
- Search by phone number
- View complete purchase history
- Total spending tracking

### Dashboard
- Today's sales
- Monthly sales
- Total products count
- Top-selling products

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Icons**: Lucide React

## Setup Instructions

### 1. Environment Variables

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 2. Create Admin User

Go to your Supabase Dashboard > Authentication > Users and create a new user:
- Email: admin@mensavenue.com (or your preferred email)
- Password: Your secure password

### 3. Install Dependencies

```bash
npm install
```

### 4. Run Development Server

```bash
npm run dev
```

### 5. Build for Production

```bash
npm run build
```

## Database Schema

### Products Table
- Product information with variants (size, color, stock)
- Base price and category
- Image URL support

### Customers Table
- Customer name, phone (unique), email
- Purchase history tracking

### Sales Table
- Complete sale records
- Items with variant details
- Discount and GST calculations
- Customer linkage

## Usage

1. **Login**: Use your admin credentials to access the system
2. **Add Products**: Go to Inventory and add products with variants
3. **Create Bills**:
   - Select/add customer
   - Add items to cart
   - Apply discount if needed
   - Complete sale
4. **View Analytics**: Check dashboard for sales insights
5. **Manage Customers**: View customer profiles and purchase history

## Security

- Row Level Security (RLS) enabled on all tables
- Authentication required for all operations
- Secure password handling with Supabase Auth
- Protected API routes

## Project Structure

```
src/
├── components/        # Reusable components
│   └── Layout.tsx    # Main layout with sidebar
├── contexts/         # React contexts
│   └── AuthContext.tsx
├── lib/              # Utilities and config
│   ├── supabase.ts
│   └── database.types.ts
├── pages/            # Page components
│   ├── Dashboard.tsx
│   ├── Products.tsx
│   ├── Billing.tsx
│   ├── Customers.tsx
│   └── Login.tsx
├── App.tsx
└── main.tsx
```

## License

Private - Mens Avenue, Pune
