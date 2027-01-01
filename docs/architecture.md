# Audit summary and architecture

## What the audit found (December 2026)

- Four hand-written HTML pages, no shared templates, no `<h1>` structure, no page descriptions, missing alt text and weak contrast. The Khwaja page weighed about 8 MB.
- No sitemap, robots file, 404 page, canonical addresses or structured data.
- Bank details and a payment QR code were published as images in the repository.
- Several unsourced quotations, and the common misreading *Sanjari* for *Sijzi*.
- `http://` was not redirected to `https://`, and `www.` showed a certificate for another domain.
- A second repository, `chishtysufimarkaz`, is an old copy that is still online at `adilmiya.github.io/chishtysufimarkaz/`.

## Structure

| Address | Source |
|---|---|
| `/` | `index.html` |
| `/khwaja-gharib-nawaz/` and seven chapters | `khwaja-gharib-nawaz/` |
| `/chishti-tariqat/`, `/chishti-tariqat/practices/` | `chishti-tariqat/` |
| `/our-nisbat/` | `our-nisbat.md` |
| `/syed-adil-ali-chishti/` | `syed-adil-ali-chishti.html` |
| `/shijra-e-tariqat/` | `_layouts/shijra.html`, data in `_masters/` |
| `/masters/…/` (42 biographies) | `_masters/` |
| `/shijra-e-nasab/` | `shijra-e-nasab.html`, names in `_data/nasab.json` |
| `/shijra-e-nasab/…/` (profiles) | `_ancestors/` |
| `/knowledge/` and twelve subjects | `_knowledge/` |
| `/begin/`, `/daily/`, `/heart/` (also under `/ur/`, `/hi/`) | text in `_data/path.yml`, layouts of the same name |
| `/stories/`, `/bayat/`, `/calendar/` | `stories.md`, `bayat.md`, `calendar.html` with `_data/urs.yml` |
| `/zikr/`, `/silsila/`, `/murshid/`, `/welcome/`, `/khadims-of-ajmer/` * | files of the same name, figures in `_data/figures.yml` |
| `/khatm-e-khwajgan/` * | 24 lines in `_data/khatm.yml`, layout `khatm` |
| `/lamp/` * | text in `_data/lamp.yml`, layout `lamp` |
| `/words/` * | 90 words in `_data/words.yml`, layout `words`. `words.json` feeds the "tap for the meaning" box on English pages |
| `/sayings/` * | 40 sayings in `_data/sayings.yml`, layout `sayings`. The picture is drawn in the browser |
| `/sawal-jawab/` | questions in Roman Hindi, `_data/sawal.yml` |
| `/ur/khwaja-gharib-nawaz/`, `/hi/khwaja-gharib-nawaz/` and `ajmer-sharif/` below them | `ur/`, `hi/` |
| `/library/`, articles, bibliography | `_library/`, `library/` |
| `/questions/` | `_data/faq.yml` |
| `/about/`, `/contact/`, `/privacy/`, `/search/` | files of the same name |
| `/ur/…`, `/hi/…` | `ur/`, `hi/`, text in `_data/tr.yml` |

\* Also under `/ur/` and `/hi/`.

The two Shijras share no data. Counting the Prophet ﷺ as the first, each has 39 names, and the founder is the last in both. Check this count if a name is ever added.

Old addresses `/about.html`, `/khwaja.html` and `/contact.html` redirect to the new pages.

## Order in the Shijra

GitHub Pages uses Jekyll 3, which ignores `sort_by` for collections. Every loop therefore sorts by the `order` field explicitly. Keep that when editing a template, or the masters will appear in alphabetical order.

## Search engines and AI answers

- Each page has its own title, description, canonical address, Open Graph data and share picture (`assets/share/`).
- Pages that exist in three languages carry `hreflang`.
- JSON-LD: Organization, Person, WebSite, BreadcrumbList, and Article, ProfilePage or FAQPage.
- Main pages open with a short direct answer to the question a reader would ask.
- Pages on the Khwaja say in their data that they are about him, and the visitor pages that they are about the Dargah. Other common spellings of his name are included.
- The site search (`search.json`) covers all three languages and knows other spellings, such as *garib*, *peer* and *khatam*. The list is in `assets/js/site.js`, in the line that begins `var same=`.
- `robots.txt` admits all crawlers, `sitemap.xml` is generated, and `llms.txt` summarises the website for AI assistants.

## Languages

English is complete. Urdu and Hindi have a home page, both Shijras, the twelve subjects, the seeker's pages, zikr, Khatm-e-Khwajgan, the lamp, silsila, murshid, sayings, stories, words, the life of the Khwaja, a first visit to Ajmer and the Khadims. They are marked as drafts until reviewed. A missing translation links to the English page, and nothing is translated automatically.
