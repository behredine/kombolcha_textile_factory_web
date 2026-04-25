# Kombolcha Textile Website (Refactored)

This project was fully refactored from a legacy WordPress export into a clean static architecture with separated concerns and reusable styling layers.

## Modern Structure

- `index.html`:
  - semantic and accessible page structure
  - no inline styles/scripts
  - all behavior and presentation loaded externally
- `assets/styles/`:
  - `tokens.css` for design system variables
  - `base.css` for reset and element defaults
  - `layout.css` for shared layout primitives
  - `components.css` for reusable UI components
  - `sections.css` for page-specific sections
- `assets/scripts/main.js`:
  - modular interaction logic (menu, slider, counters, reveal animation, scroll state)
- `assets/media/`:
  - curated image/video assets used by the new runtime
- `legacy/`:
  - archived export artifacts (`fonts` + data URI bundles) preserved for traceability

## Architecture Decisions

- CSS is split by concern to keep maintenance predictable and scalable.
- JavaScript is intentionally lightweight and framework-free for fast loading and easy onboarding.
- Animations are subtle and disabled automatically for users preferring reduced motion.
- The design system uses CSS variables so future visual changes happen in one place.

## Notes

- The old WordPress export directory `kombolchatextile.com/` remains in place temporarily because the directory is locked by another process.
- Its duplicate modern files were removed to avoid runtime confusion with the new root-level app.
