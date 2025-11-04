import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center text-white">
          <h1 className="text-6xl font-bold mb-6 drop-shadow-lg">
            Welcome to Login App
          </h1>
          <p className="text-2xl mb-8 drop-shadow-md">
            A modern, secure authentication system
          </p>
          <p className="text-xl mb-12 max-w-2xl mx-auto drop-shadow-md">
            Built with React, TypeScript, Express, MongoDB, and JWT authentication.
            Features include user registration, login, logout, and protected routes.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="bg-white text-blue-600 font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-200"
              >
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="bg-white text-blue-600 font-bold py-4 px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-transparent border-2 border-white text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:bg-white hover:text-blue-600 transform hover:scale-105 transition duration-200"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

          {/* Features */}
          <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="text-xl font-bold mb-2">Secure</h3>
              <p className="text-sm">JWT authentication with bcrypt password hashing</p>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-bold mb-2">Fast</h3>
              <p className="text-sm">Built with modern technologies for optimal performance</p>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-xl p-6">
              <div className="text-4xl mb-4">🎨</div>
              <h3 className="text-xl font-bold mb-2">Beautiful</h3>
              <p className="text-sm">Clean UI design with Tailwind CSS</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
