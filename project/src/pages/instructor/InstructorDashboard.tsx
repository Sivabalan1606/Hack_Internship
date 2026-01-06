import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/Card';
import { mockCourses } from '../../data/mockData';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Plus, Edit } from 'lucide-react';
import { Button } from '../../components/Button';

export const InstructorDashboard = () => {
  const { user } = useAuth();
  const myCourses = mockCourses.filter(course => course.instructor.id === user?.id);
  const totalStudents = myCourses.reduce((sum, course) => sum + (course.enrolledStudents || 0), 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Instructor Dashboard</h1>
              <p className="mt-2 text-gray-600">Manage your courses and track student progress</p>
            </div>
            <Button>
              <Plus className="h-5 w-5 mr-2 inline" />
              Create Course
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <div className="flex items-center">
              <div className="bg-blue-100 p-3 rounded-lg">
                <BookOpen className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Courses</p>
                <p className="text-2xl font-bold text-gray-900">{myCourses.length}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center">
              <div className="bg-green-100 p-3 rounded-lg">
                <Users className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Students</p>
                <p className="text-2xl font-bold text-gray-900">{totalStudents}</p>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center">
              <div className="bg-purple-100 p-3 rounded-lg">
                <BookOpen className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm text-gray-600">Total Lessons</p>
                <p className="text-2xl font-bold text-gray-900">
                  {myCourses.reduce((sum, course) => sum + course.lessons.length, 0)}
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* My Courses */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">My Courses</h2>

          {myCourses.length === 0 ? (
            <Card>
              <div className="text-center py-12">
                <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">You haven't created any courses yet.</p>
                <Button>
                  <Plus className="h-5 w-5 mr-2 inline" />
                  Create Your First Course
                </Button>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {myCourses.map(course => (
                <Card key={course.id}>
                  <div className="h-48 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg mb-4 flex items-center justify-center">
                    <BookOpen className="h-16 w-16 text-white opacity-50" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{course.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-500 flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {course.enrolledStudents || 0} students
                    </span>
                    <span className="text-sm text-gray-500">{course.duration}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link to={`/courses/${course.id}`} className="flex-1">
                      <Button variant="outline" className="w-full">
                        View Course
                      </Button>
                    </Link>
                    <Button variant="primary" className="flex-1">
                      <Edit className="h-4 w-4 mr-2 inline" />
                      Edit
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

