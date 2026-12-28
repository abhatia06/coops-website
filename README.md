## Galaxy Home Daycare

A small, responsive React website for Galaxy Home Daycare. It uses Vite for development and production builds, React Router's hash URLs for GitHub Pages compatibility, and the existing photos in `images/`.

### Run locally

1. Install Node.js 20 or newer.
2. Run `npm install` once, then `npm run dev`. In Windows PowerShell, use `npm.cmd install` and `npm.cmd run dev` if PowerShell blocks the `npm.ps1` script.
3. Open the local URL printed by Vite.

Run `npm run build` to create the deployable site in `dist/`: it contains `index.html`, bundled CSS and JavaScript under `assets/`, the daycare images, and the custom-domain `CNAME`. The GitHub Actions Pages workflow publishes `dist/` automatically when changes are pushed to `main`. In Windows PowerShell, use `npm.cmd run build` if script execution is blocked. Run `npm run preview` to preview the build locally.

### Pages

- Home: `/#/`
- Our story: `/#/about`
- Care & hours: `/#/care`
- Contact: `/#/contact`

The contact form lets families request a tour date and time. Weekday tour slots run from 6:00 to 7:45 pm, and weekend slots run from 8:00 am to 7:45 pm, in 15-minute intervals. The selected date and time are included in an email draft; the website does not store submissions or automatically confirm a visit. The existing Google Form is also linked as an alternative. Update the email address and Google Form URL in `src/App.jsx` if those contact details change.
