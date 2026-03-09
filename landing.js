// Landing Page JavaScript with Stripe Integration

// Initialize Stripe (replace with your publishable key)
// You'll get this from your Stripe Dashboard
const stripe = Stripe('pk_test_YOUR_STRIPE_PUBLISHABLE_KEY'); // Replace with your key

// Backend API endpoint for creating checkout sessions
// This should point to your backend server
const API_BASE_URL = 'https://your-api-domain.com/api'; // Replace with your backend URL

// DOM Elements
const proCheckoutBtn = document.getElementById('pro-checkout-btn');
const lifetimeCheckoutBtn = document.getElementById('lifetime-checkout-btn');
const checkoutModal = document.getElementById('checkout-modal');
const modalClose = document.getElementById('modal-close');
const checkoutContainer = document.getElementById('checkout-container');

// Mobile menu toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Create Stripe Checkout Session
async function createCheckoutSession(priceId, planName) {
  try {
    // Show loading state
    checkoutContainer.innerHTML = `
      <div class="checkout-loading">
        <div class="spinner"></div>
        <p>Setting up checkout for ${planName}...</p>
      </div>
    `;
    checkoutModal.classList.remove('hidden');

    // Call your backend to create a checkout session
    const response = await fetch(`${API_BASE_URL}/create-checkout-session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        priceId: priceId,
        planName: planName,
        successUrl: `${window.location.origin}/success.html?session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${window.location.origin}/landing.html#pricing`,
      }),
    });

    if (!response.ok) {
      throw new Error('Failed to create checkout session');
    }

    const session = await response.json();

    // Redirect to Stripe Checkout
    const result = await stripe.redirectToCheckout({
      sessionId: session.id,
    });

    if (result.error) {
      throw new Error(result.error.message);
    }
  } catch (error) {
    console.error('Error creating checkout session:', error);
    checkoutContainer.innerHTML = `
      <div class="checkout-error">
        <h3>Error</h3>
        <p>${error.message}</p>
        <button class="btn btn-primary" onclick="checkoutModal.classList.add('hidden')">Close</button>
      </div>
    `;
  }
}

// Pro Plan Checkout
if (proCheckoutBtn) {
  proCheckoutBtn.addEventListener('click', async () => {
    // Replace with your actual Stripe Price ID for Pro plan
    const PRO_PRICE_ID = 'price_PRO_PLAN_PRICE_ID'; // Get this from Stripe Dashboard
    
    await createCheckoutSession(PRO_PRICE_ID, 'Pro');
  });
}

// Lifetime Plan Checkout
if (lifetimeCheckoutBtn) {
  lifetimeCheckoutBtn.addEventListener('click', async () => {
    // Replace with your actual Stripe Price ID for Lifetime plan
    const LIFETIME_PRICE_ID = 'price_LIFETIME_PLAN_PRICE_ID'; // Get this from Stripe Dashboard
    
    await createCheckoutSession(LIFETIME_PRICE_ID, 'Lifetime');
  });
}

// Close modal
if (modalClose) {
  modalClose.addEventListener('click', () => {
    checkoutModal.classList.add('hidden');
  });
}

// Close modal on backdrop click
checkoutModal.addEventListener('click', (e) => {
  if (e.target === checkoutModal) {
    checkoutModal.classList.add('hidden');
  }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !checkoutModal.classList.contains('hidden')) {
    checkoutModal.classList.add('hidden');
  }
});

// Alternative: Direct Stripe Checkout (if you want to use Stripe's hosted checkout without backend)
// This is simpler but less customizable
async function createDirectCheckout(priceId) {
  try {
    const response = await stripe.redirectToCheckout({
      lineItems: [{
        price: priceId,
        quantity: 1,
      }],
      mode: 'subscription', // or 'payment' for one-time
      successUrl: `${window.location.origin}/success.html`,
      cancelUrl: `${window.location.origin}/landing.html#pricing`,
    });

    if (response.error) {
      throw new Error(response.error.message);
    }
  } catch (error) {
    console.error('Error redirecting to checkout:', error);
    alert('Failed to start checkout. Please try again.');
  }
}

// Scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe elements for scroll animations
document.querySelectorAll('.feature-card, .pricing-card, .step').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Track analytics events (optional)
function trackEvent(eventName, properties = {}) {
  // Add your analytics tracking here (Google Analytics, Mixpanel, etc.)
  if (typeof gtag !== 'undefined') {
    gtag('event', eventName, properties);
  }
  console.log('Event tracked:', eventName, properties);
}

// Track button clicks
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(btn => {
  btn.addEventListener('click', () => {
    const buttonText = btn.textContent.trim();
    trackEvent('button_click', {
      button_text: buttonText,
      button_location: btn.closest('section')?.id || 'unknown'
    });
  });
});

// Track pricing plan views
const pricingSection = document.getElementById('pricing');
if (pricingSection) {
  const pricingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        trackEvent('pricing_viewed');
        pricingObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  pricingObserver.observe(pricingSection);
}
