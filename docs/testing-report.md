# Testing report

Tested on 1 January 2027 with a local build using the GitHub Pages version of Jekyll, in Chromium.

| Test | Result |
|---|---|
| Build | No errors |
| Internal links, images and anchors, every page | No broken links |
| One `h1`, heading order, alt text, unique titles and descriptions | Passed |
| Structured data parses as JSON on every page | Passed |
| 139 pages at 1440, 820 and 360 px | No sideways scrolling, no script errors |
| axe-core, WCAG 2.0 to 2.2 A and AA, at 1440 and 360 px | No violations |
| Text in all three languages, and the sign ﷺ, on every page | Drawn in the website's own fonts |
| Share picture and "Send this page" link of every page | Passed |
| Shijra: open, close, language of names, text view, direct link to a master | Passed |
| Menu: mouse, keyboard, phone, and with JavaScript off | Passed |
| Khatm-e-Khwajgan in three languages: sharing the count, counting, next line, place kept after closing, end, start again | Passed |
| Sit by the Lamp in three languages: light, leave, finish by itself | Passed |
| Daily practice: counts, goals, kept after closing | Passed |
| Saying of the day, share window, picture download, WhatsApp text, in three languages | Passed |
| Words: filter, meaning box on other pages, no name marked by mistake | Passed |
| Calendar: next Urs, Chhati dates, sunset at Ajmer | Passed |
| Library filters, site search in English, Urdu, Hindi and Roman Hindi, other spellings | Passed |
| Contact form: empty fields, WhatsApp message | Passed |
| Old addresses redirect, 404 page, sitemap, robots | Passed |
| `CNAME` unchanged | Passed |

**Not tested:** Safari and Firefox, real phones, screen readers with a human user, and the live server. Automatic accessibility tests find only part of the possible problems.
