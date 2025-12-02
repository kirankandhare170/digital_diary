import React, { useState, useEffect, useContext } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';
import EntryForm from '../components/EntryForm';
import { FiSearch } from 'react-icons/fi';
import { AuthContext } from '../contexts/AuthContext';

export default function Diary() {
  const [entries, setEntries] = useState([]);
  const [search, setSearch] = useState('');
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const fetchEntries = async () => {
    try {
      const res = await API.get('/entries');
      setEntries(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => { fetchEntries(); }, []);

  const addEntry = (entry) => setEntries(prev => [entry, ...prev]);

  // Filtered entries for search
  const filteredEntries = entries.filter(entry =>
    entry.title.toLowerCase().includes(search.toLowerCase()) ||
    entry.content.toLowerCase().includes(search.toLowerCase())
  );

  // Handle entry click to redirect to detail page
  const openEntry = (id) => {
    navigate(`/entry/${id}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4 sm:gap-0">
        <h1 className="text-3xl font-bold text-gray-800">{user?.name}'s Diary</h1>
      </header>

      {/* Add Entry Form */}
      <div className="mb-6">
        <EntryForm onAdd={addEntry} />
      </div>

      {/* Search Bar */}
      <div className="mb-6 flex items-center gap-2 max-w-md mx-auto">
        <FiSearch className="text-gray-500" />
        <input
          type="text"
          placeholder="Search entries..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
        />
      </div>

      {/* Entries Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredEntries.length === 0 ? (
          <p className="text-gray-600 col-span-full text-center">No diary entries found.</p>
        ) : (
          filteredEntries.map(entry => (
            <div
              key={entry._id}
              onClick={() => openEntry(entry._id)}
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition relative cursor-pointer"
            >
              {/* Mood badge */}
              {entry.mood && (
                <span className="absolute top-2 right-2 bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full">
                  {entry.mood}
                </span>
              )}

              <div className="mb-2">
                <h2 className="text-xl font-semibold text-gray-800">{entry.title}</h2>
              </div>

              <p className="text-gray-700 mb-2 line-clamp-3">{entry.content}</p>
              <p className="text-gray-400 text-sm">{new Date(entry.createdAt || entry.date).toLocaleString()}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
