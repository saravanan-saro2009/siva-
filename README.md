# PCPC Student Portal (Frontend Demo)

A responsive student portal concept for Periyar Centenary Polytechnic College, Vallam, Thanjavur. Built with plain HTML, CSS and JavaScript.

## Files

- `index.html` — page structure, SEO metadata and social-sharing metadata
- `style.css` — responsive layout and light/dark themes
- `script.js` — navigation, sample notices, timetable, attendance and local profile editing
- `assets/pcpc-mark.svg` — editable placeholder mark used as the favicon

## Run locally

Open `index.html` in a browser. No build tools or installation are required. An internet connection is only needed for the optional Google Fonts import; system fonts will be used if it is unavailable.

## Publish with GitHub Pages

1. Sign in to GitHub and create a new **public** repository, for example `pcpc-student-portal`.
2. Upload all files and folders from this project. Keep `index.html` in the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then click **Save**.
6. Wait for GitHub Pages to publish. Your site URL will appear in the Pages section.

## Important: demo only

This is a frontend prototype. It does not provide secure login, live attendance, marks, fees, student records, or an official connection to PCPC. All academic content is sample data and must be verified/replaced before public use. The profile form stores its demo values only in the visitor's browser using local storage. Do not collect real student passwords or personal records in this static site.

For a real student portal, obtain college authorization and use a secure backend, authenticated accounts, role-based access, server-side validation, HTTPS, and a properly protected database. Never publish private student information in a public GitHub repository.
