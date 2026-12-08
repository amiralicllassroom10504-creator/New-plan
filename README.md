# NEURA — New Era visual redesign

This update applies a New Era-inspired visual layer to the existing NEURA site while retaining its current page sections, links, feed/search/filter behavior, newsletter form, navigation, and day/night theme mechanism.

## Visual updates
- Cinematic near-black hero with a layered blue, violet, and red-orange energy ring.
- Soft filament-like glow, rotating energy field, and restrained glass surfaces.
- Capsule-shaped calls to action and polished card treatments.
- An articulated miniature walker in the day/night switch, with alternating arms and legs, a small body-weight shift, and coordinated well animation.
- The night theme now activates after the walker's arrival at the well; the return sequence remains coordinated with the existing theme transition.

## Run locally
Open `index.html` in a browser, or serve this folder with any static HTTP server. The page uses its existing external font and news-feed connections, so those network-dependent elements need an internet connection.

## Files
- `index.html` — existing page structure; the theme-switch character is now an articulated inline SVG.
- `styles.css` — existing styles plus isolated New Era visual overrides and walker motion.
- `main.js` — existing application behavior retained; only the night-theme activation delay was aligned with the walker's arrival animation.

## Verification
Static HTML parsing and `node --check main.js` passed. A headless browser run was attempted but the execution environment blocked local browser navigation, so live visual rendering, real news/API responses, and end-to-end interaction testing could not be confirmed here. Please test the theme switch and feed once opened in your browser.
