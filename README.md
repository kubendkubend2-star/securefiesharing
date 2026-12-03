# VaultShare — Secure File Sharing System

A beginner-friendly, full-stack **Secure File Sharing System** built with **React**, **Node.js**, **Express**, **MongoDB Atlas**, **JWT Authentication**, and **Multer**.

---

## Features

- **User Authentication**: Register, log in, and log out securely using JWT tokens and `bcryptjs` password hashing.
- **Dashboard**: Welcome message, total uploaded files count, total shared files count, and recent files table.
- **File Management**: Upload files (`PDF`, `DOCX`, `JPG`, `PNG`, `TXT` up to 10 MB), search/view uploaded files, download private files, and delete files.
- **Secure File Sharing**: Generate a unique share link for any file, copy the link with one click, track download counts, and allow anyone with the link to view file details and download it.
- **Responsive Purple UI**: Clean sidebar navigation, rounded cards and buttons, and mobile drawer support.

---

## Project Structure

```text
secure file sharing/
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── package.json
│   ├── server.js
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── fileController.js
│   │   └── shareController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── uploadMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── File.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── fileRoutes.js
│   │   └── shareRoutes.js
│   └── uploads/
└── frontend/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── api/
        │   └── api.js
        ├── context/
        │   └── AuthContext.jsx
        ├── utils/
        │   └── format.js
        ├── components/
        │   ├── FileIcon.jsx
        │   ├── Layout.jsx
        │   ├── ProtectedRoute.jsx
        │   ├── ShareModal.jsx
        │   └── Sidebar.jsx
        └── pages/
            ├── DashboardPage.jsx
            ├── LoginPage.jsx
            ├── MyFilesPage.jsx
            ├── ProfilePage.jsx
            ├── PublicSharePage.jsx
            ├── RegisterPage.jsx
            ├── SharedFilesPage.jsx
            └── UploadFilePage.jsx
```

---

## Step 1: Configure MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and sign in (or create a free account).
2. Create a new project and click **Build a Database** -> choose the **M0 Free** shared cluster.
3. Under **Security -> Database Access**, click **Add New Database User**:
   - Choose **Password** authentication.
   - Enter a username and password (avoid special characters like `@` or `/` in the password, or URL-encode them).
   - Grant **Read and write to any database** permission.
4. Under **Security -> Network Access**, click **Add IP Address**:
   - For local development, click **Add Current IP Address** (or **Allow Access from Anywhere** `0.0.0.0/0` for testing).
5. Go to **Deployment -> Database**, click **Connect** on your cluster -> **Drivers** -> copy the connection string:
   ```text
   mongodb+srv://<username>:<password>@<cluster-url>/secure_file_sharing?retryWrites=true&w=majority
   ```
   Replace `<username>`, `<password>`, and `<cluster-url>` with your real values.

---

## Step 2: Set Up Environment Variables

### Backend (`backend/.env`)
Copy `backend/.env.example` to `backend/.env` and fill in your values:

```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/secure_file_sharing?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_strong_random_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
MAX_FILE_SIZE_MB=10
```

> Never commit your `.env` file or expose your `MONGO_URI` or `JWT_SECRET`.

### Frontend (`frontend/.env`)
Copy `frontend/.env.example` to `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

---

## Step 3: Install Dependencies

Open two separate terminals (or run one after the other):

### Terminal 1 — Backend
```bash
cd backend
npm install
```

### Terminal 2 — Frontend
```bash
cd frontend
npm install
```

---

## Step 4: Run Backend and Frontend Separately

### Start the Backend Server
```bash
cd backend
npm run dev
```
The API server runs at `http://localhost:5000`.

### Start the Frontend App
```bash
cd frontend
npm run dev
```
The React app runs at `http://localhost:5173`.

---

## API Endpoints

| Method | Endpoint | Access | Description |
| ------ | -------- | ------ | ----------- |
| `POST` | `/api/auth/register` | Public | Register a new user |
| `POST` | `/api/auth/login` | Public | Log in and receive JWT |
| `GET` | `/api/auth/profile` | Private | Get user profile & stats |
| `POST` | `/api/files/upload` | Private | Upload a file (PDF, DOCX, JPG, PNG, TXT) |
| `GET` | `/api/files` | Private | List all files of logged-in user |
| `GET` | `/api/files/:id/download` | Private | Download an owned file |
| `DELETE` | `/api/files/:id` | Private | Delete an owned file |
| `POST` | `/api/files/:id/share` | Private | Generate a unique share link |
| `GET` | `/api/share/:token` | Public | Get shared file metadata (`?download=true` downloads file) |
