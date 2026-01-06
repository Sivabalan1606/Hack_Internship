import { useParams, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { getCourseById, getEnrollmentsByStudent } from '../data/mockData';
import { ChevronLeft, ChevronRight, CheckCircle, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

export const LessonViewerPage = () => {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const course = courseId ? getCourseById(courseId) : null;
  const enrollments = user ? getEnrollmentsByStudent(user.id) : [];
  const enrollment = enrollments.find(e => e.courseId === courseId);
  const [isMarkingComplete, setIsMarkingComplete] = useState(false);

  const currentLesson = course?.lessons.find(l => l.id === lessonId);
  const currentLessonIndex = course?.lessons.findIndex(l => l.id === lessonId) ?? -1;
  const previousLesson = currentLessonIndex > 0 ? course?.lessons[currentLessonIndex - 1] : null;
  const nextLesson = currentLessonIndex >= 0 && currentLessonIndex < (course?.lessons.length || 0) - 1
    ? course?.lessons[currentLessonIndex + 1]
    : null;

  const isCompleted = enrollment?.completedLessons.includes(lessonId || '');

  useEffect(() => {
    if (!course || !currentLesson) {
      navigate('/courses');
    }
  }, [course, currentLesson, navigate]);

  if (!course || !currentLesson) {
    return null;
  }

  const handleMarkComplete = async () => {
    if (!user || !enrollment || !lessonId) return;

    setIsMarkingComplete(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // In a real app, this would call the backend API
    // For now, just show a success message
    setIsMarkingComplete(false);
  };

  const handleNext = () => {
    if (nextLesson) {
      navigate(`/courses/${courseId}/lesson/${nextLesson.id}`);
    }
  };

  const handlePrevious = () => {
    if (previousLesson) {
      navigate(`/courses/${courseId}/lesson/${previousLesson.id}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Bar */}
        <div className="mb-6">
          <Link
            to={`/courses/${courseId}`}
            className="text-blue-600 hover:text-blue-700 flex items-center gap-2 mb-4"
          >
            <ChevronLeft className="h-5 w-5" />
            Back to Course
          </Link>
          <div className="bg-white rounded-lg shadow-md p-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{currentLesson.title}</h1>
                <p className="text-gray-600 mt-1">{course.title}</p>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-gray-500" />
                <span className="text-gray-600">{currentLesson.duration}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            <Card>
              <div className="prose max-w-none">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{currentLesson.title}</h2>
                <div className="text-gray-700 whitespace-pre-line">
                  {currentLesson.content}
                </div>
                <div className="mt-8 pt-6 border-t border-gray-200">
                  {user?.role === 'student' && enrollment && (
                    <div className="flex items-center justify-between">
                      {isCompleted ? (
                        <div className="flex items-center gap-2 text-green-600">
                          <CheckCircle className="h-5 w-5" />
                          <span className="font-medium">Lesson Completed</span>
                        </div>
                      ) : (
                        <Button
                          onClick={handleMarkComplete}
                          isLoading={isMarkingComplete}
                        >
                          Mark as Complete
                        </Button>
                      )}
                      <div className="flex gap-2">
                        {previousLesson && (
                          <Button variant="outline" onClick={handlePrevious}>
                            <ChevronLeft className="h-4 w-4 mr-2" />
                            Previous
                          </Button>
                        )}
                        {nextLesson && (
                          <Button onClick={handleNext}>
                            Next
                            <ChevronRight className="h-4 w-4 ml-2" />
                          </Button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar - Lesson List */}
          <div className="lg:col-span-1">
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Lessons</h3>
              <div className="space-y-2">
                {course.lessons.map((lesson, index) => {
                  const isCurrentLesson = lesson.id === lessonId;
                  const isLessonCompleted = enrollment?.completedLessons.includes(lesson.id);
                  
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => navigate(`/courses/${courseId}/lesson/${lesson.id}`)}
                      className={`w-full text-left p-3 rounded-lg transition-colors ${
                        isCurrentLesson
                          ? 'bg-blue-100 border-2 border-blue-600'
                          : 'bg-gray-50 hover:bg-gray-100 border-2 border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        {isLessonCompleted ? (
                          <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0" />
                        ) : (
                          <div className={`w-4 h-4 rounded-full flex-shrink-0 ${
                            isCurrentLesson ? 'bg-blue-600' : 'bg-gray-300'
                          }`} />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${
                            isCurrentLesson ? 'text-blue-900' : 'text-gray-900'
                          } truncate`}>
                            {index + 1}. {lesson.title}
                          </p>
                          <p className="text-xs text-gray-500">{lesson.duration}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

