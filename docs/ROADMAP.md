# Daisy Gutenberg Project Roadmap

## Current Progress Overview
* **Phase 1 (Foundations & Build Setup):** Completed (PostCSS, Tailwind v4, DaisyUI v5 with `dg-` prefix, Preflight isolation, `webpack.config.js` path aliases).
* **Phase 2 (Design System Layer & First Block):** Completed (universal design tokens, shared Inspector Controls `ColorControl`, `SizeControl`, `VariantControl`, Button block with static class maps).
* **Phase 2.5 (Admin Settings & Built-in Themes):** Completed (native WordPress `.form-table` admin settings page, flat numerical theme dictionary, dark mode settings schema).

---

## Active Roadmap

| Milestone | Target Feature | Deliverables & Scope | Status |
| :--- | :--- | :--- | :--- |
| **Milestone 2.1** | **Gutenberg Canvas Theme Sync** | Bulletproof 3-layer `data-theme` synchronization inside `iframe[name="editor-canvas"]` and fallback `.editor-styles-wrapper`. | **Active (Next)** |
| **Milestone 2.2** | **Custom Theme ("Paste DaisyUI CSS")** | Admin textarea in Settings to paste `@plugin "daisyui/theme" { ... }`, safe PHP parser/sanitizer, and dynamic `<style id="daisy-custom-theme">` injection. | **Queued** |
| **Milestone 3** | **Leaf / Atomic Blocks** | Implement atomic blocks using shared controls: `badge`, `alert` (status colors + layout), and `divider` (orientations). | **Queued** |
| **Milestone 4** | **Compound Container Blocks** | `card` (with child sub-blocks `card-body` & `card-actions`), `hero`, and `collapse`/accordion. | **Planned** |
| **Milestone 5** | **Custom Theme (Visual Color Pickers POC)** | Native `wp-color-picker` integration in settings for admins to tweak brand colors without code. | **Planned** |

---

## Deferred Features (To Return to Later)

### 🌙 Frontend Dark Mode Runtime & Visitor Switcher
* **Zero-FOUC Head Script:** Early `<head>` blocking script on frontend checking `localStorage` and `prefers-color-scheme: dark`.
* **Visitor Switcher Component:** `[daisy_theme_toggle]` shortcode / block wrapping DaisyUI's `.dg-theme-controller` checkbox with Sun ☀️ / Moon 🌙 swap icons.
* **Client Synchronization:** Instant theme switching without page reload, syncing state to `localStorage`.
