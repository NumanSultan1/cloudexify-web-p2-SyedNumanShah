# SULTANGEAR // Limited Drop Store

**CloudExify Summer Internship 2026 — Full Stack Web Development, Month 1, Project 2**

## Submission Details

- **Name:** Syed Numan Shah
- **Registration Number:** `CX-INT-2026-GEN-0192`
- **Drop Concept Chosen:** Indie Tech Gadgets
- **Live Vercel Link:** `cloudexify-web-p2-syed-numan-shah.vercel.app`

## About This Project

SULTANGEAR is a limited-drop storefront for indie tech gadgets — mechanical keyboards, keycaps, earbuds, and desk accessories — built to simulate how real streetwear/sneaker drop sites work: products are visible before release, but locked behind a live countdown, with limited stock that depletes as items sell.

## Tech Stack

- HTML5 / CSS3
- Bootstrap 5.3.3 (CDN)
- Bootstrap Icons
- Vanilla JavaScript (no frameworks, no build step)
- Browser `localStorage` for cart, wishlist, stock, and theme persistence

## Features Implemented

### Mandatory Drop Mechanics
- **Countdown timer** — live HRS:MIN:SEC countdown; store is locked ("DROP LOCK") until it hits zero, then flips to "DROP IS LIVE" and unlocks purchasing
- **Live stock indicator** — each product shows remaining stock (e.g. "Only 3 left") and decreases in real time as items are added to cart
- **Persistent cart** — cart state is saved to `localStorage` and survives a page refresh
- **Search + filter** — search bar, category filter, and price range filter all work together on the same product set

### Bonus Features
- Sort dropdown (price low–high, high–low, top rated)
- Toast notifications for cart/wishlist actions
- Wishlist (separate from cart, with its own modal)
- Discount code input (`DROP10` for 10% off)
- Dark/light theme toggle

### Additional
- Dynamic product grid rendered entirely from a JS data array — no hardcoded product cards
- Product detail modal with dynamic content, ratings, and stock status
- Checkout form with Bootstrap validation (simulated order — no backend/payment gateway)
- Fully responsive layout (mobile, tablet, desktop)

## Project Structure

```
├── index.html
├── css/
│   └── style.css
├── js/
│   ├── data.js       (product catalog)
│   └── script.js     (rendering, cart, filters, countdown logic)
└── README.md
```

## Screenshots

| Desktop | Mobile |
|---|---|
| <img width="640" alt="SultanGear desktop view" src="https://github.com/user-attachments/assets/4471a4b7-3839-44b0-b3a5-fb64a13d7ea8" /> | <img width="240" alt="SultanGear mobile view" src="https://github.com/user-attachments/assets/8b91ecd5-aafd-471e-a5b0-a3001a15493b" /> |
