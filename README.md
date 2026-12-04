# SAHITYA official website
Static site: plain HTML, CSS and one small JavaScript file. No build tools, no paid services. Every page is pre-written HTML, so no page depends on a fetch request.


## Deploy on GitHub Pages
1. Create a repository named `sahitya-dev-ai.github.io` and upload all files to the main branch root.
2. Settings > Pages > Deploy from a branch > main / root. The site appears at https://sahitya-dev-ai.github.io/.
3. If you use another address, update `sitemap.xml`, `robots.txt` and `SITE` in `tools/build.py`.

## Edit project content
Edit `data/projects.json` (only verified facts), then run `python3 tools/build.py` to regenerate `index.html`, `projects/*.html`, `404.html` and `sitemap.xml`.

## Age display
`assets/js/age.js` holds one reusable function, `SAHITYA_AGE()`, and fills every `[data-age]` element (the footer age pill) on page load. It counts completed years from the author's date of birth, so the number rolls over automatically on each birthday — no yearly edit is needed, and every page shows the same value.

Privacy: the date of birth used by this calculation is written in client-side JavaScript. Anyone can read it by viewing the page source or the site's JS files, so it must never be treated as secret. If full date-of-birth confidentiality is required, move the calculation to a private server-side age service that returns only the age.
"# sahitya-dev-ai.github.io" 
"# sahitya-dev-ai.github.io" 
