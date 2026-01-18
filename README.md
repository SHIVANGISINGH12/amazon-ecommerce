# Ecommerce Website

An Amazon-inspired full-stack ecommerce web application built with React and Express.js. This project demonstrates modern web development practices with a complete shopping experience including product browsing, cart management, checkout, and order tracking.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Environment Variables](#environment-variables)
- [Scripts](#scripts)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

### Frontend (React)
- **Home Page**: Browse products with detailed information and ratings
- **Product Grid**: Responsive product display with filtering capabilities
- **Shopping Cart**: Add/remove items with quantity management
- **Checkout**: Multi-step checkout process with delivery options
- **Order Management**: View order history and order details
- **Order Tracking**: Real-time order status tracking
- **Delivery Options**: Multiple delivery date and cost options
- **Payment Summary**: Clear breakdown of costs including subtotal, tax, and shipping
- **Responsive Design**: Mobile-friendly interface
- **Client-side Routing**: Seamless navigation using React Router

### Backend (Express.js)
- **RESTful API**: Complete API for all ecommerce operations
- **Product Management**: Browse and retrieve product information
- **Cart Management**: Add, update, and remove cart items
- **Delivery Options**: Multiple delivery choices with costs
- **Order Processing**: Create and manage orders
- **Payment Summary**: Calculate totals including taxes and shipping
- **Database Integration**: Uses Sequelize ORM with SQL database support
- **CORS Support**: Configured for cross-origin requests
- **Data Persistence**: SQLite support with seeding capability

## 🛠 Tech Stack

### Frontend
- **React 19.1.0** - UI library
- **React Router 7.8.0** - Client-side routing
- **Axios 1.8.4** - HTTP client
- **Dayjs 1.11.13** - Date manipulation
- **Vite 6.3.5** - Build tool
- **Vitest & React Testing Library** - Testing utilities

### Backend
- **Express.js 4.21.2** - Web framework
- **Sequelize 6.6.5** - ORM
- **MySQL2 3.14.1** - MySQL driver
- **PostgreSQL (pg) 8.16.0** - PostgreSQL driver
- **SQLite (sql.js)** - In-memory database support
- **CORS 2.8.5** - Cross-origin middleware
- **Nodemon 3.1.9** - Development auto-reload

## 📁 Project Structure

```
Ecommerce Website/
├── ecommerce-project/          # React Frontend
│   ├── src/
│   │   ├── pages/
│   │   │   ├── home/           # Home page with products
│   │   │   ├── checkout/       # Checkout flow
│   │   │   ├── orders/         # Order history
│   │   │   ├── pageNotFound/   # 404 page
│   │   │   └── TrackingPage.jsx # Order tracking
│   │   ├── components/
│   │   │   └── Header.jsx      # Navigation header
│   │   ├── utils/
│   │   │   └── money.js        # Currency utilities
│   │   ├── assets/             # Static images and icons
│   │   ├── App.jsx             # Main app component
│   │   └── main.jsx            # Entry point
│   ├── public/                 # Static files
│   ├── index.html              # HTML template
│   ├── package.json            # Dependencies
│   └── vite.config.js          # Vite configuration
│
├── ecommerce-backend/          # Express Backend
│   ├── routes/
│   │   ├── products.js         # Product endpoints
│   │   ├── cartItems.js        # Cart endpoints
│   │   ├── deliveryOptions.js  # Delivery endpoints
│   │   ├── orders.js           # Order endpoints
│   │   ├── paymentSummary.js   # Payment calculation
│   │   └── reset.js            # Database reset
│   ├── models/
│   │   ├── Product.js          # Product model
│   │   ├── CartItem.js         # Cart item model
│   │   ├── DeliveryOption.js   # Delivery model
│   │   ├── Order.js            # Order model
│   │   └── index.js            # Database setup
│   ├── defaultData/            # Seed data
│   ├── backend/                # Database files
│   ├── server.js               # Express app entry
│   └── package.json            # Dependencies
│
└── README.md                   # This file
```

## 💻 Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "amazon-ecommerce"
   ```

2. **Install Backend Dependencies**
   ```bash
   cd ecommerce-backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../ecommerce-project
   npm install
   ```

## 🚀 Running the Application

### Development Mode

1. **Start the Backend Server** (from `ecommerce-backend` directory)
   ```bash
   npm run dev
   ```
   The server will run on `http://localhost:3000` with auto-reload via Nodemon.

2. **Start the Frontend Development Server** (from `ecommerce-project` directory, in a new terminal)
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173` (or the next available port).

### Production Build

**Frontend Build:**
```bash
cd ecommerce-project
npm run build
```

**Backend Production:**
```bash
cd ecommerce-backend
npm start
```

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID

### Cart Items
- `GET /api/cart-items` - Get all cart items
- `GET /api/cart-items?expand=product` - Get cart items with product details
- `POST /api/cart-items` - Add item to cart
- `PATCH /api/cart-items/:id` - Update cart item quantity
- `DELETE /api/cart-items/:id` - Remove item from cart

### Delivery Options
- `GET /api/delivery-options` - Get all delivery options

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `POST /api/orders` - Create new order

### Payment Summary
- `GET /api/payment-summary` - Calculate payment totals

### Reset
- `POST /api/reset` - Reset database to default state

## 🔧 Environment Variables

Create a `.env` file in the `ecommerce-backend` directory (optional):

```env
PORT=3000
NODE_ENV=development
DATABASE_URL=<your-database-url>
```

## 📦 Scripts

### Frontend (ecommerce-project)
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run lint     # Run ESLint
npm run preview  # Preview production build
```

### Backend (ecommerce-backend)
```bash
npm run dev      # Start with auto-reload (Nodemon)
npm start        # Start server
npm run zip      # Create zip file of project
```

## 🧪 Testing

The project includes testing setup with Vitest and React Testing Library.

**Frontend tests:**
```bash
cd ecommerce-project
npm run test    # Run tests (if configured)
```

## 🎨 Features Highlight

### Shopping Experience
- Browse products with images, descriptions, and ratings
- Add/remove items from shopping cart
- Multiple delivery options with different costs and dates
- Real-time price calculations

### Checkout Process
- Review cart items with quantities
- Select delivery date and shipping option
- View itemized payment summary
- Confirm and place order

### Order Management
- View all placed orders
- See detailed order information
- Track order status and delivery date
- Quick access to reorder items

## 📱 Responsive Design
The application features a fully responsive design that works seamlessly on:
- Desktop computers
- Tablets
- Mobile devices

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License - see the LICENSE file for details.

## 🙋 Support

For questions or issues, please open an issue in the repository or contact the maintainers.

---

**Happy Shopping! 🛒**
