import { useEffect, useState } from 'react';
import api from '../../api/axios';
import Layout from '../../components/common/Layout.jsx';
import ProductFormModal from '../../components/admin/ProductFormModal.jsx';
import CategoryModal from '../../components/admin/CategoryModal.jsx';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');

  async function loadProducts() {
    try {
      const { data } = await api.get('/products', { params: search ? { search } : {} });
      setProducts(data);
    } catch {
      setError('Could not load products');
    }
  }

  useEffect(() => {
    api.get('/categories').then(({ data }) => setCategories(data)).catch(() => {});
  }, []);

  useEffect(() => {
    const t = setTimeout(loadProducts, 250); // debounce search
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  async function handleSave(form) {
    try {
      if (editing) {
        await api.put(`/products/${editing.id}`, form);
      } else {
        await api.post('/products', form);
      }
      setModalOpen(false);
      setEditing(null);
      loadProducts();
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed');
    }
  }
  async function handleSaveCategory(category) {

    try {

        if(editingCategory){

            await api.put(
                `/categories/${editingCategory.id}`,
                category
            );

        }else{

            await api.post(
                '/categories',
                category
            );

        }

        const { data } = await api.get('/categories');

        setCategories(data);

        setCategoryModalOpen(false);

        setEditingCategory(null);

    } catch(err){

        alert(err.response?.data?.message || 'Cannot save category');

    }

  }
  async function handleDeactivate(id) {
    if (!confirm('Deactivate this product? It will be hidden from sale but kept in records.')) return;
    await api.delete(`/products/${id}`);
    loadProducts();
  }

  return (
    <Layout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">

          <div>
            <h1 className="font-display text-2xl font-bold mb-1">
              Products
            </h1>
            <p className="text-ngip-muted text-sm">
              Manage what's for sale, online and in-store.
            </p>
          </div>

          <div className="flex gap-3">

            <button
              onClick={() => {
                setEditingCategory(null);
                setCategoryModalOpen(true);
              }}
              className="bg-ngip-accent text-ngip-bg font-semibold text-sm px-4 py-2 rounded-lg hover:opacity-90"
            >
              + Add Category
            </button>

            <button
              onClick={() => {
                setEditing(null);
                setModalOpen(true);
              }}
              className="bg-ngip-accent text-ngip-bg font-semibold text-sm px-4 py-2 rounded-lg hover:opacity-90"
            >
              + Add Product
            </button>

          </div>

        </div>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products…"
          className="w-full max-w-sm mb-5 bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-ngip-accent"
        />

        {error && <div className="text-ngip-accent2 text-sm mb-3">{error}</div>}

        <div className="bg-ngip-panel border border-white/5 rounded-2xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="text-left text-ngip-muted text-xs border-b border-white/5">
              <tr>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-white/5 last:border-0 hover:bg-white/5">
                  <td className="px-4 py-3">{p.name}</td>
                  <td className="px-4 py-3 text-ngip-muted">{p.Category?.name || '—'}</td>
                  <td className="px-4 py-3">₱{Number(p.price).toFixed(2)}</td>
                  <td className={`px-4 py-3 ${p.stock_qty <= p.low_stock_threshold ? 'text-ngip-accent2' : ''}`}>
                    {p.stock_qty}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full ${p.is_active ? 'bg-green-500/10 text-green-400' : 'bg-white/5 text-ngip-muted'}`}>
                      {p.is_active ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button onClick={() => { setEditing(p); setModalOpen(true); }} className="text-ngip-accent hover:underline">Edit</button>
                    {p.is_active && (
                      <button onClick={() => handleDeactivate(p.id)} className="text-ngip-accent2 hover:underline">Deactivate</button>
                    )}
                  </td>
                </tr>
              ))}
              {products.length === 0 && (
                <tr><td colSpan={6} className="px-4 py-8 text-center text-ngip-muted">No products yet.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <ProductFormModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditing(null); }}
        onSubmit={handleSave}
        categories={categories}
        initialData={editing}
      />
      <CategoryModal
        open={categoryModalOpen}
        onClose={()=>{
            setCategoryModalOpen(false);
            setEditingCategory(null);
        }}
        onSubmit={handleSaveCategory}
        initialData={editingCategory}
      />
    </Layout>
  );
}
