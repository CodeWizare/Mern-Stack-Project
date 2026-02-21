# API Documentation

**Base URL:** `http://localhost:5000/api`

All requests need JWT token in header:
```
Authorization: Bearer {token}
```

## Authentication

### POST /auth/signup
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

### POST /auth/signin
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

## Customers

### GET /customers
Get all customers

### POST /customers
```json
{
  "name": "John Doe",
  "phone": "9876543210",
  "email": "john@example.com"
}
```
**Required:** name, phone  
**Optional:** email

### PUT /customers/:id
Update customer (same fields as POST)

### DELETE /customers/:id
Delete customer

---

## Products

### GET /products
Get all products

### POST /products
```json
{
  "name": "Blue Shirt",
  "brand": "Nike",
  "category": "Shirts",
  "basePrice": 999,
  "image": "https://example.com/image.jpg",
  "variants": [
    {
      "size": "M",
      "color": "Blue",
      "stock": 10
    }
  ]
}
```
**Required:** name, brand, category, basePrice

### PUT /products/:id
Update product (same fields)

### DELETE /products/:id
Delete product

---

## Sales

### GET /sales
Get all sales

### POST /sales
```json
{
  "customerId": "customer_id",
  "items": [
    {
      "name": "Blue Shirt",
      "quantity": 2,
      "price": 999
    }
  ],
  "subtotal": 1998,
  "discount": 0,
  "gst": 359.64,
  "total": 2357.64,
  "paymentMethod": "cash"
}
```

### PUT /sales/:id
Update sale

### DELETE /sales/:id
Delete sale
