import React, { useContext, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import API from '../services/api';
import { FiUser, FiSave } from 'react-icons/fi';

export default function Profile() {
  const { user, setUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || '');
  const [email] = useState(user?.email || '');
  const [loading, setLoading] = useState(false);

  const updateProfile = async () => {
    setLoading(true);
    try {
      const res = await API.put(`/auth/profile`, { name });
      setUser(res.data);
      alert('Profile updated!');
    } catch (err) {
      alert('Update failed');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex justify-center items-start md:items-center">
      <div className="bg-white p-6 rounded-xl shadow-xl w-full max-w-md animate-fadeIn">
        <h2 className="text-3xl font-bold mb-6 text-gray-800 text-center flex items-center justify-center gap-2">
          <FiUser /> Profile
        </h2>

        <div className="space-y-5">
          <div>
            <label className="block text-gray-700 mb-1 font-medium">Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-1 font-medium">Email</label>
            <input
              type="email"
              value={email}
              readOnly
              className="w-full px-4 py-2 border rounded-lg bg-gray-100 cursor-not-allowed"
            />
          </div>

          <button
            onClick={updateProfile}
            disabled={loading}
            className={`w-full flex items-center justify-center gap-2 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition font-semibold ${
              loading ? 'opacity-60 cursor-not-allowed' : ''
            }`}
          >
            <FiSave /> {loading ? 'Updating...' : 'Update Profile'}
          </button>
        </div>
      </div>
    </div>
  );
}
