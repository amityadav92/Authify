# 🔐 Authify - User Authentication System

Authify is a Full Stack User Authentication System built using HTML, CSS, JavaScript, Node.js, Express.js and MongoDB.

It provides secure user registration, login, password hashing and JWT-based authentication to protect user profiles.

## 🚀 Features

- User Registration
- User Login
- Secure Password Hashing using bcryptjs
- JWT Token Generation
- JWT Authentication Middleware
- Protected Profile API
- User Dashboard
- Logout Functionality
- MongoDB Database Integration
- API Testing using Postman

## 🛠️ Technology Stack

### Frontend
- HTML5
- CSS3
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token (JWT)

### API Testing
- Postman

## 📁 Project Structure

```text
Authify/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── authController.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   └── User.js
│   │
│   ├── routes/
│   │   └── authRoutes.js
│   │
│   ├── .env
│   ├── .gitignore
│   ├── server.js
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone Repository

```bash
git clone https://github.com/amityadav92/Authify.git
```

### 2. Navigate to Backend

```bash
cd Authify/backend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the backend folder.

Add the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_random_secret_key
```

Replace the MongoDB URI and JWT secret with your own values.

### 5. Start Backend Server

```bash
npm run dev
```

Backend will run on:

```text
http://localhost:5000
```

### 6. Run Frontend

Open `frontend/index.html` using VS Code Live Server.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | Get authenticated user profile |

## 🔒 Authentication & Security

- Passwords are hashed using bcryptjs.
- JWT tokens are generated after successful login.
- Protected routes require a valid JWT token.
- User profile API verifies authentication before returning user details.
- Passwords are excluded from profile responses.

## 🧪 API Testing

All backend APIs are tested using Postman.

Tested functionalities:

- User Registration
- User Login
- Invalid Login Credentials
- JWT Token Generation
- Protected Profile Access
- Invalid Token
- Unauthorized Access

## 👨‍💻 Author

**Amit Yadav**

GitHub: https://github.com/amityadav92

## ⭐ Project Name

Authify - User Authentication System