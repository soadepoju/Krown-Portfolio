# Samuel Adepoju portfolio

Static site built with HTML, CSS and vanilla JavaScript. No build step or framework is required.

## 1. Domain and SEO
The canonical domain is `https://samueloa.vercel.app/`. The canonical URL, social sharing URLs, structured data, `robots.txt` and `sitemap.xml` are configured for this domain.

If the domain changes in future, update those references in `index.html`, `projects/*.html`, `robots.txt` and `sitemap.xml`.

## 2. Work locally
1. Open this folder in Visual Studio Code.
2. Open `index.html`.
3. Use the Live Server extension to preview the site locally.
4. Edit the HTML, CSS or JavaScript and save to see your changes.

## 3. Push updates to the existing GitHub repository
From the project folder, use VS Code Source Control or run:

```bash
git add .
git commit -m "Describe your website update"
git push
```

Review staged files before committing. Do not commit private credentials or local-only files.

## 4. Deploy with Vercel
The live site is hosted on Vercel and should be connected to the GitHub repository.

For this static HTML site:
- Framework preset: Other
- Build command: leave blank
- Output directory: `.` (the project folder containing `index.html`)
- Install command: leave blank

If the GitHub repository contains this project inside a `site` subfolder, set Vercel's Root Directory to `site`. If the contents of this folder are at the repository root, leave Root Directory set to `./`.

Once the repository is connected, pushing a commit to the production branch triggers a Vercel deployment automatically.

## 5. Test before sharing
- Resize the browser or use device mode: 360px, 768px and 1280px.
- Tab through the page with the keyboard; test the theme toggle and mobile menu.
- Open every project link.
- Run Lighthouse in Chrome DevTools.


## Project gallery images
Each case study now has a responsive Gallery carousel immediately before “What I’d carry forward”. The carousel supports automatic playback, pause/play, previous/next controls, dot navigation, horizontal touch swiping/scrolling and keyboard arrow keys. It pauses while hovered, focused or outside the viewport, and respects reduced-motion preferences.

### Image naming and location
Add gallery images directly to the matching folder under `assets/images/`. Use this pattern and continue numbering for as many images as you need: `PROJECTSLUG-gallery-01.webp`, `PROJECTSLUG-gallery-02.webp`, and so on. The project folders are `adekem-finance`, `assistask`, `candydaddy`, `instascript`, `projectbist`, and `taxbuddy`. For example: `assets/images/assistask/assistask-gallery-01.webp`.

**No HTML edits or image sending are required.** The build script automatically scans all six folders, finds every correctly named gallery image (WebP, PNG, JPG/JPEG or AVIF), sorts them by number and generates `assets/images/gallery-manifest.json`. Vercel runs this script automatically on each deployment through `vercel.json`. For a local preview, run `npm run build` from the `site` folder before opening the site with Live Server. In Vercel, the project Root Directory should point to `site` (if your repository keeps the website inside that folder); the configured build command then runs automatically on every deployment. Add the new image files to GitHub and push; Vercel will rebuild the manifest and the carousel will display all images found. Keep numbering sequential and use two-digit numbers (`01`, `02`, ...).

### Recommended image dimensions
Use landscape images at **1920 × 1200 px (16:10)** for consistent display across desktop and mobile. A minimum of **1600 × 1000 px** is acceptable. Keep important UI and text away from the outer 5% edges. Use WebP where possible; aim for roughly 300–700 KB per image without visible artefacts. For very wide desktop website screenshots, 1920 × 1080 px (16:9) is also acceptable; the carousel will contain the image without cropping.


## Project screen images (important)
The product-tour and hero images on each case study page are referenced directly in that page's HTML, for example `assets/images/taxbuddy/taxbuddy-hero.webp`. Adding a file to the folder is not enough on its own: the page must contain an `<img>` pointing at it. Taxbuddy, InstaScript and Assistask are done. CandyDaddy, Adekem Finance and ProjectBist still show labelled placeholders until their images are added.

Use lowercase file names in the pattern `PROJECT-SLOT.webp` (for example `candydaddy-inventory.webp`). Vercel runs on Linux, so `Taxbuddy-Home.webp` and `taxbuddy-home.webp` are different files.

Gallery images are the exception: they are picked up automatically (see above) and need no HTML edit.
