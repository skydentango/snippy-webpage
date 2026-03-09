# Stripe Integration Setup Guide

This guide will help you set up Stripe payments for the Snippy landing page.

## Prerequisites

1. A Stripe account (sign up at https://stripe.com)
2. A backend server (Node.js, Python, etc.) to handle checkout session creation
3. Your Stripe API keys

## Step 1: Get Your Stripe Keys

1. Log in to your [Stripe Dashboard](https://dashboard.stripe.com)
2. Go to **Developers** → **API keys**
3. Copy your **Publishable key** (starts with `pk_`)
4. Copy your **Secret key** (starts with `sk_`) - keep this secret!

## Step 2: Create Products and Prices in Stripe

1. In Stripe Dashboard, go to **Products**
2. Click **+ Add product**
3. Create two products:
   - **Pro Plan**: Monthly subscription at $9/month
   - **Lifetime Plan**: One-time payment at $199

4. For each product, note the **Price ID** (starts with `price_`)

## Step 3: Update Frontend Configuration

Edit `landing.js` and update:

```javascript
// Line 4: Replace with your publishable key
const stripe = Stripe('pk_test_YOUR_STRIPE_PUBLISHABLE_KEY');

// Line 7: Replace with your backend API URL
const API_BASE_URL = 'https://your-api-domain.com/api';

// Line 88: Replace with your Pro plan price ID
const PRO_PRICE_ID = 'price_PRO_PLAN_PRICE_ID';

// Line 97: Replace with your Lifetime plan price ID
const LIFETIME_PRICE_ID = 'price_LIFETIME_PLAN_PRICE_ID';
```

## Step 4: Set Up Backend Server

You need a backend endpoint that creates Stripe checkout sessions. Here's a Node.js example:

### Option A: Node.js/Express Backend

See `backend-example.js` for a complete example.

### Option B: Serverless Function (Vercel/Netlify)

Create a serverless function that handles the checkout session creation.

## Step 5: Create Success Page

Create a `success.html` page that users are redirected to after successful payment. This page should:
- Verify the payment was successful
- Show a thank you message
- Provide next steps (install extension, etc.)

## Step 6: Test the Integration

1. Use Stripe test mode keys (they start with `pk_test_` and `sk_test_`)
2. Use Stripe test card numbers:
   - Success: `4242 4242 4242 4242`
   - Decline: `4000 0000 0000 0002`
3. Use any future expiry date and any 3-digit CVC

## Security Notes

- **Never** expose your secret key in frontend code
- Always validate payments on your backend
- Use HTTPS in production
- Set up webhooks to handle payment events (subscription renewals, cancellations, etc.)

## Webhook Setup (Recommended)

Set up Stripe webhooks to handle:
- `checkout.session.completed` - When payment succeeds
- `customer.subscription.created` - When subscription starts
- `customer.subscription.deleted` - When subscription cancels
- `invoice.payment_succeeded` - When subscription renews

Webhook endpoint should verify the payment and update user status in your database.

## Production Checklist

- [ ] Replace test keys with live keys
- [ ] Update API_BASE_URL to production domain
- [ ] Set up webhooks
- [ ] Create success/cancel pages
- [ ] Test full payment flow
- [ ] Set up error monitoring
- [ ] Configure CORS properly
- [ ] Add rate limiting to API endpoints
