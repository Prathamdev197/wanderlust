# Basera - Map-Based Property Rental Platform (MERN)

**Basera** is a full-stack map-based property rental web application built using the MERN stack (**MongoDB, Express.js, React.js, Node.js**). It enables users to discover unique stays, filter and search properties, publish listings with cloud-hosted images, post real-time reviews, and explore property locations on interactive maps.

---

## 🚀 Features

- **Interactive Map Integration**: Integrated **OpenStreetMap** using **React Leaflet** and dynamic Nominatim geocoding to display property locations.
- **Property Listings Management (CRUD)**: Create, browse, edit, and delete property listings with multi-format image uploads via **Cloudinary** and **Multer**.
- **User Authentication & Authorization**: Secure signup and login with **JWT** authentication, `bcryptjs` password hashing, and custom middleware for route protection and ownership-based authorization.
- **Request Security & Validation**: Input validation using **Joi** schemas and modular Express error handling across REST endpoints.
- **Real-Time Reviews System**: Authenticated users can post and delete property reviews with instant UI updates.
- **Search, Category Filtering & Price Breakdown**: Filter listings by category or search keywords, plus a real-time 18% GST price calculation toggle.
- **Smart Return-To Redirect**: Prompts unauthenticated users to log in and redirects them back to their intended page.
- **Responsive Design**: Mobile-first layout built with **Tailwind CSS**.

---

## 🛠️ Tech Stack

### Frontend
- **React.js** (Vite) & **React Context API**
- **Tailwind CSS**
- **React Router DOM**
- **React Leaflet** & **Leaflet** (OpenStreetMap)
- **Axios** & **Lucide React**

### Backend
- **Node.js** & **Express.js** (Modular REST API)
- **MongoDB Atlas** & **Mongoose** (Interconnected `User`, `Listing`, and `Review` schemas)
- **JSON Web Tokens (JWT)** & **Bcryptjs**
- **Joi** (Schema validation)
- **Multer** & **Cloudinary** (Cloud image storage)

---

## 💻 Local Setup & Installation

### Prerequisites
- Node.js installed on your machine
- MongoDB Atlas connection URI (or local MongoDB instance)
- Cloudinary account credentials

### 1. Clone Repository
```bash
git clone https://github.com/Prathamdev197/basera.git
cd basera
```

### 2. Setup Backend
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` folder:
```env
PORT=8080
ATLASDB_URL=mongodb+srv://<username>:<password>@cluster0.mongodb.net/basera
JWT_SECRET=your_jwt_secret_key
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
Licensed under the **ISC License**.
