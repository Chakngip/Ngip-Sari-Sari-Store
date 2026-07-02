import { useEffect, useState } from 'react';
import api from '../../api/axios';
import Layout from '../../components/common/Layout.jsx';

export default function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState('');
  const [editing, setEditing] = useState(null);

  async function loadCategories() {
    const { data } = await api.get('/categories');
    setCategories(data);
  }

  useEffect(() => {
    loadCategories();
  }, []);

  async function handleSave() {
    if (!name) return;

    if (editing) {
      await api.put(`/categories/${editing.id}`, { name });
    } else {
      await api.post('/categories', { name });
    }

    setName('');
    setEditing(null);
    loadCategories();
  }

  async function handleDelete(id) {
    if (!confirm('Delete this category?')) return;
    await api.delete(`/categories/${id}`);
    loadCategories();
  }

  return (
    <Layout>
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Categories</h1>

        {/* Add / Edit */}
        <div className="flex gap-2 mb-5">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Category name"
            className="bg-black/20 border border-white/10 rounded px-3 py-2"
          />

          <button
            onClick={handleSave}
            className="bg-ngip-accent text-black px-4 rounded"
          >
            {editing ? 'Update' : 'Add'}
          </button>
        </div>

        {/* List */}
        <div className="bg-ngip-panel rounded-xl overflow-hidden">
          {categories.map((c) => (
            <div
              key={c.id}
              className="flex justify-between p-3 border-b border-white/5"
            >
              <span>{c.name}</span>

              <div className="space-x-3 text-sm">
                <button onClick={() => {
                  setEditing(c);
                  setName(c.name);
                }}>
                  Edit
                </button>

                <button onClick={() => handleDelete(c.id)} className="text-red-400">
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}