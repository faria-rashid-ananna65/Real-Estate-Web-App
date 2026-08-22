# Sweet Home - MERN Stack Real Estate Website

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- ImageKit account (for image/video uploads)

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
VITE_API_URL=http://localhost:5000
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

Server runs on http://localhost:5000

### 5. Start Frontend Dev Server

```bash
cd frontend
npm run dev
```

Frontend runs on http://localhost:5173

## Admin Credentials

### Admin 1
- Email: admin1@sweethome.com
- Password: Admin123

### Admin 2
- Email: admin2@sweethome.com
- Password: Admin456

## Default User Registration

Users can register at `/register` with:
- Name
- Email
- Phone Number
- Password

## Features

- JWT authentication with HTTP-only cookies
- Role-based access (Admin/User)
- Property CRUD (Admin only)
- Contact CRUD (Admin only)
- Real-time chat with Socket.io
- Image/video upload with ImageKit
- GSAP & Framer Motion animations
- Responsive design
- Infinite scroll
- Search & filter

## Tech Stack

### Frontend
- React 18
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Framer Motion
- GSAP
- Socket.io Client
- React Hot Toast
- React Icons
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB + Mongoose
- JWT + Cookie Parser + bcryptjs
- Socket.io
- ImageKit SDK
- Helmet + Morgan + Compression
