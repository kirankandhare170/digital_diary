import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { FiLogOut, FiMenu, FiX } from 'react-icons/fi';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-md px-6 py-3 flex justify-between items-center relative">
      {/* Branding */}
      <Link to="/" className="text-2xl font-bold text-blue-500">
        MyDiary
      </Link>

      {/* Hamburger button (mobile) */}
      <button
        className="md:hidden text-gray-700 text-2xl"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <FiX /> : <FiMenu />}
      </button>

      {/* Links */}
      <div
        className={`flex-col md:flex md:flex-row md:items-center absolute md:static top-full left-0 w-full md:w-auto bg-white md:bg-transparent transition-all ${
          isOpen ? 'flex' : 'hidden'
        }`}
      >
        {user ? (
          <>
            <span className="px-4 py-2 text-gray-700 md:py-0">Hello, {user.name}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-1 px-4 py-2 md:py-0 bg-red-500 text-white rounded-lg hover:bg-red-600 transition m-2 md:m-0"
            >
              <FiLogOut /> Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="block px-4 py-2 md:py-0 text-gray-700 hover:text-blue-500 transition m-2 md:m-0"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="block px-4 py-2 md:py-0 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition m-2 md:m-0"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
