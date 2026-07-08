# The Green Bean — Website

A production-quality, multi-page website for a coffee shop, built with React, Vite, and Tailwind CSS v4.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the production build locally
npm run lint      # run the linter
```

## Project structure

```
src/
├── main.jsx                  Entry point, router setup
├── App.jsx                   Root layout, routes, scroll-restore, 404
├── index.css                 Design tokens (CSS variables), global styles
├── data/
│   └── content.js            All site copy: nav, menu, testimonials, FAQ, hours
├── lib/
│   └── validators.js         Form validation helpers
├── hooks/
│   ├── useScrollReveal.js    IntersectionObserver-based scroll animation
│   └── useNewsletterForm.js  Newsletter form state
├── components/
│   ├── ui/                    Reusable primitives: Button, Icon, Logo,
│   │                          SectionHeading, Reveal
│   ├── layout/                 Navbar, Footer
│   └── sections/               Hero, Features, Stats, Testimonials,
│                                FAQAccordion, Newsletter, ContactForm
└── pages/
    ├── Home.jsx
    ├── Menu.jsx
    ├── About.jsx
    └── Contact.jsx
```

## Design notes

- **Palette**: cream base (#FBF7F2), deep coffee brown (#4A3427), caramel
  accent (#B08159), latte section tone (#EFE4D3), muted forest green
  (#5C6B4C — the "green" in Green Bean), espresso for footer/dark sections
  (#2A1F18). All defined as CSS variables via Tailwind v4's `@theme` block
  in `src/index.css`.
- **Type**: Fraunces (display/headings) paired with Inter (body/UI).
- **Signature motion detail**: three small "steam" wisps rise from the bean
  icon in the logo and above the hero photo — a deliberate, on-brand touch
  used sparingly rather than generic scroll-fade effects everywhere.
- **Scroll reveals** use IntersectionObserver (not scroll-event listeners)
  for performance, and are disabled entirely for users with
  `prefers-reduced-motion: reduce`.

## Accessibility

- Semantic landmarks (header, nav, main, footer), skip-to-content link.
- Visible focus states via `:focus-visible` on all interactive elements.
- Form fields have associated labels, `aria-invalid`, and `aria-describedby`
  error messaging; errors are announced via `role="alert"`.
- FAQ accordion and menu tabs use proper `aria-expanded` / `aria-selected` /
  `aria-controls` relationships.
- Color contrast checked against WCAG AA for body text and buttons.

## SEO

- Per-page `<title>` updates on route change.
- Meta description, Open Graph, and Twitter card tags in `index.html`.
- JSON-LD `CafeOrCoffeeShop` structured data for local SEO.
- Semantic heading hierarchy (single h1 per page).

## Notes for deployment

- The contact form and newsletter form currently simulate a network
  request (setTimeout). Wire `ContactForm.jsx` and `useNewsletterForm.js`
  up to a real backend or form service (e.g. Formspree, Resend, Mailchimp)
  before going live.
- The Contact page map is a plain Google Maps iframe embed (no API key
  required) — replace the query in the src URL with the real address
  once confirmed.
- Hero/About images are placeholder stock photography from Unsplash;
  swap in real photos of the shop, drinks, and team before launch.
- Update the `business` object in `src/data/content.js` with the real
  phone number, email, and address before deployment.
