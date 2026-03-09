// Example Backend Server for Stripe Checkout
// This is a Node.js/Express example - adapt to your preferred backend framework

const express = require('express');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5500', // Your landing page URL
  credentials: true
}));
app.use(express.json());

// Price IDs from your Stripe Dashboard
const PRICE_IDS = {
  PRO: process.env.STRIPE_PRO_PRICE_ID || 'price_PRO_PLAN_PRICE_ID',
  LIFETIME: process.env.STRIPE_LIFETIME_PRICE_ID || 'price_LIFETIME_PLAN_PRICE_ID'
};

// Create Checkout Session
app.post('/api/create-checkout-session', async (req, res) => {
  try {
    const { priceId, planName, successUrl, cancelUrl } = req.body;

    if (!priceId) {
      return res.status(400).json({ error: 'Price ID is required' });
    }

    // Determine if it's a subscription or one-time payment
    const isSubscription = planName === 'Pro';
    const mode = isSubscription ? 'subscription' : 'payment';

    // Create checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: mode,
      success_url: successUrl || `${req.headers.origin}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: cancelUrl || `${req.headers.origin}/landing.html#pricing`,
      metadata: {
        planName: planName,
      },
      // Optional: Add customer email if you have it
      // customer_email: req.body.email,
    });

    res.json({ id: session.id });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    res.status(500).json({ error: error.message });
  }
});

// Verify Payment (called from success page)
app.get('/api/verify-session/:sessionId', async (req, res) => {
  try {
    const sessionId = req.params.sessionId;
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    res.json({
      success: session.payment_status === 'paid',
      customerEmail: session.customer_details?.email,
      planName: session.metadata?.planName,
    });
  } catch (error) {
    console.error('Error verifying session:', error);
    res.status(500).json({ error: error.message });
  }
});

// Webhook endpoint (for handling Stripe events)
app.post('/api/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed':
      const session = event.data.object;
      console.log('Payment successful for session:', session.id);
      
      // Update user status in your database here
      // Example: await updateUserSubscription(session.customer_email, session.metadata.planName);
      
      break;
    
    case 'customer.subscription.created':
      const subscription = event.data.object;
      console.log('Subscription created:', subscription.id);
      // Handle subscription creation
      break;
    
    case 'customer.subscription.deleted':
      const deletedSubscription = event.data.object;
      console.log('Subscription cancelled:', deletedSubscription.id);
      // Handle subscription cancellation
      break;
    
    case 'invoice.payment_succeeded':
      const invoice = event.data.object;
      console.log('Invoice paid:', invoice.id);
      // Handle subscription renewal
      break;
    
    default:
      console.log(`Unhandled event type ${event.type}`);
  }

  res.json({ received: true });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Stripe configured with key: ${process.env.STRIPE_SECRET_KEY?.substring(0, 12)}...`);
});

// Environment Variables Needed:
// STRIPE_SECRET_KEY=sk_test_...
// STRIPE_PRO_PRICE_ID=price_...
// STRIPE_LIFETIME_PRICE_ID=price_...
// STRIPE_WEBHOOK_SECRET=whsec_...
// FRONTEND_URL=http://localhost:5500
