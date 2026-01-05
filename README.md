# Good Morning Club - Breakfast & Coffee

This is a front-end web project for a fictional breakfast cafe called "Good Morning Club". The primary objective was to translate a high-fidelity desktop design into a functional, semantic, and responsive website while strictly adhering to the provided design specifications.

## 🚀 Final Result

![Final Design](image.png)
![Final Design-2](image-2.png)

_Note: Screenshots above represent the final desktop and mobile implementation._

## 📋 Features & Requirements

### 💎 SCSS (Advanced Grade Criteria)

### 📐 CSS Grid Implementation & Challenges

### ⌨️ Interactive Form (Floating Labels)

A core technical requirement was the "Floating Label" animation:

- **Interaction:** When a user focuses on a field or enters text, the `<label>` smoothly transitions from a placeholder position to a smaller header above the input.
- **Technique:** Achieved using `:focus` and `:not(:placeholder-shown)` pseudo-classes combined with the adjacent sibling selector (`+`).

### 📱 Responsive Design & Reflection

### ♿ Accessibility & Semantics

- **Semantic Tags:** Used `<header>`, `<main>`, `<section>`, and `<footer>` for a logical document flow.
- **A11y Mapping:** Every input is strictly linked to its corresponding `<label>` via `id` and `for` attributes.
- **Accessible Custom UI:** Custom radio buttons were styled using a "hidden-input" technique to maintain keyboard navigability.

## 📊 Lighthouse Report

The project was audited using Google Lighthouse to ensure quality across Performance, Accessibility, and Best Practices.

![Lighthouse Report](image-1.png)

## 🛠️ Tech Stack

- **HTML5:** Semantic structure.
- **SCSS (Sass):** Advanced styling logic.
- **Webpack:** Bundling, SCSS compilation, and local development server.

## ⚙️ Development

1. **Install dependencies:** `npm install`
2. **Run development server:** `npm start`
3. **Build for production:** `npm run build`
