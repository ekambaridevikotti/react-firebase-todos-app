# React Firebase Todos Application

A production-ready Todos application built using React, Firebase, and Context API.  
The application demonstrates authentication, protected routing, and full CRUD operations following clean architecture principles.  
The UI is styled using Tailwind CSS and shadcn/ui for a modern and responsive experience.

---

## 🚀 Features

- User authentication using Firebase (Email & Password)
- Global authentication state management using Context API
- Protected routes using React Router
- Create, read, update, delete todos
- Toggle todo status (completed / pending)
- Filter todos by status
- Clean service-based Firebase integration
- Responsive UI using Tailwind CSS and shadcn/ui

---

## 🛠 Tech Stack

- **Frontend:** React, React Router
- **State Management:** Context API
- **Backend Services:** Firebase Authentication, Firestore
- **HTTP Client:** Axios
- **Styling:** Tailwind CSS, shadcn/ui
- **Build Tool:** Vite

---

## 📂 Project Structure

src/

│

├── components/

│   ├── Navbar.jsx

│   ├── Sidebar.jsx

│   ├── Footer.jsx

│   ├── TodoModal.jsx

│

├── context/

│   └── AuthContext.jsx

│

├── pages/

│   ├── Login.jsx

│   ├── Signup.jsx

│   └── Todos.jsx

│

├── routes/

│   └── ProtectedRoute.jsx

│

├── services/

│   ├── auth.service.js

│   └── todo.service.js

│

├── firebase/

│   └── firebase.config.js

│

├── App.jsx

└── main.jsx



---

## 🔐 Authentication Flow

- Users can sign up and log in using email and password
- Authentication state is managed globally using Context API
- Only authenticated users can access the Todos dashboard
- Unauthorized users are redirected to the login page

---

## 🔄 Todos Functionality

- Each authenticated user can manage their own todos
- Todos support create, update, delete, and status toggle operations
- Todos can be filtered by completed and pending states
- Editing a todo is handled using a modal dialog

---

## 🔒 Environment Variables

Firebase configuration is managed using environment variables:

VITE_FIREBASE_API_KEY

VITE_FIREBASE_AUTH_DOMAIN

VITE_FIREBASE_PROJECT_ID

VITE_FIREBASE_STORAGE_BUCKET

VITE_FIREBASE_MESSAGING_SENDER_ID

VITE_FIREBASE_APP_ID

---

## ▶️ Running the Project

```bash
npm install
npm run dev
