export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: {
    id: string;
    name: string;
  };
  thumbnail?: string;
  duration: string;
  lessons: Lesson[];
  enrolledStudents?: number;
  createdAt: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  duration: string;
  order: number;
  courseId: string;
}

export interface Enrollment {
  id: string;
  courseId: string;
  studentId: string;
  progress: number;
  completedLessons: string[];
  enrolledAt: string;
}

