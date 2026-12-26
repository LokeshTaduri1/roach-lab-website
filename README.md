# Powell-Roach PAIN Lab Website

The website for the Powell-Roach PAIN Lab at Rutgers University, led by Dr. Keesha Powell-Roach. The lab studies pain in sickle cell disease.
It is a static site written in plain HTML, CSS and JavaScript, with no build step. Open `index.html` in a browser to view it.

## Structure

```
index.html          Home: photo-collage hero, about, research areas, SCD facts, news, call to action
research.html       Research areas and methods
team.html           PI profile and lab members (filterable, with bio popups)
publications.html   Searchable and filterable publication list
join.html           Opportunities for students, trainees, collaborators and volunteers
participate.html    Research participation: current studies, what to expect, how to take part
contact.html        Contact form, FAQ
404.html            "Page not found" page (GitHub Pages and Netlify show it automatically for broken links)
css/styles.css      All styles; brand colors are at the top in :root
js/main.js          Navigation, carousel, counters, filters, modal, form validation
js/bloodflow.js     Former animated blood-flow hero (no longer loaded; kept so it can be brought back)
js/publications-data.js   Publication entries from PubMed (edit this to update the list)
assets/cells/       Pre-rendered 3-D blood-cell sprites (used by the former blood-flow hero; rebuild with tools/build-sprites.*)
assets/originals/   Full-size source portraits (not used by the pages directly)
assets/tiles/       Photos for the home page collage, with sources and licences (see ADD-TILE-PHOTOS-HERE.txt)
assets/logo.svg     Lab logo mark: a slowly turning DNA helix with a healthy and a sickled cell (header, footer).
                    Built by tools/build-logo.js: change that and run `node tools/build-logo.js`
assets/logo-helix.svg     The same helix, standing still, for the faint watermarks on page banners
assets/rutgers-favicon.ico, rutgers-icon.png   Official Rutgers "R" icon from rutgers.edu, used as the browser-tab / home-screen icon
assets/logo-full.png      Logo + wordmark (transparent PNG) for slides and posters
assets/logo-full-dark.png Same, for dark backgrounds
```

## Before publishing: replace the placeholders

| What | Where |
|---|---|
| Lab email | done: `powell-roach_lab@sn.rutgers.edu` (footer, `team.html`, `contact.html` and the form's `data-email`) |
| Phone | `contact.html` (address is done) |
| Dr. Powell-Roach's CV link (bio is done) | `team.html` (`#pi` section) |
| Lab member photos | `assets/people/jeanene-barrett.jpg`, `ashley-iwu.jpg`, `lokesh-taduri.jpg`, `hyejin-jeon.jpg` (square crops; initials show until added) |
| LinkedIn links | `team.html`: replace each `href="#"` on the LinkedIn links (the icon stays hidden until then) |
| Research-interest blurbs | `team.html`: drafts, confirm with each person |
| Publications | done: loaded from PubMed; add new papers at the top of `js/publications-data.js` |
| News items | `index.html` (`#news` section) |
| Department or school name | top bar in each page, if you want to show it |

The header and footer are repeated in each HTML file, so a change to one has to be copied into all seven (including `join.html` and `404.html`).

## Text in three lengths

Dr. Powell-Roach's bio on `team.html` and the "About the lab" text on `index.html` are written in several lengths: `len-long` (computers), `len-medium` (tablets, up to 860px) and `len-short` (phones, up to 600px). The page shows only the one that fits the screen, so when the bio changes, update all three. The same classes can be used on any other text.

## Home page collage

The top of the home page is a gallery wall of 13 photos in uneven, staggered tiles (traced from the lab's hand-drawn sketch). Hovering over a photo swaps the headline for that photo's story; clicking (or tapping) it opens a large view with the full photo, the story, the photo credit and previous / next buttons. On phones the wall becomes three staggered columns.

- **Slider vs. photos:** the ‹ › arrows, dots and autoplay change only the 3 headline messages. A photo's story appears in their place only while that photo is hovered.
- **Text and photos:** each photo is a `<button class="ctile">` in `index.html`. Its `data-tag`, `data-title`, `data-fact`, `data-alt` and `data-credit` hold the words shown for it.
- **Position and size:** `--x`, `--y`, `--w`, `--h` in the tile's `style` (percent of the collage) and `--ar` is its shape on phones.
- **Photos and credits:** `assets/tiles/` (two sizes per photo). Sources and licences are in `assets/tiles/ADD-TILE-PHOTOS-HERE.txt` and in the "Photo credits" list under the collage; keep them in step. The blood-smear photo is CC BY 2.0, so its credit must stay.

## Group photos

- **Home page slider:** the full-width slider at the bottom of the page, just above the footer, shows `assets/gallery/group-2.jpg` and `group-3.jpg`. Captions are in `index.html` (search for `strip-slide`). The slider is a fixed frame at most 1200px wide (7:3 shape) that shrinks with the screen, so photos are always shown whole, never cropped; a blurred copy of the photo (the `strip-bg` div, keep its file name the same as the `img`) fills any spare space. To add more photos, copy one `<figure class="strip-slide">` block; the dots update themselves.
- **Join the Lab and Participate page banners:** `join.html` shows `assets/gallery/group-3.jpg` and `participate.html` shows `group-2.jpg` across the top. To use a different photo, change the `src` in the `photo-banner` section.

A missing file shows a "Group photo coming soon" placeholder. Wide landscape photos (at least 1800 px wide) look best.

## Adding photos

To replace an initials avatar with a photo, swap
`<div class="avatar" aria-hidden="true">KR</div>` for
`<img class="avatar" src="assets/people/roach.jpg" alt="Dr. Keesha Powell-Roach">` and add `object-fit: cover;` to `.avatar` in the CSS.

## Contact form

The form checks its fields in the browser, then opens the visitor's email app with the message already filled in. No server is needed.
To receive messages directly instead, point the form at a service such as Formspree and remove the `mailto` step in `js/main.js`.

## Hosting

Any static host works: GitHub Pages, Netlify, or Rutgers web hosting. Upload the whole folder.
