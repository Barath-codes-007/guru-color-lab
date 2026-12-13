# Guru Color Lab — Website

A premium, bilingual (English / Tamil), fully responsive website for **Guru Color Lab**, a photography studio & printing lab in Vadakuthu, Tamil Nadu (est. 2020).

Built with **React + Vite + Tailwind CSS + Framer Motion + React Router**. No backend required — the contact/booking forms use [EmailJS](https://www.emailjs.com) for delivery, and every page is a static build.

**Design direction:** the site borrows its visual language from the film-lab itself — sprocket-hole strips framing sections, a scrolling filmstrip in the hero, frame-numbered eyebrows, and a warm gold "light-leak" glow — rather than a generic dark-and-gold template.

---

## 1. Getting started

```bash
npm install
npm run dev       # http://localhost:5173
```

Build for production:

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

Requires Node.js 18+.

---

## 2. Project structure

```
guru-color-lab/
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/        # Navbar, Footer, Hero, cards, lightbox, sliders, etc.
│   ├── context/            LanguageContext.jsx (i18n)
│   ├── data/                business.js — all business facts, services, pricing, gallery list
│   ├── i18n/                 translations.js — English + Tamil copy
│   ├── pages/                 one file per route
│   ├── styles/                 index.css — global styles, filmstrip/sprocket motifs
│   ├── utils/                   emailjs.js — email config
│   ├── App.jsx
│   └── main.jsx
├── index.html               # SEO meta, Open Graph, Twitter cards, structured data
├── tailwind.config.js       # brand color/type tokens
├── netlify.toml
├── render.yaml
└── .github/workflows/deploy.yml   # GitHub Pages
```

**To update any business fact (phone, address, hours, prices, services list), edit `src/data/business.js` — nothing else.**
**To update any wording, English or Tamil, edit `src/i18n/translations.js`.**

---

## 3. Before you launch — things to finish

### Replace the placeholder gallery photos
The Google Photos links you shared are share links, not direct image files, so they can't be embedded automatically — the gallery currently uses royalty-free Unsplash placeholders grouped by category (`src/data/business.js` → `galleryImages`). Replace each `src` with your own photos:

1. Add your images to `src/assets/gallery/` (create the folder).
2. Import them at the top of `src/data/business.js`, e.g. `import wedding1 from '../assets/gallery/wedding-1.jpg'`.
3. Swap the Unsplash URL for the imported variable in the `galleryImages` array.

### Add a social preview image
`index.html` references `/og-cover.jpg` (1200×630px) for link previews on WhatsApp/Facebook/Twitter. Drop a JPG at `public/og-cover.jpg`.

### Confirm opening hours & address
The map embed and structured data use the address resolved from your Google Maps link:
`23, Ashok Nagar, Vadakuthu, Tamil Nadu 607308`.
Opening hours are currently a placeholder (9 AM–9 PM Mon–Sat, 10 AM–8 PM Sun) in `src/data/business.js` — update `business.hours` and the `openingHoursSpecification` block in `index.html` to match your actual hours.

### Connecting the contact & booking forms
The forms use EmailJS so no backend is needed:

1. Create a free account at [emailjs.com](https://www.emailjs.com).
2. Add an Email Service (e.g. Gmail) and two templates — one for the contact form, one for booking — using fields `name`, `email`, `phone`, `message` (contact) and `name`, `phone`, `email`, `service`, `date`, `location`, `message` (booking).
3. Copy your Service ID, both Template IDs, and your Public Key into `src/utils/emailjs.js`.

Until configured, the forms will still show a success message locally but won't deliver an email — swap in your keys before launch.

### Tamil translations
Tamil copy in `src/i18n/translations.js` has been written for a natural, business-appropriate tone, but if you or a family member is a native speaker, it's worth a proofread pass before launch, especially the service names and legal copy in the privacy policy.

---

## 4. Deployment

### Netlify
Push to a Git repo, then "Add new site → Import from Git" on Netlify. `netlify.toml` is already configured (build command `npm run build`, publish directory `dist`, SPA redirect included). No extra settings needed.

### Render
Create a **Static Site** on Render and point it at your repo — `render.yaml` is included with the build command and SPA rewrite already set up.

### GitHub Pages
A workflow at `.github/workflows/deploy.yml` builds and deploys automatically on every push to `main`. In your repo, go to **Settings → Pages → Source** and select "GitHub Actions". Your site will publish to `https://<username>.github.io/<repo>/`.

If deploying to a GitHub Pages *project* page (not a custom domain), you may need to set `base: '/<repo-name>/'` in `vite.config.js`.

---

## 5. Performance & accessibility notes

- All images use `loading="lazy"`.
- Custom cursor and marquee/scroll animations are disabled automatically for users with `prefers-reduced-motion` set, and on touch devices.
- Every interactive element has a visible keyboard focus ring and an `aria-label` where its purpose isn't obvious from text.
- `robots.txt` and `sitemap.xml` are in `/public` — update the domain in both (and in `index.html`'s canonical/OG tags) once you have a live domain.

---

## 6. Tech stack

React 18 · Vite 5 · Tailwind CSS 3 · Framer Motion · React Router 6 · Lucide Icons · EmailJS

Built for Guru Color Lab, Vadakuthu — established 2020.

---

## 7. License

Original website source code is licensed under the MIT License — see [LICENSE](./LICENSE).

Client-owned branding/assets for Guru Color Lab, external Unsplash placeholder images, and third-party dependencies remain subject to their respective rights and licences; see [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md).
