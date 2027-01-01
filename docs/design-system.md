# Design system

**Idea:** two gold threads, one of blood and one of Tariqat, that begin with the Prophet ﷺ and end in one man at Ajmer. The home page shows both side by side. The same thread, with a bead for each name, runs down both Shijras.

| Token | Value | Use |
|---|---|---|
| `--night` | `#06241c` | Header, footer, hero |
| `--emerald` | `#0b3329` | Page heads, buttons |
| `--leaf` | `#114437` | Links, active controls |
| `--ivory` | `#f6f0e1` | Page |
| `--ivory2` | `#ece3cd` | Second band, answer box |
| `--sand` | `#d8c6a4` | Shijra-e-Nasab panel |
| `--gold` | `#c8a55a` | Thread, rules, text on emerald only |
| `--goldink` | `#75591d` | Gold text on ivory |
| `--ink` | `#1d2a24` | Text |

**Type.** Headings: EB Garamond. Text: Gentium Book Plus, 18 px. Qur'an: Amiri Quran. Arabic: Amiri. Urdu: Noto Nastaliq Urdu. Hindi: Tiro Devanagari Hindi. All are open-licence fonts served from this website. The sign ﷺ has a small font of its own (`amiri-salawat.woff2`), so that it looks the same everywhere. Digits and quotation marks in Urdu and Hindi come from Gentium: keep it in every font list.

**Rules**

- Square corners, thin rules, no shadows.
- A photograph stands in the arch only when it shows the founder or the Dargah. Drawn in gold, the arch also holds the lamp, a saying, and the word on a share picture.
- No stock photographs, clip-art domes or crescents, and no invented "old" documents.
- Portraits show the person as they are. Light and background may be improved, the face may not be changed.
- Light is the second image of the website: the lamp on the home page and on *Sit by the Lamp*, and the flame that passes from hand to hand on *What is a silsila?* Both are drawn in code (`lamp-art.html`, `lights.html`). The flame flickers for a few seconds, and all the time only while somebody is sitting by it. It stays still for visitors who switch motion off.
- Small arches show people only beside the two Shijras and next to the founder's name on the home page.
- Urdu and Hindi have no italics. A stressed word takes the colour of the headings.
- Components: `verse`, `hadith`, `answer`, `refs`, `chain`, `items`, `say`, `depths`, `purities`, `lights`. See `_includes/` and `assets/css/site.css`.
