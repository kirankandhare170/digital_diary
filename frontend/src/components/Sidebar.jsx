import React, { useContext, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { FiHome, FiBook, FiUser, FiSettings, FiLogOut, FiMenu } from 'react-icons/fi';

export default function Sidebar() {
  const { logout } = useContext(AuthContext);
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: 'Dashboard', icon: <FiHome />, path: '/dashboard' },
    { name: 'Diary', icon: <FiBook />, path: '/' },
    { name: 'Profile', icon: <FiUser />, path: '/profile' },
    { name: 'Settings', icon: <FiSettings />, path: '/settings' },
  ];

  const handleLogout = () => {
    logout();
  };

  const handleLinkClick = () => {
    // Close sidebar on mobile after clicking a link
    if (window.innerWidth < 768) setIsOpen(false);
  };

  return (
    <>
      {/* Hamburger button */}
      <button
        className="md:hidden fixed top-4 left-4 z-50 bg-blue-500 text-white p-2 rounded-lg shadow-md"
        onClick={() => setIsOpen(!isOpen)}
      >
        <FiMenu />
      </button>

      {/* Sidebar */}
      <aside
        className={`bg-white shadow-md h-screen fixed top-0 left-0 z-40 w-64 transform transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}
      >
        <div className="p-6 flex flex-col h-full justify-between">
          <div>
            <h1 className="text-2xl font-bold text-blue-500 mb-8">MyDiary</h1>

            <nav className="flex flex-col gap-3 overflow-y-auto">
              {menuItems.map(item => (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={handleLinkClick}
                  className={`flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-blue-100 transition ${
                    location.pathname === item.path
                      ? 'bg-blue-100 font-semibold text-blue-600'
                      : 'text-gray-700'
                  }`}
                >
                  {item.icon} {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 mt-6 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition w-full"
          >
            <FiLogOut /> Logout
          </button>
        </div>
      </aside>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black opacity-30 md:hidden z-30"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
}
