import prisma from '../../lib/prisma';

export default async function handler(req, res) {
  const method = req.method;

  if (method === 'GET') {
    const products = await prisma.product.findMany({ orderBy: { createdAt: 'desc' } });
    return res.status(200).json(products);
  }

  // Admin-only endpoints: POST (create), PUT (update), DELETE
  const adminPassword = req.headers['x-admin-password'];
  if (!adminPassword || adminPassword !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized. Set X-Admin-Password header.' });
  }

  try {
    if (method === 'POST') {
      const { title, description, price_cents, currency, image, sku, inventory } = req.body;
      const product = await prisma.product.create({ data: { title, description, price_cents, currency: currency||'usd', image, sku, inventory: inventory||0 } });
      return res.status(201).json(product);
    }

    if (method === 'PUT') {
      const { id, ...data } = req.body;
      const product = await prisma.product.update({ where: { id }, data });
      return res.status(200).json(product);
    }

    if (method === 'DELETE') {
      const { id } = req.body;
      await prisma.product.delete({ where: { id } });
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: err.message });
  }
}
