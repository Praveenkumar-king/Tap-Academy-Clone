# 🎓 TAP Academy Clone

> A modern, responsive clone of the **TAP Academy** website built using HTML5, CSS3, and JavaScript (ES6). Features a glowing dark-theme design, canvas particle-trail cursor trackers, active scroll progress indicators, review card sliders, and custom coordinate locator map panels.

---

## 📌 Project Overview

This project recreates the frontend structure of the TAP Academy training platform for educational and portfolio demonstration. 

The project highlights:
* **Custom Cursor Particle Trail**: Programmatically overlays an HTML5 Canvas that releases glowing trail sparks (in royal blue and gold) following the user's cursor.
* **Moving Background Blobs**: Multi-layered background blur particles that drift dynamically based on mouse movements.
* **Back to Top Control**: Floating action button that animates into view on scroll and smooth-slides the user back to coordinate 0,0.
* **Testimonials Slider**: Vanilla JS card swiper showing reviews from academy alumni.
* **Responsive Layouts**: Grid overlays designed mobile-first and optimized for sizes ranging from 360px up to 1440px+ widths.

---

## 📂 Project Structure

```text
TAP-Academy-Clone/
│
├── index.html                  # Landing page (hero banner, about previews, course lists, placements, testimonials)
├── about.html                  # Academy history, mission statement, values, and smart infrastructure details
├── courses.html                # High-fidelity grids outlining syllabus, durations, and enrollment hooks
├── contact.html                # Inquiry form, physical address cards, and pulsing coordinate beacon map
│
├── css/
│   ├── style.css               # Core styling variables, design system tokens, cursors, accordion panels
│   ├── responsive.css          # Screen alignments and sandwich drawer rules for widths 360px - 1440px
│   └── animation.css           # Entrance scroll reveals, neon highlights, and keyframe definitions
│
├── js/
│   ├── app.js                  # Particle Canvas loop, background parallax tracker, reviews swiper
│   ├── navbar.js               # Sticky navigation states, progress indicator bar, active tab scroll spy
│   └── animation.js            # IntersectionObserver hooks for scroll fade-ins
│
└── images/
    ├── tapacademy_logo.jpg     # Academy logo (glowing blue/gold graduation cap)
    ├── tapacademy_hero.jpg     # Hero banner (student studying floating 3D code structures)
    └── tapacademy_placement.jpg# Placements record board showing partner corporation logos
```

---

## ✨ Features Implemented

* **Default Dark Theme**: Clean slate background with glowing royal blue (`#00a8ff`) and bright gold (`#ffc107`) highlights.
* **Canvas Particles Cursor**: Custom ring follower leaving a trail of drifting glowing sparks on the screen (automatically disabled on mobile touch devices).
* **Back to Top Button**: Floating action button that appears when scrolling down past 400px.
* **Sticky Scroll Progress**: Colored bar indicating scroll depth at the top of the browser tab.
* **Testimonials Card Slider**: Automated vanilla JS swiper cycling through student reviews every 5 seconds, with manual bullet controls.
* **Admission Inquiry Desk**: Integrated support contacts with custom select dropdown fields, form validations, and toast alerts.

---

## 🛠️ Tech Stack

* **Structure**: HTML5 Semantic markup
* **Styling**: CSS3 (Variables, Flexbox, CSS Grid, Backdrop Filters, Keyframe Animations)
* **Scripting**: Vanilla JavaScript (Canvas Rendering Context 2D, Intersection Observer, Scroll Tracking)
* **Visuals**: AI-generated high-fidelity logo/banner + high-res Unsplash education shots

---

## 🚀 Installation & Running

1. **Locate the project folder**:
   ```bash
   cd D:\tap-academy-clone
   ```

2. **Run locally**:
   * Open `index.html` directly in your web browser.
   * Or use VS Code's **Live Server** extension.

---

## 📱 Responsive Testing

Optimized for:
* **360px & 375px** (Compact Mobile Screens)
* **425px** (Regular Mobile Devices)
* **768px** (Tablets - hides custom cursor to preserve standard touch interface)
* **1024px** (Laptops & iPads)
* **1440px+** (Wide Monitor Desktops)

---

## 👨‍💻 Author

**Praveen Kumar B**  
Frontend Developer  
*TAP Academy Frontend Assignment*
