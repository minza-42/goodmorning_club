# Good Morning Club - Breakfast & Coffee

This is a front-end web project for a fictional breakfast cafe called "Good Morning Club". The primary objective was to translate a high-fidelity desktop design into a functional, semantic, and responsive website while strictly adhering to provided design specifications.

## 🚀 Final Result

![Final Design](image-5.png)
![Final Design-2](image-6.png)
![Overlay Menu](image-7.png)

_Note: Screenshots above represent the final desktop and mobile implementation._

## 📋 Features & Requirements

# 💎 SCSS (Advanced Grade Criteria)

The project utilizes advanced SCSS features to manage a complex design system:

- **Variables:** Centralized management of the brand color palette ($blue, $pink, $yellow, $brown).
- **Nesting & Parent Selectors:** Used for efficient targeting of pseudo-elements and state changes, such as form input focus states.
- **Media Query Nesting:** Keeping responsive logic directly within component blocks for better maintainability.

### 📐 Layout Strategy & Evolution

Finding the optimal structural balance for the menu sections was one of the most significant challenges in this project:

- **The Grid Challenge:** I initially found building the entire menu structure using only CSS Grid to be quite difficult. My goal was to find the most correct and efficient structure, which led to several iterations.
- **From Grid to Flexbox:** After technical discussions with peers and evaluating the content flow, I pivoted to a hybrid approach. While the high-level architecture remains on a **CSS Grid**, I utilized **Flexbox** within certain sub-containers to better manage dynamic content alignment and ensure the final implementation mirrored the high-fidelity design as closely as possible.
- **The Zero-Gap Challenge:** A specific technical hurdle was maintaining a `gap: 0rem` on wrappers while using absolute-positioned dividers. To prevent text from touching these vertical lines, I implemented internal padding as a "safety zone," ensuring a clean visual result that honors the original design specifications.

### ⌨️ Interactive Form (Floating Labels)

A core technical requirement was the "Floating Label" animation in the contact section:

- **Interaction:** When a user focuses on a field or enters text, the `<label>` smoothly transitions from a placeholder position to a smaller header above the input.
- **Technique:** Achieved using `:focus` and `:not(:placeholder-shown)` pseudo-classes combined with the adjacent sibling selector (`+`).

### 📱 Responsive Design & Reflection

The site transitions from a complex three-column desktop grid to a single-column mobile layout:

- **Breakpoint Logic:** At 900px, the grid stacks and vertical decorative lines are removed (`display: none`) to ensure readability on narrow screens.
- **Mobile Navigation:** A full-screen overlay menu uses `height: 100dvh` (Dynamic Viewport Height) to ensure the yellow background covers the entire screen properly on mobile browsers.

### ♿ Accessibility & Semantics

- **Semantic Tags:** Used `<header>`, `<main>`, `<section>`, and `<footer>` for a logical document flow.
- **A11y Mapping:** Every input is strictly linked to its corresponding `<label>` via `id` and `for` attributes.
- **Custom UI:** Accessible custom radio buttons were styled using a "hidden-input" technique to maintain keyboard navigability.

## 📊 Lighthouse Report

The project was audited using Google Lighthouse to ensure high quality across all core web vitals.

- **Performance:** 92
- **Accessibility:** 96
- **Best Practices:** 96
- **SEO:** 92
  ![Lighthouse screenshot](image-4.png)

## 🛠️ Tech Stack

- **HTML5:** Semantic structure.
- **SCSS (Sass):** Advanced styling logic.
- **Webpack:** Bundling, SCSS compilation, and local development server.

## ⚙️ Development

1. **Install dependencies:** `npm install`
2. **Run development server:** `npm start`
3. **Build for production:** `npm run build`
