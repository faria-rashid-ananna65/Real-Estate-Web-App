# Sweet Home — Full-Stack Real Estate Platform

A modern, full-stack real estate marketplace and property management web application built with the **MERN stack** and **Socket.io**. Sweet Home connects prospective buyers with property administrators through real-time messaging, dynamic search and filtering, infinite scroll discovery, and high-performance media delivery.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20App-f97316?style=for-the-badge)]( https://sweethome-af5g.onrender.com )
[![GitHub](https://img.shields.io/badge/GitHub-Repo-181717?style=for-the-badge&logo=github)]( https://github.com/faria-rashid-ananna65/Real-Estate-Web-App)
[![Stack](https://img.shields.io/badge/Stack-MERN-339933?style=for-the-badge&logo=mongodb&logoColor=white)](#tech-stack)

Website Screenshots
![Homepage Screenshot](./screenshot/Home.png)
![Landpage Screenshot](./screenshot/Login.png)
![Messagepage Screenshot](./screenshot/Message.png)
![Edit_Profilepage Screenshot](./screenshot/Edit_Profile.png)
![Admin Chatpage](./screenshot/Admin_chat.png)
![Admin Property Addpage](./screenshot/Admin_Add.png)


## Demo Credentials

To test the application without creating a new account, you can use the following demo accounts:

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@example.com` | `Admin1234` |
| **User** | `user@example.com` | `User1234` |

> **Note:** Please avoid deleting existing demo properties or changing demo account passwords.

---

## Key Features

- **JWT Authentication & Security:** Session handling via HTTP-only cookies and `bcryptjs`, role-based access control (Admin/User), and server hardening with `Helmet`, `Morgan`, and `Compression`.
- **Property & Contact CRUD (Admin):** Full create, read, update, and delete workflows for property listings and buyer inquiries.
- **Search, Filtering & Infinite Scroll:** Fast property discovery with multi-criteria filtering and smooth pagination.
- **Real-Time Chat & Media Uploads:** Instant messaging via **Socket.io** and image/video uploads powered by **ImageKit**.
- **Modern UI & Animations:** Responsive layouts built with **Tailwind CSS**, **GSAP**, and **Framer Motion**.

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, React Router DOM, Axios, Socket.io Client, Framer Motion, GSAP, React Hot Toast, Lucide React, React Icons
- **Backend:** Node.js, Express.js, Socket.io, JWT, Cookie Parser, bcryptjs, Helmet, Morgan, Compression
- **Database & Media:** MongoDB, Mongoose ODM, ImageKit SDK

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local instance or MongoDB Atlas)
- ImageKit account (for image and video uploads)


## 📁 Project Architecture

```text
Real Estate/
├── backend/
│   ├── src/
│   │   ├── config/              # Database & ImageKit configuration (db.js)
│   │   ├── controllers/         # Request handlers & business logic
│   │   ├── middleware/          # Auth & centralized errorHandler.js
│   │   ├── models/              # Mongoose schemas (Message, Conversation, etc.)
│   │   ├── routes/              # Express route definitions
│   │   ├── utils/               # Helper utilities
│   │   └── app.js               # Express app setup
│   ├── server.js                # Entry point (Express, Socket.io & static dist serving)
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── contexts/        # React Context providers
│   │   ├── hooks/           # Custom React hooks
│   │   ├── layouts/         # Page layout wrappers
│   │   ├── pages/           # Application pages/views
│   │   ├── services/        # Axios / API service layer
│   │   └── utils/           # Frontend helper utilities
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── vite.config.js
│   ├── package.json
│   └── .env.example
├── package.json             # Root build & start scripts
├── render.yaml              # Render deployment configuration
├── .gitignore
└── README.md
```

  ## 🔌 API Endpoints

All API routes are prefixed with `/api`.

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| **AUTH** | | | |
| `POST` | `/api/auth/register` | Public | Register a new user account |
| `POST` | `/api/auth/login` | Public | Login & set HTTP-only JWT cookie |
| `POST` | `/api/auth/logout` | Private | Clear auth cookie & logout |
| `GET` | `/api/auth/me` | Private | Get currently logged-in user |
| **CATEGORIES & MENU** | | | |
| `GET` | `/api/categories` | Public | Fetch all food categories |
| `GET` | `/api/menus` | Public | Fetch all menu items |
| `GET` | `/api/menus/:id` | Public | Get details of a single menu item |
| **CART** | | | |
| `GET` | `/api/cart` | Private | Get current user's cart items |
| `POST` | `/api/cart` | Private | Add an item to the cart |
| `PUT` | `/api/cart/:itemId` | Private | Update item quantity in cart |
| `DELETE` | `/api/cart/:itemId` | Private | Remove an item from cart |
| **ORDERS** | | | |
| `POST` | `/api/orders` | Private | Place a new food order |
| `GET` | `/api/orders/my-orders` | Private | Get logged-in user's order history |
| **MESSAGES** | | | |
| `POST` | `/api/messages` | Public | Send a contact/support message |
| **ADMIN** | | | |
| `GET` | `/api/admin/stats` | Admin | Dashboard overview & analytics |
| `POST` | `/api/categories` | Admin | Create a new category |
| `POST` | `/api/menus` | Admin | Add a new menu item (with ImageKit) |
| `GET` | `/api/orders` | Admin | View all customer orders |
| `PUT` | `/api/orders/:id/status` | Admin | Update order delivery status |

---

## Environment Variables

### Backend (.env)

Copy `backend/.env.example` to `backend/.env` and fill in:

```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sweethome
JWT_SECRET=your_jwt_secret_here
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
CLIENT_URL=http://localhost:5173
```

### Frontend (.env)

Copy `frontend/.env.example` to `frontend/.env`:

```
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Sweet Home
VITE_APP_URL=http://localhost:5173
```

## Installation

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Start MongoDB

Make sure MongoDB is running locally, or update `MONGODB_URI` in `backend/.env` with your MongoDB Atlas connection string.

### 4. Start Backend Server

```bash
cd backend
npm run dev
```

### 5. Start Frontend Dev Server

```bash
cd frontend
npm run dev
```

## Admin Credentials

### Admin 1
- Email: ad***1@*******.com
- Password: Admin***


## Default User Registration

Users can register at `/register` with:
- Name
- Email
- Phone Number
- Password

### Author

**Faria (Faria WebDev)**
**GitHub: (https://github.com/faria-rashid-ananna65)**
**LinkedIn: (https://www.linkedin.com/in/faria-rashid-ananna-a06839335)**

## License

MIT


