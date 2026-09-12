# Jagannath Grocery Shop

A full-stack grocery shopping application with user authentication, product management, order processing, and delivery tracking.

## Project Structure

```
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── package.json
│   └── server.js
├── frontend/
└── project_structure/
```

## Backend

The backend is built with Node.js, Express, and PostgreSQL.

### Features

- User authentication (register, login, logout)
- Product management
- Order processing
- Delivery tracking
- Audit logging

### Prerequisites

- Node.js (v14 or higher)
- PostgreSQL
- npm or yarn

### Installation

1. Clone the repository
2. Navigate to the backend directory: `cd backend`
3. Install dependencies: `npm install`
4. Set up the database using the schema in `models/database.sql`
5. Configure environment variables in `.env`

### Environment Variables

Create a `.env` file in the backend directory with the following variables:

```
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=jagannath_grocery
DB_USER=postgres
DB_PASSWORD=your_password

# JWT Configuration
JWT_SECRET=your_jwt_secret_key_here_change_it
JWT_EXPIRES_IN=7d

# Payment Configuration
STRIPE_SECRET_KEY=your_stripe_secret_key_here
RAZORPAY_KEY_ID=your_razorpay_key_id_here
RAZORPAY_SECRET=your_razorpay_secret_here
```

### Running the Application

1. Start the development server: `npm run dev`
2. The server will start on `http://localhost:5000`

### API Endpoints

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get a specific product
- `POST /api/orders` - Create a new order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get a specific order
- `GET /api/deliveries` - Get all deliveries
- `GET /api/deliveries/:id` - Get a specific delivery

## Frontend

The frontend is not yet implemented.

## Database Schema

The database schema is defined in `backend/models/database.sql` and includes:

- Users table
- Products table
- Orders table
- OrderItems table
- Deliveries table
- AuditLogs table

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a pull request

## License

This project is licensed under the MIT License.