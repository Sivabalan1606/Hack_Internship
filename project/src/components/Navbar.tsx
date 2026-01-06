import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { BookOpen, Menu, X } from 'lucide-react';
import { useState } from 'react';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">LMS Platform</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                {user.role === 'student' && (
                  <>
                    <Link to="/student/dashboard" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      Dashboard
                    </Link>
                    <Link to="/courses" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      Browse Courses
                    </Link>
                  </>
                )}
                {user.role === 'instructor' && (
                  <>
                    <Link to="/instructor/dashboard" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      Dashboard
                    </Link>
                    <Link to="/courses" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      My Courses
                    </Link>
                  </>
                )}
                {user.role === 'admin' && (
                  <>
                    <Link to="/admin/dashboard" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      Dashboard
                    </Link>
                    <Link to="/admin/users" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      Users
                    </Link>
                    <Link to="/admin/courses" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      Courses
                    </Link>
                  </>
                )}
                <span className="text-gray-600 px-3 py-2">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/courses" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                  Courses
                </Link>
                <Link to="/login" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-blue-600"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4">
            {user ? (
              <div className="flex flex-col space-y-2">
                {user.role === 'student' && (
                  <>
                    <Link to="/student/dashboard" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      Dashboard
                    </Link>
                    <Link to="/courses" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      Browse Courses
                    </Link>
                  </>
                )}
                {user.role === 'instructor' && (
                  <>
                    <Link to="/instructor/dashboard" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      Dashboard
                    </Link>
                    <Link to="/courses" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      My Courses
                    </Link>
                  </>
                )}
                {user.role === 'admin' && (
                  <>
                    <Link to="/admin/dashboard" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      Dashboard
                    </Link>
                    <Link to="/admin/users" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      Users
                    </Link>
                    <Link to="/admin/courses" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                      Courses
                    </Link>
                  </>
                )}
                <span className="text-gray-600 px-3 py-2">{user.name}</span>
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-blue-600 px-3 py-2 text-left"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col space-y-2">
                <Link to="/courses" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                  Courses
                </Link>
                <Link to="/login" className="text-gray-700 hover:text-blue-600 px-3 py-2">
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

