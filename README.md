# Jess Farnham — Website Redesign Concept

This project continues the supplied Jess Farnham redesign. The approved homepage design, ticker, existing sections and styling are retained. The hero slideshow script has been updated only to use eight local photographs supplied for the project and to keep touch/manual navigation from leaving autoplay paused. The screenshot section headed “Good stories make good connections” has been removed as requested. The separate Explore hub and five dedicated pages remain.

## Run locally

1. Keep the folder structure intact.
2. Open a terminal in this `jess-farnham-website` folder.
3. Run `python -m http.server 8000` (or use Hostinger's file manager / a local static server).
4. Visit `http://localhost:8000`.

Opening `index.html` directly also works for most static content, but a local server is recommended for consistent testing.

## Project structure

The ZIP is intentionally flat. When extracted, `index.html` is at the top level beside the stylesheets, scripts, and assets.

```text
index.html
ugc.html
brand-collaborations.html
newsletter.html
press.html
resources.html
css/
  styles.css
  explore.css
js/
  script.js
  explore.js
assets/
  favicon.svg
  logos/
  images/jess-supplied/
    *.webp          # Personal photo originals
    *-wide.webp     # Landscape crops used in the homepage marquee
.nojekyll
tools/validate_site.py
README.md
IMAGE-SOURCES.md
```

## What changed in this update

- Removed the homepage `Good stories make good connections` teaser section shown in the supplied screenshot. The `Work with me` navigation item now points to the existing Contact section.
- Retained the separate `Explore More of My World` section with five responsive image cards: UGC Portfolio, Brand Collaborations, Newsletter, Press & Media, and Free Resources.
- Each Explore card opens its own local page.
- Added the five dedicated pages listed above.
- The homepage's existing UGC, Brand Collaborations and Press links now open the corresponding local pages.
- Added category filters to the UGC project gallery.
- Kept the approved home/hero design and all other sections. The hero carousel now cycles through eight local personal photos, wraps from the last slide to the first, and avoids touch interactions leaving autoplay paused. The homepage press strip and Press & Media page still use the bundled SVG logo-style wordmarks.

## Verified source links and content notes

Project names and descriptions on the UGC page are based on the UGC case studies previously linked from Jess's portfolio. Brand collaboration names and descriptions are based on the current Brand Collaborations section and its linked case studies. Resources link to the original resource pages already referenced in the supplied homepage.

- UGC portfolio: https://www.jessfarnham.com/ugc
- Brand collaborations: https://www.jessfarnham.com/brand-collabs
- Newsletter: https://jessfarnham.substack.com/
- Free resources: https://www.jessfarnham.com/free-resources
- Contact email published on the original portfolio: jessfarnham3@gmail.com

## Content still needing confirmation / assets

- **UGC and campaign media:** The local project files do not contain stable direct video URLs for Jess's UGC work. UGC cards link to the original case-study pages instead of using the homepage's lifestyle vlog IDs as UGC ads. The sample card thumbnails are clearly labelled illustrative placeholders and should be replaced by approved campaign imagery. Add confirmed video URLs/files if you want local modal playback for each campaign.
- **Brand project visuals:** Campaign images, logos, and testimonials are not copied into this redesign. Project cards use illustrative photos and link to original case-study pages.
- **Press:** The eight existing publication names are represented by bundled, editable SVG wordmark artwork in `assets/logos/`. Individual article/interview links are not supplied in the project and must be confirmed with Jess before publication. The SVGs are visual wordmark treatments for identification, not brand-supplied master artwork; confirm brand usage/accuracy with Jess before public launch.
- **Newsletter:** No local signup form was created. Visitors are sent to the existing Substack platform for subscriptions and archive access.
- **Resources:** The resource buttons point to the existing public resource URLs; the files themselves remain hosted by the official pages.
- **Contact form:** The project uses the public email contact link and does not create a nonfunctional fake form.

## Hostinger deployment

Upload the complete contents of this folder to the website's document root (usually `public_html`). Keep `css/`, `js/`, and `assets/` next to the HTML files. The site is static HTML/CSS/JavaScript and does not require a build step or framework. Ensure the five new HTML files are uploaded at the same level as `index.html` so all relative links work.

This is an independent redesign concept. It has not been deployed to Jess Farnham's live website.


## How to replace website images

### Homepage hero slideshow

1. Put your replacement image files in `assets/images/jess-supplied/` or another folder under `assets/` (for example, `hero-01.webp`, `hero-02.webp`, and `hero-03.webp`).
2. Open `js/script.js` and find the `heroSlides` array near the top of the file.
3. Change each slide's `src` to the matching local path, such as `assets/images/jess-supplied/hero-02.webp`. Keep an appropriate `alt` description. Change `position` only when you need to adjust the image crop (for example, `center 35%`).
4. The slideshow currently contains eight local Jess photos. It wraps automatically after the final slide; the arrows, dots and counter are generated from the array. Touching a control on a phone does not permanently pause autoplay.

### Other page images

Most other photos are assigned directly in the HTML with an `<img src="...">` attribute. To change one, open the relevant page (`index.html`, `ugc.html`, `brand-collaborations.html`, `press.html`, or `resources.html`), find the image by its nearby section or `alt` text, and replace its `src` with a local path such as `assets/images/about-portrait.jpg`. For gallery lightbox images, also update the matching button's `data-image` attribute so the enlarged image matches the thumbnail.

For a tidy project, create `assets/images/` and give files descriptive names. Use JPG or WebP, keep image dimensions appropriate for their display area, and write meaningful `alt` text. Avoid replacing the hero slideshow by editing its HTML alone; its slide list is controlled by `js/script.js`.

### Press logo artwork

The homepage press strip and `press.html` use the same local SVG files from `assets/logos/`. To replace a logo with an approved original, overwrite the matching SVG (or update the image `src` in both `index.html` and `press.html`) while keeping the accessible `alt` text. Confirm permission and the accuracy of each press mention before publishing.


## Latest compact CTA and responsive polish

- Shortened the final green contact section and its glass card while retaining the headline, contact copy and both calls to action.
- Refined the footer social icons with a subtle warm outline, glass-like fill, gentle hover lift and accessible focus treatment.
- Added responsive finishing rules across the homepage and all five dedicated pages for tablet, mobile and narrow screens.
- That update changed styling only; subsequent requested work is documented in the latest updates below.


## Latest requested content and navigation updates

- Added a compact email contact link with an envelope icon in the final footer row of the homepage and all five secondary pages. It opens a pre-addressed email to `jessfarnham3@gmail.com`, which is listed on Jess Farnham's original website.
- Made the homepage's eight featured publication logos clickable. The BBC, The Times and Women's Health logos open their identified articles; the remaining press logos open Jess's original press page because no individual article URL was supplied for those outlets.
- Expanded the homepage photo area to 28 unique personal photographs supplied for the project. The gallery remains a compact two-row viewport; both rows move continuously in opposite directions, pause on hover/focus and retain the click-to-enlarge lightbox and scroll-linked image zoom. Every image remains the same fixed card size within a row; extra images do not increase the section's height.
- On the UGC and Brand Collaborations pages, project thumbnails continue to link directly to the matching original case-study pages. Their page-hero images now also open the matching original portfolio page.
- On the Newsletter page, each image-led topic card opens Jess's existing Substack. On the Press page, each publication logo opens its matching article where one is confirmed, or the original Press page. On the Resources page, each resource card now has a clickable image linked to that resource's actual page.
- Simplified the footer closing line across all pages to a clean copyright line.

### Updating the homepage moodboard photos

Open `index.html` and find the `gallery-marquee-row` blocks inside `#gallery`. Each visible gallery button contains both a thumbnail `img src` and a full-size `data-image` URL. Replace both with the corresponding new photo URL or local file path; update the `alt` text and small caption at the same time. Each row contains a second, `aria-hidden` duplicate group for the seamless loop. When replacing an image, update the same card in the duplicate group too. There are 28 unique images in total (14 in the upper row and 14 in the lower row).

### Updating email contact

The shared footer email action uses the `.footer-email-contact` class in each HTML file. To change the address, update its `mailto:` link in `index.html`, `ugc.html`, `brand-collaborations.html`, `newsletter.html`, `press.html`, and `resources.html`.


## Latest supplied-photo and social-icon update

- Added 13 unique photographs extracted from the supplied 14-page PDF (one duplicate photo was omitted).
- Preserved the homepage gallery's existing two-row tile dimensions and scroll marquee; wide image derivatives are used for the fixed landscape cards and full portrait WebPs are opened in the lightbox.
- Replaced the generic About portrait and the Press page hero image with supplied photos.
- Updated the UGC creator/profile images with additional illustrative Unsplash photography; project cards continue to link to the original case studies.
- Replaced text abbreviations in secondary-page social footers with inline Instagram, YouTube, TikTok and Substack SVG icons.
- Confirmed the email links already existed on the homepage and all five secondary pages, so they were left in place.
- See `IMAGE-SOURCES.md` for image provenance and usage notes.


## External image sources

The homepage hero and personal-photo gallery use local images included in this ZIP. Some secondary-page illustrative thumbnails, YouTube thumbnails and Google Fonts still load from their original online providers, so those specific items need an internet connection. The local HTML, CSS, JavaScript and supplied personal photos do not depend on a remote code host.

## Publish on GitHub Pages (branch deployment)

This package is prepared for GitHub Pages using **Deploy from a branch**. The ZIP is flat: `index.html` sits at the repository root beside `css/`, `js/`, `assets/`, and the other HTML pages. Do not upload the ZIP itself or put its contents inside an additional `jessfarnham/` folder.

1. Extract the ZIP on your computer.
2. In the extracted folder, select the contents: `index.html`, all other `.html` files, `css/`, `js/`, `assets/`, `tools/`, `README.md`, `IMAGE-SOURCES.md`, and `.nojekyll`.
3. Upload the contents directly to the top level of your GitHub repository. The repository file list must show `index.html`, `css/`, `js/`, and `assets/` side by side.
4. Commit the uploaded files to the `main` branch.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select branch **main** and folder **/(root)**, then click **Save**.
8. After GitHub finishes publishing, open the Pages URL and hard-refresh with `Ctrl + Shift + R` (or `Ctrl + F5` on Windows).

No GitHub Actions workflow, Node, React, build tool, or server-side runtime is required. The site uses relative paths such as `./css/styles.css`, `./js/script.js`, and `./assets/...`, so they work on a GitHub project URL such as `https://USERNAME.github.io/REPOSITORY/`.

### Important when replacing an earlier upload

If the repository already contains the files from an earlier upload, make sure the new upload replaces the existing files rather than leaving the old empty `css/styles.css`, `css/explore.css`, `js/script.js`, or `js/explore.js` in place. After uploading, open each CSS file in GitHub and confirm it contains CSS text rather than being empty. The main stylesheet should contain thousands of characters.

The `tools/validate_site.py` script can be run locally to check that the six HTML pages and their local asset references are present. This script is a manual check; it is not a GitHub Actions workflow.

