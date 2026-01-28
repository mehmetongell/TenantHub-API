import { PrismaClient } from '@prisma/client';
import { stripe } from '../utils/stripe';

const prisma = new PrismaClient();

export const createCheckoutSession = async (tenantId: string, userId: string) => {
  const tenant = await prisma.tenant.findUnique({
    where: { id: tenantId },
  });

  if (!tenant) throw new Error('Tenant not found');

  let customerId = tenant.stripeCustomerId;

  if (!customerId) {
    const customer = await stripe.customers.create({
      email: `tenant-${tenantId}@demo.com`,
      metadata: {
        tenantId: tenantId,
      },
    });
    
    customerId = customer.id;

    await prisma.tenant.update({
      where: { id: tenantId },
      data: { stripeCustomerId: customerId },
    });
  }

  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'Pro Plan Subscription',
            description: 'Unlock unlimited products',
          },
          unit_amount: 2000, 
          recurring: {
            interval: 'month',
          },
        },
        quantity: 1,
      },
    ],
    success_url: 'http://localhost:3000/success?session_id={CHECKOUT_SESSION_ID}',
    cancel_url: 'http://localhost:3000/cancel',
  });

  return session.url;
};