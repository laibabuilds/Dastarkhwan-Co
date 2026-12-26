# Dastarkhwan Lahore

A restaurant website for **Dastarkhwan & Co. — Lahore**, showcasing authentic Desi handi, charcoal BBQ, saffron biryani, smash burgers, desserts, and craft drinks across four Lahore branches.

## Features

- **Home & Showcase:** Editorial hero section with a 3D tilt featured card, ambient audio toggle, and a 5-scene kitchen showcase reel.
- **Interactive Floor Plan & Reservations:** Explore dining zones with lighting moods (Day, Sunset, Candlelight) and book a table locally.
- **Menu & Dish Details:** Search, filter by dietary tags, browse collapsible categories, view a printable full menu sheet, and customize portions, spice levels, and add-ons.
- **Online Ordering & Tracking:** Shopping bag drawer, checkout flow with promo codes (`LAHORE10`, `DAAWAT500`), and an interactive order status tracker saved in `localStorage`.
- **More Pages:** Ambience & dining spaces, Kitchen Lab, Lahore locations, Our Story, Catering estimator, Visual Gallery, Deals & Loyalty, Contact/FAQs, and a Learning Guide.

*Note: Ordering, checkout, reservations, tracking, and loyalty points run locally in the browser using sample data and `localStorage`.*

## Tech Stack

- React 19 & TypeScript
- Vite 8
- Tailwind CSS 4
- React Router 7
- Framer Motion & Lucide Icons

## Getting Started

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000`.

### Optional Environment Variables

Both media variables are optional—the site works normally without them using built-in fallbacks. Copy `.env.example` to `.env` if you want to provide your own links:

- `VITE_AMBIENT_AUDIO_URL` — MP3/audio URL for the homepage sound toggle (uses a built-in ambient score if omitted).
- `VITE_SHOWCASE_VIDEO_URL` — MP4/WebM URL for the kitchen showcase section (uses the animated image reel if omitted).

## Scripts

- `npm run dev` — Start the local dev server
- `npm run build` — Build for production
- `npm run preview` — Preview the production build
- `npm run lint` — Run TypeScript type checking
