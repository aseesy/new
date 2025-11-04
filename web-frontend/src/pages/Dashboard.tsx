import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <button
            onClick={handleLogout}
            className="btn-secondary"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Card */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Welcome back, {user?.name}! 👋
          </h2>
          <p className="text-gray-600 mb-4">
            You are successfully logged in to your account.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">Your Profile Information</h3>
            <div className="space-y-2 text-sm">
              <p className="text-gray-700">
                <span className="font-medium">Name:</span> {user?.name}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">Email:</span> {user?.email}
              </p>
              <p className="text-gray-700">
                <span className="font-medium">User ID:</span> {user?.id}
              </p>
              {user?.createdAt && (
                <p className="text-gray-700">
                  <span className="font-medium">Member since:</span>{' '}
                  {new Date(user.createdAt).toLocaleDateString()}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card">
            <div className="text-blue-600 text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Secure Authentication</h3>
            <p className="text-gray-600">
              Your account is protected with JWT tokens and bcrypt password hashing.
            </p>
          </div>

          <div className="card">
            <div className="text-green-600 text-4xl mb-4">⚡</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Fast & Responsive</h3>
            <p className="text-gray-600">
              Built with React, TypeScript, and modern web technologies.
            </p>
          </div>

          <div className="card">
            <div className="text-purple-600 text-4xl mb-4">🎨</div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">Beautiful UI</h3>
            <p className="text-gray-600">
              Designed with Tailwind CSS for a clean and modern interface.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-8 grid md:grid-cols-4 gap-6">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
            <div className="text-3xl font-bold mb-2">100%</div>
            <div className="text-blue-100">Secure</div>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
            <div className="text-3xl font-bold mb-2">24/7</div>
            <div className="text-green-100">Available</div>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
            <div className="text-3xl font-bold mb-2">Fast</div>
            <div className="text-purple-100">Performance</div>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
            <div className="text-3xl font-bold mb-2">Easy</div>
            <div className="text-orange-100">To Use</div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
