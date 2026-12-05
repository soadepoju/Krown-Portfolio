# Samuel Adepoju portfolio

Static portfolio website built with HTML, CSS and vanilla JavaScript. A small Node.js build script generates the project gallery manifest before deployment.

## 1. Domain and SEO
The canonical domain is `https://samueloa.vercel.app/`. Canonical URLs, social sharing metadata, structured data, `robots.txt` and `sitemap.xml` are configured for this domain.

If the domain changes, update the references in `index.html`, `projects/*.html`, `robots.txt` and `sitemap.xml`.

## 2. Work locally
1. Open this project folder in your editor.
2. Run `npm run build` from this folder to generate the gallery manifest.
3. Open `index.html` with a local web server to preview the site. The gallery manifest is fetched by the project pages, so use a local server rather than opening the HTML as a `file://` URL.
4. Resize the browser or use device mode to test desktop, tablet and mobile layouts.

## 3. Push updates to GitHub
Add the updated files and image assets to the existing repository, commit and push them to the production branch. Review the files before committing. Do not commit private credentials or local-only files.

## 4. Deploy with Vercel
The site is designed to be deployed from the repository root, where `index.html`, `package.json` and `vercel.json` are located.

Use these Vercel settings:
- Root Directory: `./`
- Framework Preset: Other
- Build Command: `npm run build`
- Output Directory: `.`
- Install Command: leave blank or use the default

The build command runs `scripts/generate-gallery-manifest.js` and writes `assets/images/gallery-manifest.json`. The generated manifest is then used by the project pages to populate their galleries. A push to the connected production branch triggers a new deployment.

If you choose to keep the website inside a subfolder in GitHub instead, set Vercel's Root Directory to that subfolder. The `package.json`, `vercel.json`, `index.html`, `assets`, `projects`, `css`, `js` and `scripts` folders must all be inside the selected Root Directory.

## 5. Project gallery images
Each case study has a responsive Gallery carousel immediately before “What I’d carry forward”. It supports automatic playback, pause/play, previous/next controls, slide indicators, touch swiping and keyboard arrow keys. It pauses while hovered, focused or outside the viewport, and respects reduced-motion preferences.

### Image naming and location
Add gallery images directly to the matching folder under `assets/images/`:

- `assets/images/adekem-finance/adekem-finance-gallery-01.webp`
- `assets/images/assistask/assistask-gallery-01.webp`
- `assets/images/candydaddy/candydaddy-gallery-01.webp`
- `assets/images/instascript/instascript-gallery-01.webp`
- `assets/images/projectbist/projectbist-gallery-01.webp`
- `assets/images/taxbuddy/taxbuddy-gallery-01.webp`

Continue numbering sequentially (`02`, `03`, and so on). There is no five-image limit. Supported formats are WebP, PNG, JPG/JPEG and AVIF. Keep the files directly inside the project folder, not in a nested subfolder.

No HTML edits are needed for gallery images. On each Vercel deployment, the build script scans all six project folders, sorts matching images numerically and regenerates `assets/images/gallery-manifest.json`. Add the image files to GitHub and push; the next successful Vercel build will include them in the gallery.

### Recommended image dimensions
Use landscape images at **1920 × 1200 px (16:10)**. A minimum of **1600 × 1000 px** is recommended. Keep important interface details away from the outer 5% edges. Use WebP where possible and aim for roughly 300–700 KB per image without visible artefacts. Wider 16:9 screenshots are also acceptable. The gallery contains the full image without cropping.

## 6. Project hero and product-tour images
Hero and product-tour images are referenced directly in each project's HTML. These are separate from gallery images. Their paths and filenames must match exactly, including lowercase spelling.

The current package includes:
- **Adekem Finance:** hero and all seven product-tour images integrated.
- **Assistask:** hero, persona and product-tour images integrated.
- **CandyDaddy:** hero and all five product-tour images integrated.
- **InstaScript:** hero and product-tour images integrated.
- **Taxbuddy:** hero and product-tour images integrated.
- **ProjectBist:** project visuals are intentionally withheld. The case study displays a read-only privacy notice and explanatory visual placeholders instead.

## 7. Final checks
- Open every project link from the homepage.
- Confirm that each project's hero and product-tour images load.
- Confirm the Gallery appears for projects with gallery images and stays hidden for projects without any.
- Test the carousel on mobile and desktop.
- Tab through the site and check keyboard navigation, the theme toggle and mobile menu.
