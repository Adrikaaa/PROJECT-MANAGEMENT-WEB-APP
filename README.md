# 🚀 Project Management Web App

A full-stack **Project Management Web Application** built using the **MERN Stack**. The application helps teams organize projects, manage tasks, collaborate through notes, and track project progress with a clean and responsive interface.

## 🌐 Live Demo

**Frontend:** https://project-management-lyart-ten-69.vercel.app

**Backend API:** https://project-management-web-app-cpkp.onrender.com

---

# ✨ Features

### 🔐 Authentication
- User Registration
- User Login
- JWT Authentication
- Secure HTTP-only Cookies
- Protected Routes

### 📁 Project Management
- Create Projects
- Update Project Details
- Delete Projects
- View All Projects
- Assign Team Members

### ✅ Task Management
- Create Tasks
- Edit Tasks
- Delete Tasks
- Track Task Status
- Set Priorities

### 📝 Notes
- Add Notes
- Edit Notes
- Delete Notes
- Organize project discussions

### 🛡 Security
- JWT Authentication
- Password Hashing using bcrypt
- Cookie-based Authentication
- CORS Protection
- Environment Variables

---

# 🛠 Tech Stack

## Frontend
- React.js
- Vite
- React Router
- Axios
- Tailwind CSS

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose

## Authentication
- JWT
- bcrypt
- cookie-parser

## Deployment
- Frontend → Vercel
- Backend → Render
- Database → MongoDB Atlas

---

# 📂 Project Structure

```
PROJECT-MANAGEMENT-WEB-APP
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middlewares
│   ├── utils
│   └── app.js
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── context
│   │   ├── services
│   │   └── assets
│
└── README.md
```

---

# ⚙️ Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=8000

MONGO_URI=YOUR_MONGODB_URI

ACCESS_TOKEN_SECRET=YOUR_SECRET
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=YOUR_SECRET
REFRESH_TOKEN_EXPIRY=7d

CORS_ORIGIN=http://localhost:5173,https://project-management-lyart-ten-69.vercel.app
```

Create a `.env` file inside the frontend directory.

```env
VITE_API_URL=https://project-management-web-app-cpkp.onrender.com/api/v1
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/Adrikaaa/PROJECT-MANAGEMENT-WEB-APP.git
```

```bash
cd PROJECT-MANAGEMENT-WEB-APP
```

---

## Backend Setup

```bash
cd backend
```

Install dependencies

```bash
npm install
```

Run the server

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend
```

Install dependencies

```bash
npm install
```

Run the application

```bash
npm run dev
```

---

# 📸 Screenshots

> Add screenshots of:
- Login Page
- Dashboard
- Projects
- Tasks
- Notes

---

# 🔮 Future Improvements

- Email Verification
- Password Reset
- File Attachments
- Activity Logs
- Notifications
- Real-time Collaboration
- Team Roles & Permissions
- Search & Filters
- Dark Mode
- Analytics Dashboard

---

# 👩‍💻 Author

**Adrika Banerjee**

## 👥 Contributors

This project was developed as a collaborative team project.

- **Adrika Banerjee**
  - Backend Development
  - REST API Design
  - Database Design
  - Authentication & Authorization
  - Backend Deployment (Render)
  - Frontend–Backend Integration
  - Production Debugging & CORS Configuration

- **Frontend Team**
  - Bishakha Karmakar
  - Swastik Bose
  - Harapriya Dash
  - Reetaja Mitra
  - Rajashree Talukdar

- GitHub: https://github.com/Adrikaaa
- LinkedIn: *(Add your LinkedIn profile here)*

---

# ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub.

It helps the project reach more developers and motivates future improvements.
