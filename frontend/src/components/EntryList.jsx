import React from 'react';
import API from '../services/api';
import { FiEdit, FiTrash2, FiRefreshCw } from 'react-icons/fi';

export default function EntryList({ entries, onUpdate, onRemove, refresh }) {
  const deleteEntry = async (id) => {
    if (!window.confirm('Delete this entry?')) return;
    await API.delete(`/entries/${id}`);
    onRemove(id);
  };

  const editEntry = async (entry) => {
    const newBody = prompt('Edit body', entry.body);
    if (newBody == null) return; // cancelled
    const res = await API.put(`/entries/${entry._id}`, { ...entry, body: newBody });
    onUpdate(res.data);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Refresh button */}
      <div className="flex justify-end mb-4 px-2 sm:px-0">
        <button
          onClick={refresh}
          className="flex items-center gap-2 bg-gray-200 px-3 py-2 rounded-lg hover:bg-gray-300 transition text-sm sm:text-base"
        >
          <FiRefreshCw /> Refresh
        </button>
      </div>

      {/* Entries */}
      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {entries.length === 0 ? (
          <p className="text-center text-gray-500 col-span-full py-6">No entries yet</p>
        ) : (
          entries.map(e => (
            <div
              key={e._id}
              className="bg-white p-4 sm:p-5 rounded-lg shadow hover:shadow-lg transition relative flex flex-col"
            >
              {/* Mood badge */}
              {e.mood && (
                <span className="absolute top-2 right-2 bg-blue-100 text-blue-700 text-xs sm:text-sm px-2 py-1 rounded-full">
                  {e.mood}
                </span>
              )}

              <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-2">{e.title}</h3>
              <p className="text-gray-700 mb-2 break-words">{e.body}</p>
              <p className="text-gray-400 text-xs sm:text-sm mb-2">
                {new Date(e.createdAt || e.date).toLocaleString()}
              </p>

              {/* Action buttons */}
              <div className="flex flex-col sm:flex-row gap-2 mt-auto">
                <button
                  onClick={() => editEntry(e)}
                  className="flex items-center justify-center gap-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition text-sm sm:text-base w-full sm:w-auto"
                >
                  <FiEdit /> Edit
                </button>
                <button
                  onClick={() => deleteEntry(e._id)}
                  className="flex items-center justify-center gap-1 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-sm sm:text-base w-full sm:w-auto"
                >
                  <FiTrash2 /> Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
