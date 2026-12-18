# NGO Volunteer Management System

A MERN stack project (MongoDB, Express, React, Node.js) that connects NGOs, volunteers and administrators.

**Current status: Stage 1 - Project structure and environment setup.**

## 1. What to install first

| Tool | Why you need it | Check it works |
|------|-----------------|----------------|
| Node.js (LTS, version 18 or newer) from https://nodejs.org | Runs JavaScript on your computer and gives you `npm` | `node -v` and `npm -v` |
| MongoDB Community Server from https://www.mongodb.com/try/download/community | The database | `mongod --version` |
| VS Code from https://code.visualstudio.com | Code editor | - |
| Git (optional) | Version control | `git --version` |

Tip: instead of installing MongoDB, you can use a free MongoDB Atlas cloud database. Create a cluster, copy its connection string and paste it as `MONGO_URI` in `backend/.env`.

## 2. Folder structure

```
ngo-volunteer-management-system/
├── README.md
├── PROJECT_PROGRESS.md
├── backend/                 (Node.js + Express server)
│   ├── config/              database connection
│   ├── controllers/         the logic of each API
│   ├── middleware/          login check, role check, error handling
│   ├── models/              MongoDB collections (schemas)
│   ├── routes/              API URLs
│   ├── utils/               small helper functions
│   ├── server.js            starting point of the backend
│   ├── package.json
│   └── .env.example
└── frontend/                (React + Vite)
    ├── public/
    ├── src/
    │   ├── assets/          images
    │   ├── components/      reusable parts (Navbar, Sidebar, ...)
    │   ├── context/         login state shared by all pages
    │   ├── pages/           full pages (Home, Login, Dashboards, ...)
    │   ├── services/        Axios API setup
    │   ├── App.jsx          page routes
    │   ├── main.jsx         starting point of the frontend
    │   └── index.css        global styles (green theme)
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── .env.example
```

## 3. Install and run (Stage 1)

Open two terminals in VS Code (Terminal > New Terminal).

### Backend

```
cd backend
npm install
```

Create the settings file. On Windows run `copy .env.example .env`, on Mac/Linux run `cp .env.example .env`. Then open `backend/.env` and change `JWT_SECRET` to any long random text.

Start MongoDB (if you installed it locally, it usually runs automatically as a service), then:

```
npm run dev
```

You should see:

```
Server running on http://localhost:5000
MongoDB connected: 127.0.0.1
```

Test it in your browser: http://localhost:5000/api/health should show `{"success":true,"message":"NGO Volunteer API is running"}`.

### Frontend

```
cd frontend
npm install
```

Create the settings file the same way (`copy .env.example .env` on Windows or `cp .env.example .env` on Mac/Linux), then:

```
npm run dev
```

Open http://localhost:5173. You should see a card saying "Backend says: NGO Volunteer API is running".

## 4. Common problems

- **MongoDB connection failed**: MongoDB is not running, or `MONGO_URI` is wrong.
- **Port already in use**: change `PORT` in `backend/.env` and update `VITE_API_URL` in `frontend/.env`.
- **"Cannot reach the backend" message**: the backend terminal is not running, or the CORS address (`CLIENT_URL`) does not match the frontend address.
- After changing a `.env` file, stop the server (Ctrl + C) and start it again.

## 5. Planned stages

1. Project structure and environment setup (this stage)
2. Database models (10 collections)
3. Authentication and role-based access (JWT, bcrypt)
4. Admin module
5. NGO module
6. Volunteer module
7. Events, tasks, donations, contact and feedback
8. Home page and dashboards design
9. Sample data, testing and fixes
10. Documentation and deployment
