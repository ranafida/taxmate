# TaxMate.pk — Landing Page

Marketing landing page for **TaxMate.pk**, a Pakistan-based platform that handles
tax filing, registrations and licensing across every major regulator (FBR, SECP,
IPO Pakistan, Customs & WeBOC, Chamber of Commerce) — prepared by a legally
trained team and reviewed by a CA panel before submission.

## Stack

Static, dependency-free:

- `index.html` — semantic markup for every section
- `styles.css` — all styling, mobile-first responsive, dark-safe focus states
- `script.js` — vanilla JS for the header pill-on-scroll, mobile menu, auto-advancing
  process timeline, team carousel, and scroll-reveal animations
- `assets/` — optimized images and logo

No build step. Fonts load from Google Fonts (Figtree).

## Run locally

Just open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Sections

Header · Hero · Services · Why TaxMate.pk · How it works · Who we work with ·
Team · FAQs · Get-started CTA · Footer · Floating WhatsApp button

## Configuration

Contact details are inlined in the markup:

- WhatsApp: `https://wa.me/923264422264`
- Email: `taxmate63@gmail.com`

Update the `href`s in `index.html` to change them.

## Accessibility & performance

- Respects `prefers-reduced-motion`
- Keyboard-focusable controls with visible focus rings
- Optimized images (~800 KB total)
