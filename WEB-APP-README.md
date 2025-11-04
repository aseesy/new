# Full-Stack Web Login Application

A complete, production-ready web application with authentication system built with modern technologies.

## 🚀 Features

- **User Authentication**: Complete registration, login, and logout functionality
- **JWT Tokens**: Secure authentication with access and refresh tokens
- **Password Security**: Bcrypt password hashing
- **Protected Routes**: Frontend route guards for authenticated content
- **Token Refresh**: Automatic token refresh on expiration
- **Responsive UI**: Beautiful, mobile-friendly interface with Tailwind CSS
- **Type Safety**: Full TypeScript implementation for both frontend and backend
- **MongoDB Database**: Persistent user data storage
- **Modern Stack**: React, Express, MongoDB, and TypeScript

## 📁 Project Structure

```
.
├── backend/                 # Express.js API Server
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── controllers/    # Route controllers
│   │   ├── middleware/     # Authentication middleware
│   │   ├── models/         # MongoDB models
│   │   ├── routes/         # API routes
│   │   ├── utils/          # JWT utilities
│   │   └── server.ts       # Main server file
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
└── web-frontend/           # React Web Application
    ├── src/
    │   ├── components/     # Reusable components
    │   ├── contexts/       # React contexts (Auth)
    │   ├── pages/          # Page components
    │   ├── services/       # API services
    │   ├── styles/         # Global styles
    │   ├── types/          # TypeScript types
    │   ├── App.tsx         # Main app component
    │   └── main.tsx        # Entry point
    ├── package.json
    ├── tsconfig.json
    ├── vite.config.ts
    └── .env.example
```

## 🛠️ Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **JWT** - Authentication tokens
- **Bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Context API** - State management

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **MongoDB** (local or MongoDB Atlas)

## 🚀 Getting Started

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file with your configuration
# Required variables:
# - PORT=5000
# - MONGODB_URI=mongodb://localhost:27017/login-app
# - JWT_SECRET=your-secret-key
# - JWT_REFRESH_SECRET=your-refresh-secret-key
# - CLIENT_URL=http://localhost:5173

# Start development server
npm run dev
```

The backend server will start on `http://localhost:5000`

### 2. Frontend Setup

```bash
# Navigate to frontend directory
cd web-frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env file
# VITE_API_URL=http://localhost:5000/api

# Start development server
npm run dev
```

The frontend will start on `http://localhost:5173`

## 🗄️ Database Setup

### Option 1: Local MongoDB

1. Install MongoDB on your system
2. Start MongoDB service:
   ```bash
   mongod
   ```
3. Database will be created automatically when the backend starts

### Option 2: MongoDB Atlas (Cloud)

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get your connection string
4. Update `MONGODB_URI` in backend `.env` file

## 📡 API Endpoints

### Authentication Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register new user | No |
| POST | `/api/auth/login` | Login user | No |
| POST | `/api/auth/logout` | Logout user | Yes |
| POST | `/api/auth/refresh` | Refresh access token | No |
| GET | `/api/auth/profile` | Get user profile | Yes |
| GET | `/api/health` | Health check | No |

### Request Examples

#### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

#### Get Profile (Protected)
```bash
curl -X GET http://localhost:5000/api/auth/profile \
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN"
```

## 🎨 Frontend Routes

| Route | Description | Protected |
|-------|-------------|-----------|
| `/` | Home page | No |
| `/login` | Login page | No |
| `/register` | Registration page | No |
| `/dashboard` | User dashboard | Yes |

## 🔐 Authentication Flow

1. **Registration**: User creates account → Password hashed → User saved to DB → Tokens generated
2. **Login**: User submits credentials → Password verified → Tokens generated and returned
3. **Token Storage**: Tokens stored in localStorage
4. **API Requests**: Access token sent in Authorization header
5. **Token Refresh**: When access token expires, refresh token used to get new access token
6. **Logout**: Refresh token removed from DB, tokens cleared from localStorage

## 🔒 Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Tokens**: Separate access and refresh tokens
- **Token Expiration**: Access token (15m), Refresh token (7d)
- **HTTP-Only Cookies**: Option for secure cookie storage (not currently implemented but easy to add)
- **CORS Protection**: Configured for specific origins
- **Input Validation**: Server-side validation
- **MongoDB Injection Protection**: Mongoose sanitization

## 📦 Building for Production

### Backend
```bash
cd backend
npm run build
npm start
```

### Frontend
```bash
cd web-frontend
npm run build
# Built files will be in dist/ directory
```

## 🧪 Testing

### Backend Health Check
```bash
curl http://localhost:5000/api/health
```

### Frontend
Open browser to `http://localhost:5173`

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/login-app
JWT_SECRET=your-super-secret-jwt-key
JWT_REFRESH_SECRET=your-super-secret-refresh-key
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)
```env
VITE_API_URL=http://localhost:5000/api
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string in `.env`
- Verify network access (for Atlas)

### CORS Errors
- Ensure `CLIENT_URL` in backend `.env` matches frontend URL
- Check CORS middleware configuration

### Token Errors
- Clear localStorage in browser
- Check token expiration settings
- Verify JWT secrets are set correctly

## 📚 Additional Features to Implement

- [ ] Email verification
- [ ] Password reset functionality
- [ ] OAuth integration (Google, GitHub)
- [ ] Rate limiting
- [ ] Input sanitization
- [ ] Helmet.js for security headers
- [ ] Redis for token blacklisting
- [ ] File upload for profile pictures
- [ ] User roles and permissions

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created as a demonstration of full-stack authentication implementation.

---

## Quick Start Commands

**Terminal 1 (Backend):**
```bash
cd backend && npm install && npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd web-frontend && npm install && npm run dev
```

**Terminal 3 (MongoDB - if local):**
```bash
mongod
```

Then open `http://localhost:5173` in your browser! 🎉
