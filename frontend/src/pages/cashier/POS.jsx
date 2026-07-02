import { useEffect, useState } from 'react';
import api from '../../api/axios';
import Layout from '../../components/common/Layout.jsx';
import ReceiptView from '../../components/cashier/ReceiptView.jsx';
import CategoryFilter from '../../components/cashier/CategoryFilter';
import ProductCard from '../../components/cashier/ProductCard';

export default function POS() {
  const [shift, setShift] = useState(null);
  const [openingCash, setOpeningCash] = useState('');
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [cart, setCart] = useState([]); // [{ product, quantity }]
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [tendered, setTendered] = useState('');
  const [receipt, setReceipt] = useState(null);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  

  async function loadShift() {
    try {
      const { data } = await api.get('/pos/shift/summary');
      if (data.shift?.status === 'open') setShift(data.shift);
    } catch {
      // no shifts yet — fine
    }
  }

  useEffect(() => { loadShift(); }, []);

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  async function loadCategories() {
    try {
      const { data } = await api.get('/categories');
      setCategories(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function loadProducts() {
    try {
      const { data } = await api.get('/products', {
        params: {
          active_only: 'true',
        },
      });

      setProducts(data);
    } catch (err) {
      console.error(err);
    }
  }
    useEffect(() => {
      let filtered = [...products];

      // Filter by category
      if (selectedCategory) {
        filtered = filtered.filter(
          (p) => p.category_id === selectedCategory
        );
      }

      // Filter by search
      if (search.trim()) {
        const keyword = search.toLowerCase();

        filtered = filtered.filter(
          (p) =>
            p.name.toLowerCase().includes(keyword) ||
            (p.barcode || '').toLowerCase().includes(keyword)
        );
      }

      setFilteredProducts(filtered);

    }, [products, search, selectedCategory]);

  async function handleOpenShift(e) {
    e.preventDefault();
    setError('');

    try {
      const { data } = await api.post('/pos/shift/open', {
        opening_cash: parseFloat(openingCash) || 0,
      });

      setShift(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not open shift');
    }
  }
  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);

      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }

      return [...prev, { product, quantity: 1 }];
    });

    setSearch('');
  }

  function updateQty(productId, qty) {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.product.id !== productId));
    } else {
      setCart((prev) => prev.map((i) => i.product.id === productId ? { ...i, quantity: qty } : i));
    }
  }

  const total = cart.reduce((sum, i) => sum + Number(i.product.price) * i.quantity, 0);
  const change = paymentMethod === 'cash' && tendered ? (parseFloat(tendered) - total) : null;

  async function handleCheckout() {
    if (!cart.length) return;
    setSubmitting(true);
    setError('');
    try {
      const { data } = await api.post('/pos/sales', {
        items: cart.map((i) => ({ product_id: i.product.id, quantity: i.quantity })),
        payment_method: paymentMethod,
        amount_tendered: paymentMethod === 'cash' ? parseFloat(tendered) || 0 : null,
        discount: 0,
      });
      setReceipt(data.receipt);
      setCart([]);
      setTendered('');
    } catch (err) {
      setError(err.response?.data?.message || 'Checkout failed');
    } finally {
      setSubmitting(false);
    }
  }

  function handleCloseReceipt() {
    setReceipt(null);
  }

  async function handleCloseShift() {
    const closing = prompt('Enter counted cash to close the shift:');
    if (closing === null) return;
    await api.post('/pos/shift/close', { closing_cash: parseFloat(closing) || 0 });
    setShift(null);
  }

  if (!shift) {
    return (
      <Layout>
        <div className="p-8 max-w-sm mx-auto mt-16">
          <h1 className="font-display text-xl font-bold mb-1">Open Your Shift</h1>
          <p className="text-ngip-muted text-sm mb-5">Enter your starting cash to begin selling.</p>
          <form onSubmit={handleOpenShift} className="bg-ngip-panel border border-white/5 rounded-2xl p-5 space-y-3">
            {error && <div className="text-ngip-accent2 text-sm">{error}</div>}
            <div>
              <label className="block text-xs text-ngip-muted mb-1">Opening Cash (₱)</label>
              <input
                type="number" step="0.01" required value={openingCash}
                onChange={(e) => setOpeningCash(e.target.value)}
                className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-ngip-accent"
              />
            </div>
            <button className="w-full bg-ngip-accent text-ngip-bg font-semibold rounded-lg py-2.5 text-sm hover:opacity-90">
              Open Shift
            </button>
          </form>
        </div>
      </Layout>
    );
  }

  return (
  <Layout>
    <div className="p-8 grid grid-cols-3 gap-6">

      {/* Left: search + results */}
      <div className="col-span-2">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-display text-2xl font-bold">Quick Sale</h1>

          <button
            onClick={handleCloseShift}
            className="text-xs text-ngip-accent2 hover:underline"
          >
            Close Shift
          </button>
        </div>

        {/* Category Filter */}
        <CategoryFilter
          categories={categories}
          selected={selectedCategory}
          onChange={setSelectedCategory}
        />

        {/* Search */}
        <input
          autoFocus
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search product name or scan barcode…"
          className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-3 text-sm outline-none focus:border-ngip-accent mb-3"
        />

        {filteredProducts.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAdd={addToCart}
              />
            ))}
          </div>
        )}
      </div> {/* ✅ THIS WAS MISSING */}

      {/* Right: checkout panel */}
      <div>
        <div className="bg-ngip-panel border border-white/5 rounded-2xl p-5 sticky top-8">
          <h2 className="font-display font-bold mb-4">Checkout</h2>

          <div className="mb-4 max-h-64 overflow-y-auto space-y-2">
            {cart.length === 0 ? (
              <p className="text-xs text-ngip-muted">Cart is empty</p>
            ) : (
              cart.map((i) => (
                <div
                  key={i.product.id}
                  className="flex justify-between items-center text-sm border-b border-white/5 pb-2"
                >
                  <div>
                    <p className="font-medium">{i.product.name}</p>
                    <p className="text-xs text-ngip-muted">
                      ₱{Number(i.product.price).toFixed(2)} x {i.quantity}
                    </p>
                  </div>

                  <button
                    onClick={() => updateQty(i.product.id, 0)}
                    className="text-ngip-accent2 text-xs hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
          </div>

          <div className="flex justify-between text-sm mb-2">
            <span className="text-ngip-muted">Total</span>
            <span className="font-display text-xl font-bold text-ngip-accent">
              ₱{total.toFixed(2)}
            </span>
          </div>

          <div className="mt-4">
            <label className="block text-xs text-ngip-muted mb-1">
              Payment Method
            </label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-ngip-accent"
            >
              <option value="cash">Cash</option>
              <option value="gcash">GCash</option>
              <option value="maya">Maya</option>
              <option value="card">Card</option>
            </select>
          </div>

          {paymentMethod === 'cash' && (
            <div className="mt-3">
              <label className="block text-xs text-ngip-muted mb-1">
                Amount Tendered (₱)
              </label>
              <input
                type="number"
                step="0.01"
                value={tendered}
                onChange={(e) => setTendered(e.target.value)}
                className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-ngip-accent"
              />

              {change != null && !isNaN(change) && (
                <div
                  className={`text-sm mt-2 ${
                    change < 0 ? 'text-ngip-accent2' : 'text-green-400'
                  }`}
                >
                  Change: ₱{change.toFixed(2)}
                </div>
              )}
            </div>
          )}

          {error && (
            <div className="text-ngip-accent2 text-sm mt-3">{error}</div>
          )}

          <button
            onClick={handleCheckout}
            disabled={
              !cart.length ||
              submitting ||
              (paymentMethod === 'cash' && change < 0)
            }
            className="w-full mt-5 bg-ngip-accent text-ngip-bg font-semibold rounded-lg py-2.5 text-sm hover:opacity-90 disabled:opacity-40"
          >
            {submitting ? 'Processing…' : 'Complete Sale'}
          </button>
        </div>
      </div>

    </div>

    <ReceiptView receipt={receipt} onClose={handleCloseReceipt} />
  </Layout>
  );
}
