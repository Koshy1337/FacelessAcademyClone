# YT Faceless Academy Website

## Overview

This project is a **fully responsive static website** for YT Faceless Academy.
It features:

* A **glitchy, sci-fi aesthetic** with red-on-black color theme.
* Embedded **YouTube video player**.
* Image showcase of results.
* Interactive **“Request Your Private 1-on-1 Call”** button linked to Typeform.
* Fully **responsive footer** with terms, privacy policy, and full disclosure links.
* Optional **back-to-top button** (if enabled).
* Mobile-friendly layout with smooth scrolling and glitch animations.

---

## Table of Contents

1. [Folder Structure](#folder-structure)
2. [Getting Started](#getting-started)
3. [Live Preview](#live-preview)
4. [Customization](#customization)
5. [Assets](#assets)
6. [Hosting](#hosting)
7. [Technical Notes](#technical-notes)
8. [Troubleshooting](#troubleshooting)

---

## Folder Structure

```
FacelessAcademyClone/
│
├─ index.html          # Main website page
├─ renderer.js         # Custom JavaScript functionality
├─ serve.py            # Optional: Local Python server for testing
├─ README.md           # This file
├─ assets/             # All images, icons, and media
   ├─ img1.avif
   ├─ img2.avif
   ├─ ...
   └─ favicon.ico

```

**Important:** Keep this structure intact for all internal links to work correctly.

---

## Getting Started

### Option 1: Open Locally

1. Download or unzip the project folder.
2. Open `index.html` in a modern web browser (Chrome, Firefox, Edge, Safari).
3. The website should display as intended.

### Option 2: Run a Local Server (Recommended)

For full functionality (especially if using relative paths for assets or scripts):

1. Ensure **Python 3** is installed.
2. Open a terminal in the project folder.
3. Run: python serve.py
4. Visit the URL shown in terminal (e.g., `http://10.0.0.110:8000`).
5. Your site is now running locally, fully functional, including animations and scrolling.

---

## Live Preview

The website is designed to be fully **responsive** across:

* **Desktop:** Chrome, Firefox, Safari, Edge
* **Tablet:** iPad, Android tablets
* **Mobile:** iOS and Android devices

> All sections, videos, buttons, and footers will resize dynamically for mobile screens.

---

## Customization

### Text

* Edit headings and paragraphs directly in `index.html`.
* Main sections:

  * Hero: `<h1 class="hero-text">KOLD LLC</h1>`
  * Subheading: `<h2>No Skills/Experience Needed ...</h2>`
  * Call-to-action button: `<button class="btn">...</button>`

### Videos

* Embed any YouTube video by updating the `src` attribute of the `<iframe>` in `index.html`.

### Images

* Replace images in `assets/` and update `<img src="assets/imgX.avif">`.
* Ensure images maintain `.avif` format (or adjust `<img>` attributes for other formats).

### Buttons & Links

* Update the **Typeform link** in the main call-to-action button:

<button onclick="window.location.href='TYPEFORM_LINK_HERE'">...</button>

* Footer links can be updated similarly.

### Colors & Theme

* Edit in CSS (`<style>`). *NOTE* All CSS was done within index.html, using <style>.
* Main color variables:

  * Red: `#ff0000`
  * Dark Red: `#550000`
  * Background: `radial-gradient(circle at center, #000000, #1a0000)`

### Animations

* Glitch effect is applied via `@keyframes glitch`.
* Particle animations via `.particle` class.

---

## Assets

* All images and icons are stored in the `assets/` folder.
* Optional favicon: `favicon.ico` for browser tab display.

---

## Hosting

### Static Hosting

Since this is a static website (HTML, CSS, JS only), you can host it on:

* **Netlify**: drag-and-drop `FacelessAcademyClone/` folder.
* **Vercel**: deploy via GitHub repository.
* **GitHub Pages**: push the folder to a repository, enable GitHub Pages.

### Optional Custom Domain

* Update links in footer and button to match your live domain.
* Ensure **HTTPS** is active for forms and embedded videos.

---

## Technical Notes

* Built with **TailwindCSS** for responsive design.
* **GSAP** used for animations and scroll triggers.
* Designed mobile-first, includes fixes for **scrolling issues** on iOS and Android.
* Prevents unwanted text selection and right-click menu for security and aesthetics.

---

## Troubleshooting

* **Video not loading:** Check internet connection and YouTube embed URL.
* **Images not showing:** Ensure they exist in `assets/` and paths match `<img src="">`.
* **Scrolling issues on mobile:** Ensure the browser has **JavaScript enabled**.
* **Buttons not redirecting:** Confirm Typeform URL is correct.

---

✅
