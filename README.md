# Sweet Home — Full-Stack Real Estate Platform

A modern, full-stack real estate marketplace and property management web application built with the **MERN stack** and **Socket.io**. Sweet Home connects prospective buyers with property administrators through real-time messaging, dynamic search and filtering, infinite scroll discovery, and high-performance media delivery.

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

### Admin 2
- Email: ad***2@*****.com
- Password: Admin***

## Default User Registration

Users can register at `/register` with:
- Name
- Email
- Phone Number
- Password



