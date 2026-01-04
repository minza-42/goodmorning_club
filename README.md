# Good Morning Club - Breakfast & Coffee

This is a front-end web project for a fictional breakfast cafe called "Good Morning Club". The project focus was to build a semantic, accessible, and responsive website using SCSS and modern CSS techniques.

## 🚀 Final Result

![Final Design](image.png)
![alt text](image-2.png)
![alt text](image-3.png)
_Replace the path above with a screenshot of your finished website._

## 📋 Features & Requirements

### 💎 SCSS (Advanced Requirement)

The project is built using SCSS to meet the higher grade requirements. It utilizes:

- **Variables** for consistent colors and typography.
- **Nesting** for cleaner and more maintainable code.
- **Media Queries** for a fully responsive design.

### ⌨️ Interactive Form (Floating Labels)

The contact form features a custom CSS animation. When a user clicks an input field, the `<label>` animates to a position above the field and decreases in size.

- **Technique:** Used the `:focus` and `:not(:placeholder-shown)` pseudo-classes combined with the adjacent sibling selector (`+`).

### ♿ Accessibility & Semantics

- **Semantic HTML:** Used tags like `<header>`, `<main>`, `<section>`, and `<footer>` to ensure a clear document structure.
- **Forms:** All inputs are correctly mapped to `<label>` tags using `id` and `for` attributes.
- **Custom UI:** Radio buttons are styled without losing keyboard accessibility.

## 📊 Lighthouse Report

Below is the performance and accessibility report generated via Google Lighthouse.

![Lighthouse Report](image-1.png)
_Replace the path above with a screenshot of your Lighthouse report._

## 🛠️ Tech Stack

- HTML5
- SCSS (Sass)
- Webpack (for bundling and SCSS compilation)
