# Marc Alleyne: personal portfolio site (CPTR331 Assignment 5)

A six-page responsive portfolio site for Marc Alleyne, founder of Aurum Technology Limited, built with HTML5, CSS3, Bootstrap 5 and JavaScript.

Live site: https://marc-alleyne-cptr331.netlify.app

Code: https://github.com/Aurum-Marc-Alleyne/cptr331-assignment5

## Pages
`index.html`, `about.html`, `projects.html`, `services.html`, `gallery.html`, `contact.html`

## Folder structure
`/css`, `/js`, `/img` and `/media` only. The files at the top level are the six pages, `robots.txt`, `sitemap.xml` and this README.

## Frameworks and libraries
- Bootstrap 5.3.3 (CSS and JS bundle) from the jsDelivr CDN
- Google Fonts: Inter and Playfair Display
- Own CSS in three modules (`base.css`, `layout.css`, `components.css`) and own JavaScript in `main.js`, `projects.js` and `form.js`
- The images are SVG files

## CDN provider and configuration
- Provider: Netlify. The site is deployed to https://marc-alleyne-cptr331.netlify.app and every file is served from Netlify's edge network.
- Cache-Control: `public, max-age=31536000, immutable` for `/css`, `/js` and `/img`. HTML pages use `public, max-age=0, must-revalidate`, so a changed page is always fetched fresh. These rules are in the `_headers` file in the GitHub repository (it is not part of the submitted ZIP).
- Asset versioning: each CSS and JS link ends in `?v=1.0.0`. Change the number whenever a file changes, so browsers fetch the new copy.
- Forms: Netlify Forms is switched on for the project. The contact form is detected from `data-netlify="true"` in `contact.html`.
- Deployment proof: `media/netlify-deploy-27-nov-2026.png` is a screenshot of the published production deploy in Netlify. All five stages (initialising, building, deploying, cleanup and post-processing) completed, and the five header rules from `_headers` were deployed without errors.

## Performance metrics
Tested on 24 November 2026. Lighthouse (mobile emulation, no extra network throttling) gave the LCP, server response time and scores, three runs each, median shown. Load times come from the browser's own navigation timing in an automated Chromium test. "Without CDN" is the same files served from a single plain server with no compression and no cache headers. "With CDN" is the live Netlify site. Both were tested from the same machine, so the first-visit times include that machine's network path to Netlify and to jsDelivr.

| Test | Without CDN | With CDN |
|---|---|---|
| Load time, first visit (s) | 0.62 | 0.90 |
| Load time, repeat visit (s) | 0.36 | 0.16 |
| Largest Contentful Paint (s) | 0.61 | 0.89 |
| Server response time (ms) | 154 | 58 |
| Lighthouse performance score | 100 | 100 |

What the numbers show:
- On a first visit the CDN was not faster in my test. The test machine reaches Netlify and jsDelivr through a proxy, which adds time to every request, so these first-visit figures should be read with that in mind.
- The server responded about 2.6 times faster from the CDN (58 ms against 154 ms).
- On a repeat visit the CDN version loaded in 0.16 s against 0.36 s, because 10 of its 13 requests came from the browser cache. The version without cache headers fetched every file again.
- Lighthouse scored 100 for Performance, Accessibility, Best Practices and SEO in both setups.

WebPageTest check on the live site: I also ran WebPageTest on 27 November 2026 (desktop, Chrome 152, Los Angeles, 240/120 Mbps). First Contentful Paint and Largest Contentful Paint were both 0.677 s, Cumulative Layout Shift was 0.01, Time To First Byte was 0.274 s, Total Blocking Time was 0 s, and the page weighed 146 KB over 17 requests. The screenshot is saved as `media/webpagetest-live-site-27-nov-2026.png`.

PageSpeed Insights check on the live site: I ran PageSpeed Insights on 27 November 2026. On desktop it scored 100 for Performance, Accessibility, Best Practices and SEO, with First Contentful Paint and Largest Contentful Paint both at 0.4 s, Total Blocking Time at 0 ms and Cumulative Layout Shift at 0.002. On mobile (an emulated Moto G Power on slow 4G throttling) it scored 94 for Performance and 100 for the other three. Mobile First Contentful Paint was 1.7 s, Largest Contentful Paint 2.7 s, Speed Index 3.8 s, Total Blocking Time 0 ms and Cumulative Layout Shift 0. The mobile score is lower than my earlier Lighthouse runs because PageSpeed Insights throttles the connection much harder. The screenshots are saved as `media/pagespeed-mobile-27-nov-2026.png` and `media/pagespeed-desktop-27-nov-2026.png`.

What I did to keep the site fast: lazy loading for images below the fold, `defer` on every script, a separate script for each page that needs one, SVG images, fonts loaded with `display=swap`, and `preconnect` for the font hosts.

## Accessibility and SEO
- Semantic HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`), a skip link, and visible focus styles
- ARIA: labelled navigation, `aria-current` on the current page, and `aria-live` regions for the filter result and form status messages
- Every image has an `alt` attribute, and images below the fold use `loading="lazy"`
- Text and background colours chosen for readable contrast (Lighthouse Accessibility score 100)
- A unique page title, meta description, canonical link and Open Graph tags on every page, and JSON-LD structured data on the home page
- `robots.txt` and `sitemap.xml`
- A `noscript` message on every page for browsers without JavaScript

## Interactive feature
Projects page: filter buttons (all, business, school, club) and a detail modal for each project (`js/projects.js`). The Contact page also has a validated form (`js/form.js`) that checks name, e-mail, address, telephone and message before it is sent to Netlify Forms.

## Validation
All six pages, all three CSS files and the SVG images were checked with the W3C Nu validator (https://validator.w3.org/) on 24 November 2026. There were no errors.
