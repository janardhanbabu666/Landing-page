# Unbundl Assignment – Responsive Landing Page

This project is a fully responsive landing page built from a real Figma design using **HTML, CSS, and Vanilla JavaScript only**.  
No frameworks, libraries, or UI kits were used — strictly as required in the assignment brief.

The page includes **6 sections** selected from the provided Figma file:

1. Navigation Bar (with mobile hamburger menu)
2. Hero Section
3. Features Section
4. About / How It Works Section
5. Testimonials Section
6. Footer Section

---

## 🚀 Live Demo (Mandatory)
👉 **Live URL:** https://yourusername.github.io/your-repo-name/  
(Replace this with your GitHub Pages / Vercel / Netlify link after deployment.)

---

## 📁 GitHub Repository (Mandatory)
👉 **Repository Link:** https://github.com/yourusername/your-repo-name  
(Replace with your actual repo link.)

---

## 🖼 Screenshots (Recommended)
Add at least 2–3 screenshots from your deployed website here.

Example:

### Desktop Preview
![Desktop Screenshot](screenshots/desktop.png)

### Mobile Preview
![Mobile Screenshot](screenshots/mobile.png)

---

## 📌 About the Project

This landing page was implemented by closely inspecting the Figma design and converting it into clean, semantic, responsive code.

All images/assets used in the website were exported directly from Figma as PNG/SVG (@2x) and placed inside the `images/` directory.

The design supports:
- Mobile
- Tablet
- Desktop  
Breakpoints are handled via CSS media queries.

---

## 🛠 Technologies Used

- **HTML5** – semantic structure  
- **CSS3** – responsive layout, grid, flexbox, custom properties  
- **Vanilla JavaScript** – mobile navigation toggle, smooth scrolling, testimonial slider  
- **Git & GitHub** – version control + deployment  
- **Figma** – design inspection & asset export  

---

## 📂 Project Structure  

my-landing-page/
├── index.html
├── css/
│ └── style.css
├── js/
│ └── script.js
├── images/
│ └── (all exported Figma images)
├── favicon.ico
└── README.md


---

## ⚙️ Features Implemented

### ✔ Responsive Navigation  
- Hamburger menu on mobile  
- Accessible (`aria-expanded`)  
- Smooth fade/slide animation  

### ✔ Hero Section  
- Headline  
- Subtext  
- CTA buttons  
- Hero illustration  

### ✔ Features Grid  
- Three feature cards  
- Figma-matched spacing & layout  

### ✔ About / How It Works  
- Step-by-step list  
- Supporting illustration  

### ✔ Testimonials Slider  
- Auto-slide every 6s  
- Manual next/prev buttons  

### ✔ Footer  
- Links  
- Copyright  
- Branding  

---

## 📱 Responsiveness

Tested on:
- iPhone (Safari / Chrome)
- iPad
- Android phones
- Desktop (Chrome DevTools)

Breakpoints used:
- **Mobile:** default  
- **Tablet:** ≥720px  
- **Desktop:** ≥1024px  

---

## 🔧 How to Run Locally

### Option 1 — VS Code Live Server (Recommended)
1. Install VS Code extension: **Live Server**  
2. Right-click `index.html` → **Open with Live Server**  

### Option 2 — Node.js
```bash
npx http-server .
