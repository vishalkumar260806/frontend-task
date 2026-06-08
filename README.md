# ENH Consulting — Front Page Clone

A pixel-faithful, responsive clone of the [enh.consulting](https://enh.consulting/) home page,
built with **React 18 + Vite + Tailwind CSS v3**. Created as the frontend task for ENH Consulting
(see `frontend-Task-Sheet.pdf`).

## Tech Stack
- **React 18** + **Vite 5**
- **Tailwind CSS v3** (custom ENH theme in `tailwind.config.js`)
- **lucide-react** for icons
- Fonts: DM Sans, Playfair Display, JetBrains Mono (matching the source site)

## Local Setup
```bash
npm install
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Project Structure
```
src/
├── main.jsx                 # React root
├── App.jsx                  # renders Home
├── index.css                # Tailwind + fonts + shared component classes
├── data/content.js          # all page copy / data (cloned from the live site)
├── pages/Home.jsx           # composes every section in order
└── components/
    ├── global/  Navbar.jsx, Footer.jsx
    └── home/    Hero, Marquee, Stats, About, Services, StrategyCTA,
                 WhyChooseUs, Industries, Results, Testimonials, Blog, Contact
public/                      # images downloaded from the live site (logo, banners, photos)
```

## Sections (top → bottom)
Top contact strip → Navbar → Hero (Request-a-Quote form) → keyword Marquee →
Stats (animated count-up on scroll) → About → Services (3×2 grid) →
"Build a Winning Business Strategy" CTA → Why Choose Us → Industries We Serve →
Results → Testimonials carousel → News & Blog → Contact → Footer.

## Notes
- Brand colors and fonts are sampled directly from the production site.
- Hero / about / results / testimonial / industry images are bundled in `public/`.
- Blog thumbnails on the source site are auth-gated, so those cards use a branded gradient placeholder.
- Forms are front-end only (no submit handler). Wiring them to a backend (Node/Express,
  PHP, or Firebase) is the optional Phase 4 from the task sheet.
