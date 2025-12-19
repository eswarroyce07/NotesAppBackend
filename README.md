# NotesApp Backend API

A RESTful API built with Node.js, Express.js, and MongoDB following MVC architecture pattern.

## Project Structure

```
backend/
├── config/
│   └── database.js          # Database configuration
├── controllers/
│   ├── noteController.js    # Notes business logic
│   ├── contactController.js # Contact form logic
│   ├── userController.js    # User management logic
│   └── productController.js # Product management logic
├── middleware/
│   ├── errorHandler.js      # Global error handling
│   └── asyncHandler.js      # Async error wrapper
├── models/
│   ├── Note.js             # Note schema
│   ├── Contact.js          # Contact schema
│   ├── User.js             # User schema
│   └── Product.js          # Product schema
├── routes/
│   ├── notes.js            # Notes routes
│   ├── contact.js          # Contact routes
│   ├── auth.js             # Authentication routes
│   ├── users.js            # User routes
│   └── products.js         # Product routes
├── .env                    # Environment variables
├── .gitignore             # Git ignore file
├── package.json           # Dependencies
└── server.js              # Main server file
```

## API Endpoints

### Notes API
- `GET /api/notes` - Get all notes
- `GET /api/notes/:id` - Get single note
- `POST /api/notes` - Create new note
- `PUT /api/notes/:id` - Update note
- `DELETE /api/notes/:id` - Delete note

### Contact API
- `GET /api/contact` - Get all contacts
- `POST /api/contact` - Submit contact form
- `DELETE /api/contact/:id` - Delete contact

### Authentication API
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user

### Users API
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get single user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Products API
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Health Check
- `GET /api/health` - API health status

## Installation & Setup

1. Install dependencies:
```bash
npm install
```

2. Start MongoDB service

3. Run the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

## Environment Variables

Create a `.env` file in the backend directory:

```
MONGODB_URI=mongodb://localhost:27017/notesapp
PORT=5000
NODE_ENV=development
```

## Features

- ✅ MVC Architecture
- ✅ RESTful API Design
- ✅ MongoDB Integration
- ✅ Input Validation
- ✅ Error Handling
- ✅ CORS Support
- ✅ Environment Configuration
- ✅ Health Check Endpoint
