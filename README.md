# Snippy Landing Page

A modern, conversion-focused landing page for Snippy with Stripe payment integration.

## 🎯 Overview

This is the marketing website and payment portal for Snippy, a Chrome extension for text expansion. The landing page showcases features, pricing, and handles Stripe checkout for Pro and Lifetime plans.

## 📁 Project Structure

```
snippy-webpage/
├── landing.html          # Main landing page
├── landing.css           # Landing page styles
├── landing.js            # Stripe integration & interactivity
├── success.html          # Payment success page
├── backend-example.js    # Example backend server (Node.js/Express)
├── package.json          # Backend dependencies
├── STRIPE_SETUP.md       # Complete Stripe setup guide
└── README.md             # This file
```

## 🚀 Quick Start

### View the Landing Page

1. **Simple method:**
   - Open `landing.html` directly in your browser

2. **With a local server (recommended):**
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve
   
   # Then visit http://localhost:8000
   ```

### Set Up Stripe Payments

See `STRIPE_SETUP.md` for detailed instructions. Quick steps:

1. Get your Stripe API keys from [Stripe Dashboard](https://dashboard.stripe.com)
2. Create products and prices in Stripe
3. Update `landing.js` with your keys and price IDs:
   ```javascript
   const stripe = Stripe('pk_test_YOUR_KEY');
   const PRO_PRICE_ID = 'price_...';
   const LIFETIME_PRICE_ID = 'price_...';
   ```

### Set Up Backend (Optional)

The backend handles Stripe checkout session creation:

```bash
npm install
# Set environment variables (see STRIPE_SETUP.md)
npm start
```

## 🎨 Features

- ✅ Modern, responsive design
- ✅ Hero section with interactive demo
- ✅ Features showcase
- ✅ Pricing section with Stripe integration
- ✅ How it works section
- ✅ Mobile-friendly navigation
- ✅ Smooth scroll animations
- ✅ Analytics tracking ready

## 🔧 Customization

### Colors

Edit CSS variables in `landing.css`:

```css
:root {
  --primary: #6366f1;
  --secondary: #8b5cf6;
  /* ... */
}
```

### Pricing Plans

Update the pricing cards in `landing.html` and corresponding price IDs in `landing.js`.

### Content

All content is in `landing.html` - edit directly to update copy, features, etc.

## 📦 Deployment

### Static Hosting (Frontend Only)

Deploy the HTML/CSS/JS files to:

- **Netlify** - Drag and drop the folder or connect Git
- **Vercel** - Connect your Git repository
- **GitHub Pages** - Push to a repository and enable Pages
- **Any static host** - Upload the files

### Backend Deployment

Deploy `backend-example.js` to:

- **Heroku** - `git push heroku main`
- **Railway** - Connect repository
- **Render** - Connect repository
- **Vercel Serverless Functions** - Deploy as serverless function
- **AWS Lambda** - Use Serverless Framework

## 🔐 Environment Variables

For the backend, you'll need:

```bash
STRIPE_SECRET_KEY=sk_...
STRIPE_PRO_PRICE_ID=price_...
STRIPE_LIFETIME_PRICE_ID=price_...
STRIPE_WEBHOOK_SECRET=whsec_...
FRONTEND_URL=https://your-landing-page.com
```

## 📚 Documentation

- **Stripe Setup**: See `STRIPE_SETUP.md` for complete payment integration guide
- **Backend API**: See `backend-example.js` for API endpoint examples

## 🧪 Testing

### Stripe Test Mode

1. Use test keys (start with `pk_test_` and `sk_test_`)
2. Use test card: `4242 4242 4242 4242`
3. Any future expiry date and any 3-digit CVC

### Production Checklist

- [ ] Replace test keys with live keys
- [ ] Update API_BASE_URL to production domain
- [ ] Set up webhooks
- [ ] Test full payment flow
- [ ] Set up error monitoring
- [ ] Configure CORS properly
- [ ] Add rate limiting to API endpoints

## 🔗 Related

- **Chrome Extension**: See [snippy](https://github.com/skydentango/snippy) repository
- **Stripe Dashboard**: https://dashboard.stripe.com

## 📝 License

MIT License

---

Made with ❤️ for Snippy
