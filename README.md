# Samuel Adepoju portfolio

Static site: HTML, CSS and vanilla JavaScript. No build step, no paid services.

## 1. Replace placeholders (search for these)
- `YOUR-DOMAIN.netlify.app` in `index.html`, `projects/*.html`, `sitemap.xml`, `robots.txt`
- `hello@example.com` in `index.html` (link, form action)
- Social links (`LinkedIn`, `Instagram`, `X`) and the Instagram post link in the Writing section
- Anything in `[square brackets]`: About, Experience and Testimonials on the homepage
- Case study screens: save images as WebP in `assets/images/<project>/` (for example `assets/images/candydaddy/inventory.webp`). Until then the pages show labelled placeholders.
- Projects marked "Coming soon" on the homepage (ProjectBist, UMECarts, Adekem Finance) have no page yet
- Portrait and project visuals: save as WebP or AVIF, add `width`, `height`, `alt` and `loading="lazy"`

## 2. Store the code on GitHub
1. Create a new empty repository (for example `portfolio`) on github.com.
2. Upload every file in this folder (drag them in on the web page), or push with git:
   `git init && git add . && git commit -m "Initial portfolio" && git branch -M main && git remote add origin <repo-url> && git push -u origin main`

## 3. Deploy on Netlify (free)
1. Sign in at netlify.com with your GitHub account.
2. Add new site > Import an existing project > choose the repository.
3. Leave the build command empty and set the publish directory to `.` (the included `netlify.toml` does this).
4. Deploy, then rename the site under Site configuration > Change site name. Update `YOUR-DOMAIN` to the final address.

## Alternative: GitHub Pages
Repository Settings > Pages > Deploy from branch > `main` / root. If the site lives at `username.github.io/portfolio/`, change the absolute `https://` URLs to match.

## 4. Test before sharing
- Resize the browser or use device mode: 360px, 768px, 1280px
- Tab through the whole page with the keyboard; try the theme toggle and mobile menu
- Open every project link; run Lighthouse in Chrome DevTools
