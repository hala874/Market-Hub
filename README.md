# MarketHub E-Commerce Platform

A full-stack e-commerce application built with React.js, Node.js, Express, and MongoDB.

## Features

- 🛍️ Product catalog with 23+ items across multiple categories
- 🛒 Shopping cart functionality
- 👤 User authentication and profiles
- 📦 Order management system
- 💳 Multiple payment methods (PayPal, Google Pay, Cash on Delivery)
- 📱 Responsive design
- 🔍 Product search and filtering
- ⭐ Product reviews and ratings
- 👨‍💼 Admin dashboard for product and order management

## Tech Stack

**Frontend:**
- React.js 18
- React Bootstrap
- React Router DOM
- Axios
- React Toastify

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- PayPal Integration
- bcryptjs for password hashing

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/Market-Hub.git
   cd Market-Hub
   ```

2. **Install dependencies**
   ```bash
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   cd ..
   ```

3. **Environment Setup**
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/markethub
   JWT_SECRET=your_jwt_secret_here
   PAYPAL_CLIENT_ID=your_paypal_client_id_here
   ```

4. **Start the application**
   ```bash
   # From root directory
   npm run dev
   ```
   
   Or use the batch file:
   ```bash
   start.bat
   ```

5. **Seed the database**
   Visit `http://localhost:5000/api/seed` to populate the database with sample data.

## Available Scripts

- `npm run dev` - Start both frontend and backend concurrently
- `npm run server` - Start backend only
- `npm run client` - Start frontend only
- `npm run build` - Build the application for production

## Project Structure

```
MarketHub/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── images/          # Static images
│   ├── server.js        # Express server
│   ├── data.js          # Sample data
│   └── cloths.json      # Product data
├── frontend/
│   ├── public/          # Public assets
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── screens/     # Page components
│   │   └── App.js       # Main App component
│   └── package.json
├── start.bat            # Windows start script
└── README.md
```

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/slug/:slug` - Get product by slug
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

### Users
- `POST /api/users/signin` - User login
- `POST /api/users/signup` - User registration
- `PUT /api/users/profile` - Update user profile

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/pay` - Update order payment status
- `GET /api/orders/history` - Get user order history

## Payment Methods

The application supports multiple payment methods:

1. **PayPal** - Integrated with PayPal sandbox for testing
2. **Google Pay** - Simulated payment for testing
3. **Cash on Delivery** - Manual payment option

## Admin Features

- Product management (CRUD operations)
- Order management
- User management
- Dashboard with analytics

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Contact

- Email: contact@markethub.com
- Project Link: https://github.com/YOUR_USERNAME/Market-Hub

## Acknowledgments

- React.js community
- Node.js community
- MongoDB documentation
- PayPal Developer resources