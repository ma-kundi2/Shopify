import Stripe from 'stripe';
import { buffer } from 'micro';
import prisma from '../../lib/prisma';

export const config = {
  api: {
    bodyParser: false
  }
};

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end('Method Not Allowed');

  const sig = req.headers['stripe-signature'];
  const rawBody = await buffer(req);
  let event;

  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error('Webhook signature verification failed.', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    try {
      // Record order in the database
      await prisma.order.create({ data: {
        sessionId: session.id,
        total_cents: session.amount_total || 0,
        currency: session.currency || 'usd',
        customerEmail: session.customer_details ? session.customer_details.email : null,
        status: 'paid'
      }});
      console.log('Order recorded for session', session.id);
    } catch (dbErr) {
      console.error('Failed to record order:', dbErr);
    }
  }

  res.json({ received: true });
}
