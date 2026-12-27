# Adv. Pradip P. Patil — Advocate Portfolio Website

An informational, dignified personal profile website for **Adv. Pradip P. Patil** (`Senior Advocate`, Murtijapur, District Akola, Maharashtra, India), built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

Designed & Developed by **[Manushri Manoj Kale](https://www.linkedin.com/in/manushri-kale-653404357/)**

> **Compliance Notice:** This project is designed around **Rule 36 of the Bar Council of India Rules** as a neutral, factual informational profile. It contains no testimonials, case counts, success claims, rankings, or promotional solicitation. Review all content with the advocate prior to public publication.

---

## Local Development Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Build for Production

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

---

## Editing Advocate Information (Single Source of Truth)

All editable details live in **[`src/data/advocateData.js`](src/data/advocateData.js)**:

- Personal identity, designation, location, hero intro (`advocate`)
- Phone, email, confirmed office address, office hours, Google Maps URL (`contact`)
- Approved biography & summary fields (`about`)
- Educational qualifications, law degree, enrolment number/date, Bar Council & Bar Association (`qualifications`)
- Confirmed practice areas (`practiceAreas`)
- e-Courts / Professional Development entries (`training`)
- Nagar Parishad, Murtijapur association designation & period (`associations`)
- Optional Raj Path Infracon Pvt. Ltd. Certificate of Participation details (`certificate`)
- Optional Event Photograph Gallery entries (`gallery`)
- Developer contact fields (`developer`)

## Replacing Photographs

1. Place new photographs inside `src/assets/images/`.
   - Original uploaded photo is preserved untouched at `src/assets/images/adv-pradip-patil-original.png`.
   - Studio-retouched portraits preserving original identity are saved as `adv-pradip-patil-hero.webp`/`.jpg` and `adv-pradip-patil-about.webp`/`.jpg`.
2. Update the ES imports at the top of `src/data/advocateData.js`.
3. For the optional Certificate or Gallery sections, import the uploaded image(s) into `src/data/advocateData.js` and assign them to `certificate.imageUrl` or `gallery.images`.

## Enabling Optional Sections

All unconfirmed/optional modules default to `false` inside `src/data/advocateData.js`:

```js
sectionVisibility: {
  showTrainingSection: false,    // Enables e-Courts / Professional Development & its navbar link
  showCertificateSection: false, // Enables Certificate of Participation (Raj Path Infracon)
  showEventGallery: false        // Enables Event Photograph Gallery with lightbox
}
```

Set a flag to `true` only after the advocate confirms the underlying text and images.

---

## Deploying to GitHub & Vercel

### GitHub
```bash
git init -b main
git add .
git commit -m "Initial commit: Adv. Pradip P. Patil portfolio"
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### Vercel
1. Visit https://vercel.com/new and sign in with GitHub.
2. Import your repository.
3. Vercel automatically detects **Vite** (`npm run build` → `dist/`) via `vercel.json`.
4. Click **Deploy**.
