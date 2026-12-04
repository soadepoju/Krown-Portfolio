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
