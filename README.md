# 🛒 E-Commerce Full Stack Application

A full-stack e-commerce web application built using **React.js, Node.js, Express.js, and MongoDB**.

The application allows users to register and login, browse products, search and filter products, add products to cart, manage quantities, place orders using Cash on Delivery, and view their order history.

---

## 🚀 Features

### 👤 Authentication
- User registration
- User login
- JWT-based authentication
- Protected routes
- Logout functionality

### 🛍️ Products
- Display available products
- Product categories
- Search products
- Filter products by category
- Stock availability
- Add products to cart

### 🛒 Shopping Cart
- Add products to cart
- Increase/decrease quantity
- Remove products
- Calculate subtotal
- Display total amount
- Proceed to checkout

### 📦 Orders
- Checkout with shipping address
- Cash on Delivery payment method
- Place orders
- View order history
- Display order status
- Display payment status
- Display delivery address

### 🎨 User Interface
- Responsive UI
- Light and dark mode
- Clean navigation
- Professional product cards
- Responsive cart and checkout pages

---

## 🛠️ Technologies Used

### Frontend
- React.js
- React Router
- Axios
- HTML5
- CSS3
- Vite

### Backend
- Node.js
- Express.js
- REST API
- JWT Authentication
- CORS
- dotenv

### Database
- MongoDB
- Mongoose

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Postman

---

## 🏗️ Project Architecture

```text
E-Commerce_Full_Stack/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── cartController.js
│   │   ├── orderController.js
│   │   └── productController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   │
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── productRoutes.js
│   │   ├── cartRoutes.js
│   │   └── orderRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   └── Orders.jsx
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── .env.example
├── .gitignore
└── README.md
