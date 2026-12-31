# Astro conversion — repeated block inventory

Written before the Astro conversion. Checked against every page in the site.

## Repeated across pages

| Block | Selector | Pages |
|---|---|---|
| Page head (meta, favicon, CSS, `script.js`) | `<head>` | all 13 pages (root pages use no prefix; `work/` pages use `../`) |
| Top line + header + nav + mobile toggle | `.topline`, `.site-header` | all 13 pages |
| Contact footer + footer year | `footer.contact`, `.site-footer` | all 13 pages |
| Proof strip | `.proof` | `index`, `production`, `technical-design`, `devex` |
| Hero clip card | `.hero-clip-card` | `index` (2), `production`, `technical-design`, `devex` |
| Section heading | `.section-head` | `index`, `production`, `technical-design`, `devex` |
| Role list | `.role-list` | `index`, `production`, `technical-design`, `devex` |
| Belief card | `.belief` | `index`, `production`, `technical-design`, `devex` |
| System card | `.system-card` | `production`, `technical-design`, `devex` (4 each) |
| Case hero media (video or image + media bar) | `.case-hero-media` | `work/super-duper-siege`, `work/horse-riding-classic`, `work/rapid-descent`, `work/super-duper-siege-wrong-audience` |
| Case facts row | `.case-facts`, `.case-fact` | all 6 `work/` pages |
| Case aside | `.case-aside` | all 6 `work/` pages |
| Case next links | `.case-next` | all 6 `work/` pages |

## Repeated within one page

| Block | Selector | Page |
|---|---|---|
| Project feature card | `.feature` | `index` (3) |
| Tool card | `.tool-card` | `index` (4) |
| Testimonial card | `.testimonial-card` | `testimonials` (4) |

## Keeps as plain page content

Unique hero copy, one-off section intros, the Running Rampant decision card (used once),
the credits list (used once), the about section (used once), all case-study body text,
owned blocks, artifacts, flow diagrams, option grids, the build demo, and the case quote.

## Notes

- `astro-demo/` is not in this workspace, so the conversion follows the target pattern described in the task.
- URLs stay as `.html` files (`build.format: 'file'`) so every existing relative link keeps working.
