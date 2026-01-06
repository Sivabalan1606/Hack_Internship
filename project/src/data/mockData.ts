import { Course, Enrollment } from '../types';

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Introduction to Web Development',
    description: 'Learn the fundamentals of HTML, CSS, and JavaScript to build modern websites.',
    instructor: {
      id: '2',
      name: 'Jane Instructor',
    },
    duration: '8 weeks',
    enrolledStudents: 245,
    createdAt: '2024-01-15',
    lessons: [
      {
        id: 'l1',
        title: 'Getting Started with HTML',
        description: 'Introduction to HTML structure and elements',
        content: 'HTML (HyperText Markup Language) is the standard markup language for creating web pages...',
        duration: '30 min',
        order: 1,
        courseId: '1',
      },
      {
        id: 'l2',
        title: 'CSS Styling Basics',
        description: 'Learn how to style your web pages with CSS',
        content: 'CSS (Cascading Style Sheets) allows you to control the presentation of your HTML documents...',
        duration: '45 min',
        order: 2,
        courseId: '1',
      },
    ],
  },
  {
    id: '2',
    title: 'React Fundamentals',
    description: 'Master React from basics to advanced concepts including hooks and state management.',
    instructor: {
      id: '2',
      name: 'Jane Instructor',
    },
    duration: '10 weeks',
    enrolledStudents: 189,
    createdAt: '2024-02-01',
    lessons: [
      {
        id: 'l3',
        title: 'Components and Props',
        description: 'Understanding React components',
        content: 'React components are the building blocks of React applications...',
        duration: '40 min',
        order: 1,
        courseId: '2',
      },
    ],
  },
  {
    id: '3',
    title: 'Node.js Backend Development',
    description: 'Build robust backend applications using Node.js and Express.',
    instructor: {
      id: '2',
      name: 'Jane Instructor',
    },
    duration: '12 weeks',
    enrolledStudents: 156,
    createdAt: '2024-02-10',
    lessons: [
      {
        id: 'l4',
        title: 'Setting Up Node.js',
        description: 'Installation and project setup',
        content: 'Node.js is a JavaScript runtime built on Chrome\'s V8 JavaScript engine...',
        duration: '25 min',
        order: 1,
        courseId: '3',
      },
    ],
  },
];

export const mockEnrollments: Enrollment[] = [
  {
    id: 'e1',
    courseId: '1',
    studentId: '1',
    progress: 50,
    completedLessons: ['l1'],
    enrolledAt: '2024-01-20',
  },
  {
    id: 'e2',
    courseId: '2',
    studentId: '1',
    progress: 0,
    completedLessons: [],
    enrolledAt: '2024-02-05',
  },
];

export const getCourseById = (id: string): Course | undefined => {
  return mockCourses.find(course => course.id === id);
};

export const getEnrollmentsByStudent = (studentId: string): Enrollment[] => {
  return mockEnrollments.filter(enrollment => enrollment.studentId === studentId);
};

