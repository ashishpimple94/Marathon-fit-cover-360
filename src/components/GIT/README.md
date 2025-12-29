# GIT Portal - Grievance Redressal System

A comprehensive grievance redressal system for Gharda Institute Of Technology, built with Node.js, Express, React.js, and MongoDB.

## Features

- **User Authentication**: Register, Login, Password Management
- **Grievance Management**: Submit, Track, and View Grievances
- **Role-based Access**: Different dashboards for Students, Staff, Faculty, Stakeholders, and Admin
- **Admin Panel**: Manage all grievances, update status, add resolutions
- **Comments System**: Communication between users and admins
- **Responsive Design**: Works on all devices

## Tech Stack

- **Backend**: Node.js, Express.js, MongoDB (Mongoose)
- **Frontend**: React.js, React Router
- **Authentication**: JWT (JSON Web Tokens)
- **Styling**: CSS3 with modern design

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Setup Instructions

1. **Install all dependencies**:
```bash
npm run install-all
```

2. **Set up environment variables**:
   - Copy `server/.env.example` to `server/.env`
   - Update the values in `server/.env`:
     ```
     PORT=5000
     MONGODB_URI=mongodb://localhost:27017/git_grievance_portal
     JWT_SECRET=your_jwt_secret_key_here_change_this_in_production
     NODE_ENV=development
     ```

3. **Start MongoDB** (if using local MongoDB):
```bash
mongod
```

4. **Run the application**:
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend React app on `http://localhost:3000`

## Default Admin Account

After first run, you can create an admin user manually in MongoDB or use this default:
- **Username**: admin
- **Password**: admin123

(Note: You'll need to create this user in the database or modify the code to create it automatically)

## Project Structure

```
├── server/                 # Backend code
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Auth middleware
│   └── index.js          # Server entry point
├── client/                # Frontend React app
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React context
│   │   └── App.js        # Main app component
│   └── public/           # Static files
└── package.json          # Root package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Grievances
- `GET /api/grievances` - Get user's grievances
- `POST /api/grievances` - Create new grievance
- `GET /api/grievances/:id` - Get single grievance
- `POST /api/grievances/:id/comments` - Add comment

### Admin
- `GET /api/admin/grievances` - Get all grievances (with filters)
- `PUT /api/admin/grievances/:id` - Update grievance
- `GET /api/admin/stats` - Get statistics

### User Profile
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/change-password` - Change password

## Contact Information

**Admission 2025-26:**
- Engineering: 9561931427 / 9922940076 / 9923265075 / 9145363639 / 9552700888
- MCA: 9822321906
- MMS: 8669195742 / 9422152788

**Departments:**
- Registrar: 9763305297
- Academics: 9420376273
- Accounts: 7798312364
- Exam: 8087211980
- IT Helpdesk: Contact IT Department

## License

This project is designed for Gharda Institute Of Technology.

## Developer

Designed by Amol Salunkhe, GIT

