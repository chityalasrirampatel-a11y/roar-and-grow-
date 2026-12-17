# Rorang Grow — Prototype Website

Author: sriram

A responsive, accessible prototype website for **Rorang Grow**, a real estate and home-building company. Built with plain HTML, CSS, and JavaScript (no build step required) so company details, listings, prices, locations, and media placeholders stay simple to edit.

## Project Structure

- `index.html` — Semantic page structure (`Home`, `Homes`, `Our Work`, `About`, `Contact`) and lightbox modal
- `css/styles.css` — Deep green, cream, and subtle terracotta design system with responsive breakpoints
- `js/site-data.js` — **Single editable file** for all company details, phone numbers, home cards, prices, locations, gallery media, and About copy
- `js/app.js` — Renders listings and gallery items from `js/site-data.js`, handles filtering, lightbox previews, mobile navigation, and enquiry form validation/demo confirmation
- `assets/images/` — Prototype architectural, construction, and material images
- `assets/media/` — Folder for supplied short video clips (`.mp4` / `.webm`)

## How to Edit Company Details & Listings

1. Open `js/site-data.js`.
2. Update `contact.phoneDisplay` (replacing `"[PHONE NUMBER]"`) and set `contact.phoneHref` (e.g. `"+15550123456"`) so every **Call Us** button activates direct dialing.
3. Update `contact.emailDisplay`, `contact.addressDisplay`, `contact.serviceAreaDisplay`, and `contact.hoursDisplay`.
4. Edit or add entries inside `homes.items` (home name, location, price, features, summary, and photo path).
5. Replace project photos or add short `.mp4` / `.webm` clips inside `assets/media/` and update `workGallery.items` (`mediaSrc` and `isPlaceholder: false`).
6. Update `about` fields with your company story and optional registration details.

## Previewing Locally

- Open `index.html` directly in a web browser, **or**
- Serve the folder with any static HTTP server (for example `npx serve .` or `node`).
