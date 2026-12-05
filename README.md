# NEON — Interactive Scroll Experience

A responsive, scroll-driven 3D landing page built with Three.js, GSAP and ScrollTrigger.

## Run locally
Because this project uses JavaScript modules, serve it through a local web server (do not open `index.html` directly).

For example, with Python installed:
```bash
python -m http.server 8000
```
Then open http://localhost:8000

## Publish with GitHub Pages
1. Create a new repository on GitHub (for example `neon-scroll-experience`).
2. Upload `index.html`, `style.css`, `main.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch **main** and folder **/(root)**, then Save.
6. Wait for GitHub Pages to publish. Your site URL will appear in the Pages section.

## Customize
- Change headings and copy in `index.html`.
- Change colors, typography and layout in `style.css`.
- Edit the 3D object, lights, particles and scroll animation in `main.js`.

The project loads Three.js and GSAP from public CDNs, so visitors need an internet connection.
