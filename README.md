# Campus Events 🎓

A full-stack event management platform designed for the IIT (ISM) Dhanbad community. Campus Events provides a centralized platform where students can discover and register for campus events, while organizers can create, manage, and track their events.

**Live Demo:** [Campus Events](https://event-management-red-two.vercel.app/)

**Repository:** [GitHub](https://github.com/princekamriya321-sys/Event_Management)

---

## ✨ Features

### 👨‍🎓 Student
- Browse upcoming campus events.
- Search events by name and filter by category.
- View detailed event information.
- Register for events.
- View personal event registrations.
- Cancel existing registrations.

### 🧑‍💼 Organizer
- Create and publish campus events.
- Update and delete events.
- Manage events through an organizer dashboard.
- View registered participants for individual events.
- Access event registration statistics.

### 🛡️ Admin
- Role-based access to event management functionality.
- Manage events across the platform.
- Access organizer-level event management capabilities.

### 🔐 Authentication & Authorization
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- HTTP-only cookie-based token handling.
- Role-based route protection for Students, Organizers, and Admins.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router |
| State Management | React Context API |
| API Requests | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcrypt |
| Deployment | Vercel, Render |

---

## 📁 Project Structure

```text
Event_Management/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── db/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── utils/
│   │   ├── app.js
│   │   ├── constants.js
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── pages/
│   │   └── sections/
│   ├── public/
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB Atlas account or a local MongoDB instance
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/princekamriya321-sys/Event_Management.git

cd Event_Management
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory:

```env
PORT=3000
NODE_ENV=development

MONGODB_URL=your_mongodb_connection_string

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=1d

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=10d

FRONTEND_URL=http://localhost:5173
```

Start the backend development server:

```bash
npm run dev
```

The backend will run at:

`http://localhost:3000`

### 3. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
npm install
```

Create a `.env` file inside the `frontend` directory:

```env
VITE_API_URL=http://localhost:3000/api/v1
```

Start the frontend development server:

```bash
npm run dev
```

The frontend will be available at:

`http://localhost:5173`

---

## 🌐 Deployment

The application is deployed using:

| Component | Platform | URL |
|---|---|---|
| Frontend | Vercel | [Live Application](https://event-management-red-two.vercel.app/) |
| Backend | Render | [Backend Service](https://campus-events-backend-jmi0.onrender.com/) |
| Database | MongoDB Atlas | Cloud Database |

### Production Environment Variables

**Backend (Render):**

- `NODE_ENV`
- `MONGODB_URL`
- `ACCESS_TOKEN_SECRET`
- `ACCESS_TOKEN_EXPIRY`
- `REFRESH_TOKEN_SECRET`
- `REFRESH_TOKEN_EXPIRY`
- `FRONTEND_URL`

**Frontend (Vercel):**

- `VITE_API_URL`

Never commit environment files or expose database credentials and authentication secrets in the repository.

---

## 🔑 User Roles

The platform supports three roles:

| Role | Access |
|---|---|
| Student | Browse events and manage personal registrations |
| Organizer | Create and manage events and view participants |
| Admin | Access administrative event management capabilities |

Newly registered users receive the Student role by default. Organizer and Admin privileges are assigned separately.

---

## 🚀 Future Improvements

Some potential enhancements for the platform include:

- Email notifications for event registrations.
- Event attendance tracking.
- Event image uploads.
- Advanced analytics for organizers.
- Event recommendations.
- Improved admin dashboard and user management.

---

## 👨‍💻 Author

**Prince Kamriya**

B.Tech | Petroleum Engineering  
IIT (ISM) Dhanbad

[GitHub](https://github.com/princekamriya321-sys)

---

⭐ If you find this project interesting, consider giving the repository a star!

Built with a focus on learning, practical development, and solving campus-level problems.
