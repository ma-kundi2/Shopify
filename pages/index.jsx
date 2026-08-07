import React from 'react';
import products from '../lib/products.json';

export default function Home() {
  async function buy(productId) {
    try {
      const res = await fetch('/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId })
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert('Checkout failed: ' + (data.error || 'no url'));
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  }

  return (
    <main style={{ maxWidth: 800, margin: '2rem auto', padding: '0 1rem' }}>
      <h1>My Store (Demo)</h1>
      <div style={{ display: 'grid', gap: 20 }}>
        {products.map(p => (
          <div key={p.id} style={{ border: '1px solid #ddd', padding: 16, borderRadius: 6 }}>
            <img src={p.image} alt={p.title} style={{ width: 160, height: 160, objectFit: 'cover' }} />
            <h2>{p.title}</h2>
            <p>{p.description}</p>
            <p style={{ fontWeight: 'bold' }}>${(p.price_cents/100).toFixed(2)}</p>
            <button onClick={() => buy(p.id)}>Buy now</button>
          </div>
        ))}
      </div>
    </main>
  );
}
