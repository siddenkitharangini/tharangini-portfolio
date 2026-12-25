# Tharangini Siddenki — Premium Developer Portfolio

A fully light-themed, responsive portfolio built with React, Vite, React Three Fiber, Drei, and modern CSS.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

Deploy to Vercel as a Vite project (build command `npm run build`, output directory `dist`).

## Configure before launch

1. **Contact form:** Create a free [Formspree](https://formspree.io/) form, then create `.env` with `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID`. The frontend sends validated JSON requests to that endpoint and displays server-dependent success/failure states. Without a configured endpoint, it explicitly tells visitors that message delivery is unavailable (it never fakes a submission).
2. **Resume:** The supplied PDF is included at `public/resume.pdf` and linked by the download button. It contains personal contact details; confirm consent before public deployment.
3. **Email and LinkedIn:** Taken directly from the supplied resume.
4. **Project previews:** `public/previews/*.svg` are original illustrative project mockups, **not captured screenshots**. Replace with real screenshots as desired, preserving image references in `src/data.js`.

## Project links

All five project source and live URLs are preserved exactly as supplied. They open in new tabs with `noopener noreferrer`.

## Performance and accessibility

- Respects `prefers-reduced-motion` and shows a CSS sculpture when WebGL or motion is not available.
- Scroll reveal animation uses IntersectionObserver and unobserves seen elements.
- Responsive mobile nav, keyboard focus styles, a skip link, accessible form labels, and clear form status messaging.
- Lazy-loaded project previews and light-theme-only styling.

## Notes

The contact form still requires a configured third-party delivery endpoint.
