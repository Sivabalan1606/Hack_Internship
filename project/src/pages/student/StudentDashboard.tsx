import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/Card';
import { mockCourses, getEnrollmentsByStudent } from '../../data/mockData';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, TrendingUp, Play } from 'lucide-react';

export const StudentDashboard = () => {
  const { user } = useAuth();
  const enrollments = user ? getEnrollmentsByStudent(user.id) : [];
  const enrolledCourses = enrollments.map(enrollment => {
    const course = mockCourses.find(c => c.id === enrollment.courseId);
    return course ? { course, enrollment } : null;
  }).filter(Boolean) as Array<{ course: typeof mockCourses[0]; enrollment: typeof enrollments[0] }>;

  const totalCourses = enrolledCourses.length;
  const completedCourses = enrolledCourses.filter(ec => ec.enrollment.progress === 100).length;
  const inProgressCourses = enrolledCourses.filter(ec => ec.enrollment.progress > 0 && ec.enrollment.progress < 100).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.name}!</h1>
          <p className="mt-2 text-gray-600">Continue your learning journey</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Enrolled Courses</p>
                <p className="text-2xl font-bold text-gray-900">{totalCourses}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">In Progress</p>
                <p className="text-2xl font-bold text-gray-900">{inProgressCourses}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-lg">
                <Clock className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-gray-900">{completedCourses}</p>
              </div>
            </div>
          </Card>
        </div>

        {/* My Courses */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-900">My Courses</h2>
            <Link to="/courses" className="text-blue-600 hover:text-blue-700">
              Browse All Courses →
            </Link>
          </div>

          {enrolledCourses.length === 0 ? (
            <Card>
              <div className="text-center py-12">
                <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">You haven't enrolled in any courses yet.</p>
                <Link to="/courses">
                  <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                    Browse Courses
                  </button>
                </Link>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.map(({ course, enrollment }) => (
                <Card key={course.id} hover>
                  <Link to={`/courses/${course.id}`}>
                    <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg mb-4 flex items-center justify-center">
                      <BookOpen className="h-16 w-16 text-white opacity-50" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{course.title}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-gray-500">{course.instructor.name}</span>
                      <span className="text-sm text-gray-500">{course.duration}</span>
                    </div>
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
                    <Link to={`/courses/${course.id}/lesson/${course.lessons[0]?.id || ''}`}>
                      <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                        <Play className="h-4 w-4" />
                        Continue Learning
                      </button>
                    </Link>
                  </Link>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

