# SimpleShop

A simple e-commerce storefront built with Next.js (App Router), Tailwind CSS, and Stripe Checkout.

## Pages included

- **/** – product listing (home page)
- **/product/[id]** – product detail page with **Add to cart** and **Buy now**
- **/cart** – cart page with quantity editing and remove
- **/checkout** – order summary + redirects to Stripe's hosted payment page
- **/checkout/success** – order confirmation page (shown after payment)
- **/login** – log in
- **/signup** – create an account

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up Stripe:
   - Create a free account at https://dashboard.stripe.com if you don't have one.
   - Copy your **test** secret key from https://dashboard.stripe.com/test/apikeys.
   - Copy `.env.local.example` to `.env.local` and paste your key in:
     ```
    STRIPE_SECRET_KEY=your_stripe_secret_key_here
     ```

3. Run the dev server:
   ```bash
   npm run dev
   ```
   Open http://localhost:3000.

4. Test a payment using Stripe's test card:
   - Card number: `4242 4242 4242 4242`
   - Any future expiry date, any 3-digit CVC, any ZIP code.

## How it works

- **Products**: a small hard-coded catalog lives in `data/products.js`. Swap this out for a real database or CMS when you're ready.
- **Cart**: managed by `context/CartContext.js` using React state, persisted to the browser's `localStorage` so it survives page reloads.
- **Buy now**: on a product page, this skips the cart and sends just that item straight to Stripe Checkout.
- **Checkout / Add to cart**: builds a Stripe Checkout Session from all cart items via the `/api/create-checkout-session` route, then redirects the customer to Stripe's hosted payment page. Card details are entered on Stripe's page and never touch this app's server.
- **Login / Signup**: a simple demo authentication system using `localStorage` (`context/AuthContext.js`) so you can see a working sign-up/login flow without setting up a database. **This is for demos only** — passwords are stored in plain text in the browser. For a real store, replace this with a real backend (e.g. NextAuth.js, Clerk, or your own API) and a database with hashed passwords.

## Going further

- Swap the mock product catalog and cart persistence for a real database (Postgres, MongoDB, etc.).
- Replace the demo auth with a proper auth provider.
- Add a Stripe webhook (`checkout.session.completed`) if you want to record orders in a database once payment succeeds.
- Deploy easily to Vercel: `vercel deploy` (remember to set `STRIPE_SECRET_KEY` in your hosting provider's environment variables).
