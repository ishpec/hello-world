# Nepal Gas Delivery

An installable web app for ordering LPG gas cylinders online and tracking delivery in real time. Built with Next.js, Tailwind CSS, and Prisma (SQLite).

## Features

- **Browse & order** — pick a cylinder size, fill in delivery details, place a cash-on-delivery order as a guest or a signed-in customer.
- **Live tracking** — every order gets a tracking code (e.g. `NG-AB12C`); anyone with the code can see a status timeline (Placed → Confirmed → Out for delivery → Delivered).
- **Customer accounts** — sign up with a phone number to save your address and view your order history under "My orders".
- **Admin dashboard** — staff can log in, see every order, and update its status; changes are reflected immediately on the customer's tracking page.
- **Installable PWA** — has a web app manifest so it can be added to a phone's home screen like a native app.

## Tech stack

- [Next.js](https://nextjs.org) (App Router, Server Actions, Turbopack)
- [Tailwind CSS](https://tailwindcss.com) for styling
- [Prisma](https://www.prisma.io) + SQLite for the database
- [jose](https://github.com/panva/jose) for signed session cookies, [bcryptjs](https://github.com/dcodeIO/bcrypt.js) for password hashing

## Getting started

```bash
npm install
cp .env.example .env        # then edit SESSION_SECRET for anything beyond local dev
npx prisma migrate deploy   # create the SQLite database and tables
npm run db:seed             # add sample products + a demo admin account
npm run dev
```

Visit http://localhost:3000.

**Demo admin login:** phone `9800000000`, password `admin123` (created by the seed script — change or remove this before deploying anywhere real).

## Useful scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` / `npm run start` | Production build & start |
| `npm run db:migrate` | Create/apply a Prisma migration during development |
| `npm run db:seed` | Seed sample products and the demo admin |
| `npm run db:studio` | Open Prisma Studio to browse the database |

## Project structure

```
src/
  app/
    page.tsx            # home page / product listing
    order/[productId]/  # order form
    track/               # tracking code entry + tracking detail page
    account/             # signed-in customer's order history
    admin/                # admin dashboard (order list + status updates)
    login/, signup/       # auth pages
    actions/              # server actions (auth, orders, admin)
  components/            # shared UI (header, status timeline, status select)
  lib/                    # prisma client, session/auth helpers
  proxy.ts                # route protection for /admin and /account
prisma/
  schema.prisma           # data model
  seed.ts                 # sample data
```

## Notes

- Orders can be placed without an account; if you're logged in, your name/phone/address are pre-filled and the order is linked to your account for the "My orders" page.
- The admin dashboard and account pages are protected by `src/proxy.ts` (Next.js's route-level guard) plus a second authorization check inside each server action, since the guard alone isn't a complete security boundary.
- This project uses a local SQLite file for simplicity. For a real deployment, swap in a hosted database and set `DATABASE_URL` accordingly (the Prisma schema would need `provider` updated to match).
