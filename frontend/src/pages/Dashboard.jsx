import React, { useEffect, useState } from 'react';
import API from '../services/api';
import EntryList from '../components/EntryList';
import { FiFileText, FiClock, FiSmile } from 'react-icons/fi';

export default function Dashboard() {
  const [entries, setEntries] = useState([]);

  const fetchEntries = async () => {
    try {
      const res = await API.get('/entries');
      setEntries(res.data);
    } catch (err) {
      console.error('Failed to fetch entries', err);
    }
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  const totalEntries = entries.length;
  const recentEntries = entries.slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h2>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded-lg shadow flex items-center gap-4">
          <div className="bg-blue-100 text-blue-600 p-3 rounded-full">
            <FiFileText size={24} />
          </div>
          <div>
            <p className="text-gray-500">Total Entries</p>
            <p className="text-2xl font-bold">{totalEntries}</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow flex items-center gap-4">
          <div className="bg-green-100 text-green-600 p-3 rounded-full">
            <FiClock size={24} />
          </div>
          <div>
            <p className="text-gray-500">Recent Entries</p>
            <ul className="list-disc list-inside text-gray-700">
              {recentEntries.map(e => (
                <li key={e._id}>{e.title}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow flex items-center gap-4">
          <div className="bg-yellow-100 text-yellow-600 p-3 rounded-full">
            <FiSmile size={24} />
          </div>
          <div>
            <p className="text-gray-500">Placeholder</p>
            <p className="text-2xl font-bold">🎉</p>
          </div>
        </div>
      </div>

      {/* All Entries */}
      <h3 className="text-xl font-bold mb-4 text-gray-700">All Entries</h3>
      <EntryList
        entries={entries}
        onUpdate={() => {}}
        onRemove={() => {}}
        refresh={fetchEntries}
      />
    </div>
  );
}
