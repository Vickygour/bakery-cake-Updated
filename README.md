# Jindel Bakers

A celebration bakery and birthday shop: Next.js App Router, strict TypeScript, Tailwind CSS, React Three Fiber, GSAP, Framer Motion, Lenis and Zustand.

## Run it

Needs Node.js 20.9 or newer.

```bash
npm install
cp .env.example .env.local   # then fill in your WhatsApp number and site URL
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Before you launch

- [ ] Set `NEXT_PUBLIC_WHATSAPP_NUMBER` and `NEXT_PUBLIC_SITE_URL`, then rebuild.
- [ ] Replace sample names, prices, stock, allergen notes and eggless labels in `src/data/products.ts`.
- [ ] Replace the sample reviews in `src/data/reviews.ts` and the heading note in `src/components/home/Sections.tsx`.
- [ ] Check delivery fee and slots (`src/lib/config.ts`) and the help and privacy text (`src/app/help/page.tsx`).
- [ ] Swap the 3D illustrations for product photography if you have it.

## How it works

| Area                                              | Where                                                                   |
| ------------------------------------------------- | ----------------------------------------------------------------------- |
| Design tokens                                     | `src/app/globals.css`                                                   |
| Catalogue                                         | `src/data/`                                                             |
| Cart and wishlist (saved in the browser)          | `src/store/`                                                            |
| Mascot model, poses and scroll guide              | `src/components/mascot/`                                                |
| 3D cake studio                                    | `src/components/cake/`                                                  |
| WhatsApp message and form checks                  | `src/lib/`                                                              |
| Scheduled delivery, midnight slot, calendar files | `src/components/checkout/`, `src/lib/ics.ts`, `src/lib/config.ts`       |
| Birthday reminders                                | `src/components/birthdays/`, `src/store/birthdays.ts`                   |
| Utsav Points and tiers                            | `src/lib/loyalty.ts`, `src/store/loyalty.ts`, `src/components/rewards/` |
| Product artwork generator                         | `scripts/` (`npm run art`, needs Python Playwright)                     |

## Scheduled delivery and Utsav Points

All rules live in `src/lib/config.ts` (slots, midnight fee, how far ahead to book, points rate, bonuses, tiers) and are repeated on the Help page from the same values.

- Customers can schedule up to 90 days ahead, mark an order as a gift (recipient, card message, no-calls surprise note) and book a midnight slot from 2 days ahead.
- Saved birthdays give a countdown, a yearly calendar reminder (.ics) and a pre-filled gift checkout.
- Points: 1 per ₹20, 50 welcome bonus, 25 gift bonus, 1 point = ₹1 at checkout (min 50, up to 20% of the cart). Silver 300+ earns 1.25x, Gold 800+ earns 1.5x with free delivery.

## Limits

- There is no server, database or online payment. Orders and newsletter sign-ups are sent by the customer over WhatsApp.
- Stock levels are fixed values in the catalogue and do not decrease after an order.
- Points, saved birthdays and scheduled slots live in the customer's browser and the WhatsApp message. Points can be edited by anyone who knows how, so check the balance and order ID when you confirm. A server is needed for tamper-proof points and slot capacity.
- Prices are calculated in the browser, so confirm each total before accepting an order.
