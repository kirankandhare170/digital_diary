import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import API from '../services/api';
import { AuthContext } from '../contexts/AuthContext';
import EntryList from '../components/EntryList';
import { FiEdit, FiTrash2 } from 'react-icons/fi';

export default function DiaryDetail() {
  const { id } = useParams();
  const [entry, setEntry] = useState(null);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Fetch the entry
  const fetchEntry = async () => {
    try {
      const res = await API.get(`/entries/${id}`);
      setEntry(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to load entry');
    }
  };

  useEffect(() => {
    fetchEntry();
  }, [id]);

  // Edit entry
  const editEntry = async (entryData) => {
    const newContent = prompt('Edit entry content', entryData.content);
    if (newContent == null) return;
    try {
      const res = await API.put(`/entries/${id}`, { ...entryData, content: newContent });
      setEntry(res.data);
      alert('Entry updated!');
    } catch (err) {
      console.error(err);
      alert('Update failed');
    }
  };

  // Delete entry
  const deleteEntry = async () => {
    if (!window.confirm('Are you sure you want to delete this entry?')) return;
    try {
      await API.delete(`/entries/${id}`);
      alert('Entry deleted!');
      navigate('/'); // redirect to diary homepage
    } catch (err) {
      console.error(err);
      alert('Delete failed');
    }
  };

  if (!entry) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100 p-4 sm:p-6">
      <h2 className="text-3xl font-bold mb-4 text-gray-800 text-center">{user?.name}'s Diary</h2>

      <div className="max-w-2xl mx-auto">
        <EntryList
          entries={[entry]} // wrap single entry in array
          onUpdate={editEntry}
          onRemove={deleteEntry}
          refresh={fetchEntry}
        />
      </div>
    </div>
  );
}
