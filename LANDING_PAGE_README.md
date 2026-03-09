# Snippy Landing Page

A modern, conversion-focused landing page for Snippy with Stripe payment integration.

## Files

- `landing.html` - Main landing page
- `landing.css` - Styles for the landing page
- `landing.js` - JavaScript with Stripe integration
- `success.html` - Payment success page
- `STRIPE_SETUP.md` - Complete Stripe setup guide
- `backend-example.js` - Example backend server
- `package.json` - Backend dependencies

## Quick Start

1. **Open the landing page:**
   - Simply open `landing.html` in a browser, or
   - Serve it with a local server (e.g., `python -m http.server` or `npx serve`)

2. **Set up Stripe (see STRIPE_SETUP.md for details):**
   - Get your Stripe API keys
   - Create products and prices in Stripe Dashboard
   - Update `landing.js` with your keys and price IDs

3. **Set up backend (optional but recommended):**
   - Install dependencies: `npm install`
   - Set environment variables
   - Run: `npm start`

## Features

- ✅ Modern, responsive design
- ✅ Hero section with demo
- ✅ Features showcase
- ✅ Pricing section with Stripe integration
- ✅ How it works section
- ✅ Mobile-friendly navigation
- ✅ Smooth scroll animations
- ✅ Analytics tracking ready

## Customization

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

### Stripe Integration
See `STRIPE_SETUP.md` for complete instructions.

## Deployment

You can deploy this landing page to:
- **Netlify** - Drag and drop the folder
- **Vercel** - Connect your Git repository
- **GitHub Pages** - Push to a repository
- **Any static hosting** - Just upload the HTML/CSS/JS files

For the backend, deploy to:
- **Heroku**
- **Railway**
- **Render**
- **Vercel Serverless Functions**
- **AWS Lambda**

## Notes

- The landing page is separate from the Chrome extension files
- Update all placeholder URLs (Chrome Web Store, API endpoints, etc.)
- Test thoroughly in Stripe test mode before going live
- Set up proper CORS headers on your backend
- Configure webhooks for production use
