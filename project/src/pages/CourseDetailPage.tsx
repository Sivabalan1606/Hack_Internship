import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { getCourseById, getEnrollmentsByStudent } from '../data/mockData';
import { BookOpen, Clock, Users, Play, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export const CourseDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const course = id ? getCourseById(id) : null;
  const enrollments = user ? getEnrollmentsByStudent(user.id) : [];
  const enrollment = enrollments.find(e => e.courseId === id);
  const [isEnrolling, setIsEnrolling] = useState(false);

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Course not found</h2>
          <Link to="/courses" className="text-blue-600 hover:text-blue-700">
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const handleEnroll = async () => {
    if (!user || user.role !== 'student') {
      navigate('/login');
      return;
    }

    setIsEnrolling(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsEnrolling(false);
    
    // In a real app, this would call the backend API
    // For now, just navigate to the first lesson
    if (course.lessons.length > 0) {
      navigate(`/courses/${course.id}/lesson/${course.lessons[0].id}`);
    }
  };

  const handleStartLesson = (lessonId: string) => {
    navigate(`/courses/${course.id}/lesson/${lessonId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Course Header */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3">
              <div className="h-64 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center">
                <BookOpen className="h-24 w-24 text-white opacity-50" />
              </div>
            </div>
            <div className="md:w-2/3">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{course.title}</h1>
              <p className="text-gray-600 mb-6">{course.description}</p>
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center text-gray-600">
                  <Users className="h-5 w-5 mr-2" />
                  <span>{course.enrolledStudents || 0} students</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <Clock className="h-5 w-5 mr-2" />
                  <span>{course.duration}</span>
                </div>
                <div className="flex items-center text-gray-600">
                  <BookOpen className="h-5 w-5 mr-2" />
                  <span>{course.lessons.length} lessons</span>
                </div>
              </div>
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-2">Instructor</p>
                <p className="font-semibold text-gray-900">{course.instructor.name}</p>
              </div>
              {user?.role === 'student' && (
                <div>
                  {enrollment ? (
                    <div>
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-gray-600">Progress</span>
                          <span className="text-gray-900 font-medium">{enrollment.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full transition-all"
                            style={{ width: `${enrollment.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      {course.lessons.length > 0 && (
                        <Button
                          onClick={() => handleStartLesson(course.lessons[0].id)}
                          className="w-full md:w-auto"
                        >
                          <Play className="h-5 w-5 mr-2 inline" />
                          Continue Learning
                        </Button>
                      )}
                    </div>
                  ) : (
                    <Button onClick={handleEnroll} isLoading={isEnrolling} className="w-full md:w-auto">
                      Enroll Now
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Course Lessons */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Course Lessons</h2>
          <div className="space-y-4">
            {course.lessons.map((lesson, index) => {
              const isCompleted = enrollment?.completedLessons.includes(lesson.id);
              return (
                <Card key={lesson.id}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="flex-shrink-0 w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        {isCompleted ? (
                          <CheckCircle className="h-6 w-6 text-green-600" />
                        ) : (
                          <span className="text-blue-600 font-semibold">{index + 1}</span>
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">{lesson.title}</h3>
                        <p className="text-gray-600 text-sm mb-2">{lesson.description}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {lesson.duration}
                          </span>
                          {isCompleted && (
                            <span className="text-green-600 font-medium">Completed</span>
                          )}
                        </div>
                      </div>
                    </div>
                    {user?.role === 'student' && enrollment && (
                      <Button
                        variant="outline"
                        onClick={() => handleStartLesson(lesson.id)}
                      >
                        <Play className="h-4 w-4 mr-2 inline" />
                        {isCompleted ? 'Review' : 'Start'}
                      </Button>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

