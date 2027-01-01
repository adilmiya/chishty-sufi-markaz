# Testing report

Tested on 1 January 2027 with a local build using the GitHub Pages version of Jekyll. Everything was tested in Chromium, the engine of Chrome, Edge and most Android phones. The last table shows what was also tested in the engines of Safari and Firefox.

| Test | Result |
|---|---|
| Build | No errors |
| Internal links, images and anchors, every page | No broken links |
| One `h1`, heading order, alt text, unique titles and descriptions | Passed |
| Structured data parses as JSON on every page | Passed |
| 163 pages at 1440, 820 and 360 px | No sideways scrolling, no script errors |
| 163 pages at 17 widths from 320 to 2560 px | Nothing wider than the screen, no cut text, the menu on one line |
| axe-core, WCAG 2.0 to 2.2 A and AA, at 1440 and 360 px | No violations |
| Text in all three languages, and the sign ﷺ, on every page | Drawn in the website's own fonts |
| Share picture and "Send this page" link of every page | Passed |
| The founder's name and office on the first screen, on a small phone, a phone and a laptop, in three languages | Passed |
| People shown beside both Shijras, in three languages | Passed |
| Gentle motion: appears once, nothing left hidden, and none at all when the visitor has switched motion off | Passed |
| Shijra: open, close, language of names, text view, direct link to a master | Passed |
| Menu: mouse, keyboard, phone, and with JavaScript off | Passed |
| Khatm-e-Khwajgan in three languages: sharing the count, counting, next line, place kept after closing, end, start again | Passed |
| Awrad after each prayer, twelve tasbih and the Shijra to read aloud: counter, languages, print | Passed |
| Dua and Chhati Sharif: the message, the next dates | Passed |
| Sit by the Lamp in three languages: light, leave, finish by itself | Passed |
| Daily practice: counts, goals, kept after closing | Passed |
| Saying of the day, share window, picture download, WhatsApp text, in three languages | Passed |
| Words: filter, meaning box on other pages, no name marked by mistake | Passed |
| Calendar: next Urs, Chhati dates, sunset at Ajmer | Passed |
| Library filters, site search in English, Urdu, Hindi and Roman Hindi, other spellings | Passed |
| Contact form: empty fields, WhatsApp message | Passed |
| Old addresses redirect, 404 page, sitemap, robots | Passed |
| `CNAME` unchanged | Passed |

## Safari and Firefox

Tested in WebKit 2.52 and 2.44, the engine of Safari on iPhone, iPad and Mac, and in Firefox 162, all on Linux.

| Test | Result |
|---|---|
| 163 pages, on a computer and on a phone screen | No script errors, nothing missing, no sideways scrolling, no cut text |
| Place, size and alignment of every part of 163 pages, compared with Chromium | The same, apart from where a few lines break |
| Khatm, awrad, twelve tasbih, daily practice: counting, kept after closing, end, start again | Passed |
| Lamp, saying of the day with its picture, meaning boxes, search, phone menu, gentle motion, film of the flags | Passed |

WebKit 2.52 on Linux draws Nastaliq letters flat. WebKit 2.44 draws the same pages correctly, and Safari draws letters with Apple's own system, so iPhones should not have this fault. Please look at one Urdu page on a real iPhone to be sure.

## Speed

Measured with a slowed phone (1.6 Mbit/s, processor four times slower) and with a normal computer.

| Page | First load on the phone | Largest picture or text appears | Movement of the page while loading |
|---|---|---|---|
| Home, English | 473 KB | 1.7 s | 0.003 |
| Home, Hindi | 485 KB | 1.6 s | 0.003 |
| Home, Urdu | 502 KB | 1.5 s | 0.08 |
| Khwaja Gharib Nawaz | 457 KB | 0.9 s | 0.002 |

On the computer the four pages show their largest picture or text within 0.3 seconds. Google counts up to 2.5 seconds and a movement up to 0.1 as good.

**Not tested:** Safari itself on an iPhone or a Mac, real phones, screen readers with a human user, and the live server. Automatic accessibility tests find only part of the possible problems.
