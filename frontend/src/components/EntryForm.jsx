import React, { useState } from 'react';
import API from '../services/api';
import { FiPlus } from 'react-icons/fi';

export default function EntryForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [mood, setMood] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/entries', { title, body, mood });
      onAdd(res.data);
      setTitle('');
      setBody('');
      setMood('');
    } catch (err) {
      alert('Failed to add entry');
    }
  };

  return (
    <div className="bg-white p-4 sm:p-6 rounded-lg shadow-md mb-6 w-full max-w-md mx-auto">
      <h3 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800 flex items-center gap-2">
        <FiPlus className="text-blue-500" /> Add New Entry
      </h3>
      <form onSubmit={submit} className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          required
          className="w-full px-3 py-2 sm:px-4 sm:py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
        />
        <textarea
          placeholder="Write your thoughts..."
          value={body}
          onChange={e => setBody(e.target.value)}
          required
          rows={4}
          className="w-full px-3 py-2 sm:px-4 sm:py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
        />
        <input
          type="text"
          placeholder="Mood (optional)"
          value={mood}
          onChange={e => setMood(e.target.value)}
          className="w-full px-3 py-2 sm:px-4 sm:py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
        />
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 sm:py-3 rounded-lg hover:bg-blue-600 transition text-sm sm:text-base"
        >
          Add Entry
        </button>
      </form>
    </div>
  );
}
