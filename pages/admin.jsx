import React, { useEffect, useState } from 'react';

export default function Admin() {
  const [password, setPassword] = useState('');
  const [auth, setAuth] = useState(false);
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', price_cents: 0, currency: 'usd', image: '', sku: '', inventory: 0 });

  useEffect(() => {
    const p = localStorage.getItem('admin_password');
    if (p) { setPassword(p); setAuth(true); fetchProducts(p); }
  }, []);

  async function fetchProducts(pw) {
    const res = await fetch('/api/products');
    const data = await res.json();
    setProducts(data);
  }

  function login() {
    localStorage.setItem('admin_password', password);
    setAuth(true);
    fetchProducts(password);
  }

  async function createProduct() {
    const res = await fetch('/api/products', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Admin-Password': password },
      body: JSON.stringify(form)
    });
    if (res.ok) {
      setForm({ title: '', description: '', price_cents: 0, currency: 'usd', image: '', sku: '', inventory: 0 });
      fetchProducts(password);
    } else {
      alert('Failed to create product');
    }
  }

  if (!auth) return (
    <main style={{ maxWidth: 800, margin: '2rem auto' }}>
      <h1>Admin Login</h1>
      <p>Enter admin password to manage products (set ADMIN_PASSWORD in env).</p>
      <input placeholder="Admin password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={login}>Login</button>
    </main>
  );

  return (
    <main style={{ maxWidth: 1000, margin: '2rem auto' }}>
      <h1>Admin — Products</h1>
      <section style={{ marginBottom: 20 }}>
        <h2>Create product</h2>
        <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} />
        <br />
        <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
        <br />
        <input placeholder="Price cents (e.g., 2999)" value={form.price_cents} onChange={e => setForm({ ...form, price_cents: parseInt(e.target.value || '0') })} />
        <br />
        <input placeholder="Currency (usd)" value={form.currency} onChange={e => setForm({ ...form, currency: e.target.value })} />
        <br />
        <input placeholder="Image URL" value={form.image} onChange={e => setForm({ ...form, image: e.target.value })} />
        <br />
        <input placeholder="SKU" value={form.sku} onChange={e => setForm({ ...form, sku: e.target.value })} />
        <br />
        <input placeholder="Inventory" value={form.inventory} onChange={e => setForm({ ...form, inventory: parseInt(e.target.value || '0') })} />
        <br />
        <button onClick={createProduct}>Create</button>
      </section>

      <section>
        <h2>Existing products</h2>
        <div style={{ display: 'grid', gap: 12 }}>
          {products.map(p => (
            <div key={p.id} style={{ border: '1px solid #ddd', padding: 12 }}>
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <p><strong>${(p.price_cents/100).toFixed(2)}</strong></p>
              <p>Inventory: {p.inventory}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
