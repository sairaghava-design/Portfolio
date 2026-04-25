# Portfolio — Refactored Structure

```
src/
├── App.jsx                      # Slim composition root
├── index.css                    # (existing — unchanged)
│
├── data/                        # Pure data (no JSX)
│   ├── jobs.js                  # Work experience entries
│   ├── skills.js                # Skill icon map, orbit groups, marquee list
│   ├── projects.js              # Featured project, side projects, process steps
│   └── testimonials.js          # Testimonial entries
│
└── components/
    ├── effects/                 # Reusable visual effects
    │   ├── FloatingParticles.jsx
    │   ├── GlitchText.jsx
    │   └── AnimatedCounter.jsx
    │
    ├── layout/                  # Persistent chrome
    │   ├── Navbar.jsx
    │   └── SideBar.jsx
    │
    └── sections/                # One file per page section
        ├── Hero.jsx
        ├── Experience.jsx
        ├── Process.jsx
        ├── TechStack.jsx
        ├── SkillsMarquee.jsx
        ├── CreativeLab.jsx
        ├── ModuleCard.jsx       # Helper used by CreativeLab
        ├── Projects.jsx
        ├── Testimonials.jsx
        └── Contact.jsx
```

## What changed

- **No behavioral changes.** Visual output and animations are identical.
- **Data extracted from components.** `jobs`, `testimonials`, project lists, process steps, and skill groups now live in `/data` so editing content never requires touching JSX.
- **Effects isolated.** `GlitchText`, `AnimatedCounter`, and `FloatingParticles` are standalone — drop them into any other component.
- **One section, one file.** Each scroll-target section is its own module, making it easy to reorder, lazy-load, or delete sections.
- **Dead code removed.** The unused `mouse` state, `stackIcons` array, `skillDetails` const, and commented-out blocks from the original were dropped.
- **Imports trimmed.** Each file imports only what it actually uses from `lucide-react` and `motion/react`.

## Drop-in usage

Replace your existing `src/App.jsx` with this folder. `index.css` and `main.jsx` stay as-is — the entry point still imports `./App` and `./index.css`.

## Suggested next steps

- Move profile image (`Grad.jpeg`) to `src/assets/` and import it directly instead of using a relative `../assets/` URL — Vite/CRA both handle this better than path strings.
- Replace placeholder URLs (`https://resume.example.com`, `https://neural-canvas.example.com`) with real ones, or pull them into a `data/links.js` config file.
- If TechStack starts feeling heavy, consider lazy-loading it with `React.lazy` since it's below the fold.
