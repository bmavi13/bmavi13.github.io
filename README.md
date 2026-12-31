# Bhavkirat Mavi | Mechanical engineering portfolio

A static portfolio for [bmavi13.github.io](https://bmavi13.github.io/) covering mechanical design, computational modelling, thermal sciences, CFD, and aerospace engineering. GitHub Pages serves the HTML, CSS, JavaScript, fonts, and illustrations directly. There is no build step or backend.

## Preview locally

From the repository root, run the following command and open [localhost:3000](http://localhost:3000/).

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

## Edit the site

| File or folder | What to edit |
| --- | --- |
| [index.html](index.html) | Introduction, featured cards, about, experience, resume, contact details, and structured profile data |
| [projects/](projects/) | One self-contained HTML page per case study |
| [assets/site.css](assets/site.css) | Colours, typography, layout, breakpoints, and reduced-motion rules |
| [assets/site.js](assets/site.js) | Theme preference, mobile menu, navigation highlight, and project filters |
| [assets/graphics/](assets/graphics/) | Concept illustrations, monogram, favicon, and social preview |
| [assets/fonts/](assets/fonts/) | Local Inter and IBM Plex Mono font files and their SIL Open Font Licenses |
| [sitemap.xml](sitemap.xml) and [robots.txt](robots.txt) | Public URLs for search engines |

### Update a project

1. Edit the matching card inside `.project-grid` in `index.html`. Its `data-category` must match a filter button’s `data-filter` value. The existing categories are `aerospace`, `thermal`, and `buildings`. The `all` filter shows every card.
2. Edit the matching file in `projects/`. Each page has an overview, objectives, methodology, contributions, and results. Where specific tools have not been provided, search for `Technical tools`, fill in the section, and remove its HTML comment delimiters.
3. Keep work in progress clearly identified in both places. ThermoQuant has an example `.status` label on the card and page. Update the description metadata if the scope or status changes. Publish only verified results and approved details.

To add another project, duplicate a card and a case study. Give the file a lowercase, hyphenated name. Update its title, description, canonical URL, Open Graph metadata, and image. Link the previous and new pages using their `.next-project` links so the final page points back to the first. Add its public URL to `sitemap.xml`. New filters work by adding a button with a matching category and `aria-pressed="false"`.

Keep page links and asset paths relative. Use `assets/…` on the homepage, `../assets/…` from case studies, and `../index.html#projects` to return to the project grid. Public canonical, social metadata, and sitemap URLs use the full production address. The header and footer are plain HTML on all five pages. Update each copy when changing shared navigation.

### Add approved images

The Brayton and BCIT homepage cards use adapted report figures over faint concept illustrations. The original graphs and drawing excerpts remain in the case studies. Other illustrations are decorative concepts.

The [Brayton study](projects/brayton-cycle.html) and [BCIT capstone](projects/bcit-capstone.html) include expandable figures. To extend either gallery, duplicate a `<figure>` inside `.figure-list`. Update both the link and image paths, pixel dimensions, accessible label, alt text, caption, and source. The full-size link works without JavaScript. Keep the source reports and complete drawings out of the public repository.

1. Remove sensitive details and location metadata from any image. Check publication rights and sponsor approval. Resize or compress the file, then put it in a folder such as `assets/images/thermoquant/`.
2. In the case study, find the `case-figure` comment. Replace it with the following markup for each image, using the actual file, pixel dimensions, descriptive alt text, and caption.

```html
<figure class="case-figure">
  <img src="../assets/images/thermoquant/figure.webp"
       width="1200" height="800" loading="lazy"
       alt="Describe the engineering detail shown in this figure.">
  <figcaption>Explain what the figure shows and credit its source.</figcaption>
</figure>
```

3. To change a cover, edit the homepage card independently of the case study’s `.case-art` image. Keep the current 12:7 ratio for aligned cards. Update the caption if the artwork changes to an actual project image.

### Add the resume PDF

The current link opens an email request. Once a public PDF is available, remove the phone number, private information, comments, and sensitive document metadata **before committing it**. Save the reviewed file as `assets/resume/bhavkirat-mavi.pdf`. In the `#resume` section of `index.html`, replace the contents of `.resume-details` with the following markup.

```html
<p>Bhavkirat Mavi · Mechanical Engineering</p>
<a class="button primary" href="assets/resume/bhavkirat-mavi.pdf" download>
  Download resume (PDF)
</a>
```

Open the link in the local preview, confirm that the PDF downloads, and inspect the downloaded copy. Future updates can replace the file at the same path.

## Verify changes

- Test the homepage, each project, all section links, the logo, and the next-project loop.
- Check the narrow menu with a keyboard, including Tab, Enter, and Escape. Check visible focus and reduced motion.
- Switch themes, reload a case study, then return to the homepage. The saved choice should persist when browser storage is available.
- Try all four filters. Check for clipped content on a phone, tablet, and desktop.
- Check the email address, social profiles, and resume action. Review public files for personal and confidential details.

## Deploy on GitHub Pages

1. Merge the reviewed site into `main` in `bmavi13/bmavi13.github.io`.
2. Under **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select **main** and **/(root)**, and save. Keep `.nojekyll` at the root to serve the files unchanged. Leave the custom domain empty for the default GitHub Pages URL.
3. Once the Pages deployment succeeds, open [https://bmavi13.github.io/](https://bmavi13.github.io/) and check a case study via its direct URL. Later pushes to the configured source branch will update the site.
