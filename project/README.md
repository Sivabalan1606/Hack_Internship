# Learning Management System (LMS)

A modern, responsive Learning Management System built with React, TypeScript, and Tailwind CSS. This project supports three user roles: Students, Instructors, and Admins with role-based access control.

## Features

### Student Features
- User registration and login
- Browse available courses
- Enroll in courses
- View lessons and course content
- Track course progress
- Student dashboard with enrolled courses

### Instructor Features
- Login and dashboard
- Create and manage courses
- Upload lessons/content
- View enrolled students
- Course statistics

### Admin Features
- Admin dashboard
- Manage users (students & instructors)
- Manage courses
- Platform-wide statistics

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Demo Credentials

### Student
- Email: `student@example.com`
- Password: `password`

### Instructor
- Email: `instructor@example.com`
- Password: `password`

### Admin
- Email: `admin@example.com`
- Password: `password`

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Input.tsx
│   ├── Navbar.tsx
│   └── ProtectedRoute.tsx
├── context/            # React context providers
│   └── AuthContext.tsx
├── data/               # Mock data
│   └── mockData.ts
├── pages/              # Page components
│   ├── LandingPage.tsx
│   ├── LoginPage.tsx
│   ├── RegisterPage.tsx
│   ├── CoursesPage.tsx
│   ├── CourseDetailPage.tsx
│   ├── LessonViewerPage.tsx
│   ├── student/
│   │   └── StudentDashboard.tsx
│   ├── instructor/
│   │   └── InstructorDashboard.tsx
│   └── admin/
│       └── AdminDashboard.tsx
├── types/              # TypeScript type definitions
│   └── index.ts
├── App.tsx             # Main app component with routing
└── main.tsx            # App entry point
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Features Implemented

✅ User authentication (JWT-based mock)
✅ Role-based access control
✅ Responsive design (mobile-friendly)
✅ Student dashboard with progress tracking
✅ Instructor dashboard with course management
✅ Admin dashboard with user management
✅ Course browsing and enrollment
✅ Lesson viewer with navigation
✅ Progress tracking

## Future Enhancements (Phase 2)

- [ ] Video player integration
- [ ] Quizzes and assessments
- [ ] Certificate generation
- [ ] AI tutor integration
- [ ] Discussion forums
- [ ] Live chat support
- [ ] Payment integration
- [ ] Backend API integration
- [ ] MongoDB database setup
- [ ] File upload for course materials

## Notes

- Currently uses mock data for demonstration
- Authentication is simulated with localStorage
- Ready for backend integration
- All API calls are placeholder and can be easily replaced with actual backend endpoints

## License

This project is created for internship demonstration purposes.

