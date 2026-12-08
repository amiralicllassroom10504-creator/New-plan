# NEURA — New Era visual refinement

This pass keeps the existing page content, anchors, RSS feed, search, filters, saved-article behavior, newsletter message behavior, navigation and day/night theme logic. It refines the visual layer toward the supplied New Era reference: near-black cinematic hero, blue/violet/red filament halo, restrained glow, glass-like cards and capsule controls.

## Files
- `index.html` — existing page structure
- `styles.css` — existing styles plus appended New Era visual overrides and decorative gait styling
- `main.js` — existing interactions retained; the decorative theme-switch gait duration is synchronized with its CSS cycle

## Run locally
Open `index.html` through a local static server for best results.

## Important limitations
The supplied site source uses a tiny stick-figure icon inside the theme switch. This pass improves its visible gait cycle, but it does not create a full-size character walking across a scene and entering a separate well. That larger narrative animation needs additional scene markup/artwork and a coordinated theme transition. Browser-level interaction tests were not available in this run; syntax and package checks are reported separately.
