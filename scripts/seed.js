const prisma = require('../lib/prisma');
const products = require('../lib/products.json');

async function main() {
  for (const p of products) {
    const exists = await prisma.product.findFirst({ where: { sku: p.sku } });
    if (!exists) {
      await prisma.product.create({
        data: {
          title: p.title,
          description: p.description,
          price_cents: p.price_cents,
          currency: p.currency || 'usd',
          image: p.image,
          sku: p.sku,
          inventory: p.inventory || 0
        }
      });
      console.log('Created product', p.title);
    } else {
      console.log('Product exists, skipping', p.title);
    }
  }
}

main()
  .catch(e => { console.error(e); process.exit(1); })
  .finally(async () => { await prisma.$disconnect(); });
