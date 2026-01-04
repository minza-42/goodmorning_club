# Good Morning Club - Breakfast & Coffee

This is a front-end web project for a fictional breakfast cafe called "Good Morning Club". The primary objective was to translate a high-fidelity desktop design into a functional, semantic, and responsive website while strictly adhering to the provided design specifications.

## 🚀 Final Result

![Final Design](image.png)
![Mobile View](image-2.png)
![Form Details](image-3.png)
_Note: Screenshots above represent the final desktop and mobile implementation._

## 📋 Features & Requirements

### 💎 SCSS (Advanced Grade Criteria)

To meet the higher grade requirements (VG), the project was developed using SCSS. This allowed for a more modular and professional workflow:

- **Variables:** Centralized management of brand colors (e.g., `$blue: #2B6EDA`, `$form-blue: #8EA8DB`) and typography.
- **Nesting:** Organized CSS rules that mirror the HTML hierarchy, improving maintainability.
- **Advanced Selectors:** Using complex sibling selectors to trigger state-based animations for the form.

### 📐 CSS Grid Implementation & Challenges

Working with **CSS Grid** was one of the most technical and time-consuming parts of this project. Translating a complex visual design into a rigid grid system presented several challenges:

- **The "Sips" Section:** Getting the grid layout perfect in the Sips section was particularly difficult. While the current implementation isn't a 100% match to the pixel-perfect design, it represents my best effort to balance the visual elements with a functional code structure.
- **The Layout Grid:** Other parts of the grid were also challenging but managed to get much closer to the final design, mimicking the desktop layout's balance between columns and spacing.
- **Reflection:** This experience taught me that CSS Grid is extremely powerful but requires significant trial and error to align with custom, non-standard designs.

### ⌨️ Interactive Form (Floating Labels)

A core technical requirement was the "Floating Label" animation:

- **Interaction:** When a user focuses on a field or enters text, the `<label>` smoothly transitions from a placeholder position to a smaller header above the input.
- **Technique:** Achieved using `:focus` and `:not(:placeholder-shown)` pseudo-classes combined with the adjacent sibling selector (`+`).

### 📱 Responsive Design & Reflection

Translating the desktop-only design into a fluid layout required manual improvisation for smaller screens.

- **Large Screens & Tablets:** The layout performs well on desktops and larger tablets like **iPads**. On these platforms, the two-column grid has enough space to breathe, and the design remains very close to the original sketch.

  <img src="image-4.png" alt="iPad Tablet View" width="500">

- **Mobile Challenges:** Scaling down to small mobile devices was difficult. While I implemented a single-column stack using **Media Queries**, the narrow width of mobile screens presented challenges regarding padding and spacing.
- **Lessons Learned:** This project highlighted the difficulty of "improvising" a mobile version when only a desktop design is provided. If I were to redo the project, I would focus more on a **Mobile-First** approach.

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
