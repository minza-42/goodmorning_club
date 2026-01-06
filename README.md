# Good Morning Club - Breakfast & Coffee

This is a front-end web project for a fictional breakfast cafe called "Good Morning Club". The primary objective was to translate a high-fidelity desktop design into a functional, semantic, and responsive website while strictly adhering to provided design specifications.

## 🚀 Final Result

![Final Design](image.png)
![Contact animation](image-1.png)
![Overlay Menu](image-2.png)

_Note: Screenshots above represent the final desktop on a 2560x 1440 screen._

## 📋 Features & Requirements

### 💎 SCSS (Advanced Grade Criteria)

The project utilizes advanced SCSS features to manage a complex design system:

- **Variables:** Centralized management of the brand color palette ($blue, $pink, $yellow, $brown).
- **Nesting & Parent Selectors:** Used for efficient targeting of pseudo-elements and state changes, such as form input focus states.
- **Media Query Nesting:** Keeping responsive logic directly within component blocks for better maintainability.
- **Code Organization & Maintainability:** SCSS structure and nesting help keep styles DRY, organized, and easy to update for future design changes.

### 📐 Layout Strategy, Grid & UI Fixes

#### 1. Structural Architecture (CSS Grid)

The layout is built on a robust CSS Grid system using `grid-template-areas` to define the high-level skeleton of the page.

```scss
.main-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-areas:
    "sips grub news"
    "sips grub contact";
  column-gap: 1rem;
}
```

#### 2. Hybrid Approach: Grid & Flexbox

While the main architecture uses Grid, I pivoted to a hybrid approach using Flexbox within sub-containers. This provided superior control over dynamic content alignment, ensuring prices and titles aligned perfekt enligt designen.

#### 3. Zero-Gap Challenge & UI Fix

A specific challenge appeared in the **Sips** and **Grubs** sections: To maintain the exact design lines, `gap: 0rem` was used on `.sips-wrapper` and `.grub-wrapper`. However, this caused the section headers (`h3`) to sometimes overlap the decorative vertical lines (placed at `left: 50%` with `position: absolute` on pseudo-elements).

**Solution:** Instead of increasing the grid gap, internal padding was added to the headers in the first and last columns. This created a "visual safety zone" without breaking the grid structure:

```scss
.sips-column:first-child h3,
.grub-wrapper > div:first-child h3 {
  padding-right: 1.5rem;
}

.sips-column:last-child h3,
.grub-wrapper > div:last-child h3 {
  padding-left: 1rem;
}
```

This prevented overlap and kept the design pixel-perfect.

### ⌨️ Interactive Form (Floating Labels)

A core requirement was the "Floating Label" animation in the contact section:

- **Interaction:** When a user focuses on a field, the <label> transitions from a placeholder to a header above the input.
- **Technique:** Achieved using `:focus` and `:not(:placeholder-shown)` pseudo-classes combined with the adjacent sibling selector (`+`).

### 📱 Responsive Design – Reflection & Current State

I have made the site as responsive as possible at this stage, but I am not fully satisfied with the mobile layout yet.

- **Mobile view (375 × 667):** The layout looks unbalanced and visually awkward on smaller screens. The overlay menu does not fully cover the screen, which affects both usability and overall appearance.
- **Tablet and larger screens (768 × 1024 and up):** The design works noticeably better on larger viewports. The layout feels more stable, and the overlay menu behaves as expected, covering the screen correctly and improving the user experience.

This highlights areas for further improvement, especially regarding mobile-specific layout adjustments and full-screen menu behavior.

![Responsive Design](image-3.png)
![Responsive Design](image-4.png)

### ♿ Accessibility & Semantics

- **Semantic Tags:** Used `<header>`, `<main>`, `<section>`, and `<footer>` for a logical document flow.
- **A11y Mapping:** Every input is strictly linked to its corresponding `<label>` via `id` and `for` attributes.
- **Custom UI:** Accessible custom radio buttons were styled using a "hidden-input" technique to maintain keyboard navigability.

## 📊 Lighthouse Report

The project was audited using Google Lighthouse to ensure high quality across all core web vitals.

- **Performance:** 93
- **Accessibility:** 96
- **Best Practices:** 96
- **SEO:** 92
  ![Lighthouse Report](image-5.png)

## 🛠️ Tech Stack

- **HTML5:** Semantic structure.
- **SCSS (Sass):** Advanced styling logic.
- **Webpack:** Bundling, SCSS compilation, and local development server.
- **JavaScript** Handles interactive features such as the responsive overlay menu, floating label animation in the contact form, and form validation to ensure a category is selected before submission.
- **Node.js & npm:** Build tools and dependency management.
- **Sass Loader / CSS Loader:** SCSS and CSS processing in Webpack.
- **VS Code:** Development environment

## ⚙️ Development

1. **Install dependencies:** `npm install`
2. **Run development server:** `npm start`
3. **Build for production:** `npm run build`
