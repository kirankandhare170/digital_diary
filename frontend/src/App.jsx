import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, AuthContext } from './contexts/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Register from './pages/Register';
import Diary from './pages/Diary';
import Profile from './pages/Profile';
import Dashboard from './pages/Dashboard';
import DiaryDetail from './pages/DiaryDetail'
function ProtectedRoute({ children }) {
  const { user } = React.useContext(AuthContext);
  return user ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Sidebar /> {/* Left sidebar */}
        <div className="md:ml-64 flex flex-col min-h-screen">
          <Navbar /> {/* Top navbar */}
          <div className="flex-1 p-6 bg-gray-100">
            <Routes>
              {/* Public routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />

              {/* Protected routes */}
              <Route path="/" element={<ProtectedRoute><Diary /></ProtectedRoute>} />
              <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/entry/:id" element={<ProtectedRoute><DiaryDetail /></ProtectedRoute>} />

            </Routes>
          </div>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}
