# Wanderlust - Full Stack Airbnb Clone (MERN)

Wanderlust is a full-stack web application inspired by Airbnb, built using the MERN stack (MongoDB, Express, React, Node.js). It allows users to browse unique stays, search destinations, add their own property listings with images, leave real-time reviews, and view interactive map locations.

---

## 🚀 Features

- **User Authentication & Authorization**: Secure signup, login, and JWT token-based authentication with bcrypt password hashing.
- **Listings Management (CRUD)**: Create, view, edit, and delete property listings with image uploads.
- **Interactive OpenStreetMap**: Integrated Leaflet.js map with dynamic geocoding for listing locations.
- **Real-Time Reviews System**: Registered users can post and delete reviews with instant SPA state updates without page reloading.
- **Smart Return-To Redirect**: Unauthenticated users are prompted to log in and automatically redirected back to their previous page.
- **Tax Calculation Toggle**: Toggle button to calculate total stay price including 18% GST in real-time.
- **Responsive Design**: Fully responsive layout tailored for mobile, tablet, and desktop screens using Tailwind CSS.

---

## 🛠️ Tech Stack

### Frontend
- **React.js** (Vite)
- **Tailwind CSS** (Styling & Layouts)
- **React Router DOM** (Client-side routing)
- **React Leaflet** (OpenStreetMap integration)
- **Lucide React** (Icons)

### Backend
- **Node.js** & **Express.js** (REST API)
- **MongoDB Atlas** & **Mongoose** (Database)
- **JSON Web Tokens (JWT)** & **Bcryptjs** (Authentication)
- **Multer** & **Cloudinary** (Image storage)

---

## 💻 Local Setup & Installation

### Prerequisites
- Node.js installed on your machine
- MongoDB Atlas database connection URI

### 1. Clone Repository
```bash
git clone https://github.com/Prathamdev197/wanderlust.git
cd wanderlust
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` folder:
```env
PORT=8080
ATLASDB_URL=mongodb+srv://<username>:<password>@cluster0.mongodb.net/wanderlust
JWT_SECRET=wanderlust_jwt_super_secret_key_2026
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

Run backend server:
```bash
node app.js
```

### 3. Setup Frontend
Open a new terminal tab and navigate to `frontend/`:
```bash
cd frontend
npm install
npm run dev
```

The frontend app will launch at `http://localhost:5173`.

---

## 👤 Author & License

Created and maintained by **Pratham Shende**.
This project is licensed under the [ISC License](LICENSE).
