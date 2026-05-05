# The Collabo Conference — Website

Official website for **The Collabo Conference 2026**, Africa's premier real estate and investment conference.

**May 30 – June 1, 2026 · Abuja, Nigeria**

---

## Tech Stack

- **React 18** + **Vite 5**
- **Tailwind CSS 3**
- **React Router v6**

---

## Getting Started

### 1. Unzip and navigate into the project

```bash
unzip collabo-conference.zip
cd collabo-conference
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the dev server

```bash
npm run dev
```

The site will be live at **http://localhost:5173**

---

## Build for Production

```bash
npm run build
```

Output goes to the `/dist` folder. You can preview the production build with:

```bash
npm run preview
```

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx         # Fixed top navigation with mobile hamburger
│   ├── Hero.jsx           # Full-screen landing section
│   ├── About.jsx          # About + stats bar
│   ├── Speakers.jsx       # Speaker card grid
│   ├── Agenda.jsx         # Day-by-day tabbed schedule
│   ├── Sponsors.jsx       # Tiered sponsors + CTA
│   ├── Register.jsx       # Registration form with validation
│   ├── FAQ.jsx            # Accordion FAQ
│   ├── Contact.jsx        # Contact info + form
│   ├── Footer.jsx         # Footer with nav + socials
│   └── ScrollToTop.jsx    # Floating scroll-to-top button
├── pages/
│   ├── Home.jsx           # Main single-page layout
│   └── NotFound.jsx       # 404 page
├── hooks/
│   └── useReveal.js       # Scroll-reveal IntersectionObserver hook
├── App.jsx
├── main.jsx
└── index.css
```

---

## Customisation Checklist

Before going live, update the following:

- [ ] Replace all placeholder speaker names, photos, and bios
- [ ] Replace sponsor logos (update `src` URLs in `Sponsors.jsx`)
- [ ] Update venue details in `Contact.jsx` and `Hero.jsx`
- [ ] Connect registration form to your backend or a form service (e.g. Formspree, Supabase)
- [ ] Add real payment gateway (Paystack, Flutterwave, Stripe)
- [ ] Update email addresses (`hello@thecollaborconf.com`, `sponsors@thecollaborconf.com`)
- [ ] Update phone number
- [ ] Add real social media links in `Navbar.jsx`, `Contact.jsx`, and `Footer.jsx`
- [ ] Set your real domain in `og:url` inside `index.html`
- [ ] Replace the OG image URL with a real social preview image
- [ ] Update ticket prices in `Register.jsx`

---

## Fonts Used

- **Cormorant Garamond** (display/headings) — loaded from Google Fonts
- **DM Sans** (body/UI) — loaded from Google Fonts

---

## Deployment

This is a standard Vite SPA. Deploy to:

- **Vercel** — connect repo, zero config needed
- **Netlify** — drag and drop the `/dist` folder or connect repo
- **Render** — static site deployment

> For React Router to work on Netlify/Vercel, add a redirect rule: all routes → `index.html`

**Netlify** (`public/_redirects`):
```
/* /index.html 200
```

**Vercel** (`vercel.json`):
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

---

© 2026 The Collabo Conference. Built for the serious few.
