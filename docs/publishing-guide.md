# Publishing guide

All files can be edited on github.com: open the file, press the pencil, make the change, then "Commit changes". The website updates in a few minutes.

## A new library article

Create `_library/short-title.md`:

```
---
title: "Title of the article"
lead: "One sentence that says what the reader will learn."
description: "One or two sentences for Google, 80 to 160 characters."
answer_h: "The question this article answers?"
answer: "A direct answer in two or three sentences."
kind: "Article"
subject: "Sama"
person: ""
period: "14th century"
refs: ["siyar-awliya", "ernst"]
reviewed: "2027-01-15"
crumbs: [{ t: Library, u: /library/ }, { t: "Title of the article", u: /library/short-title/ }]
---
Your text. Use ## for headings.
```

- `kind` can be Article, Research note, Document study, Guide, Book, Manuscript, Audio or Video. New values appear in the filters by themselves.
- `refs` uses the short names in `_data/sources.yml`. Add a new source there first.
- For a PDF, audio or video, put the file in `assets/files/` and add `pdf:`, `audio:` or `video:` with its address.

## Qur'an and hadith

```
{% include quran.html ref="13:28" %}
{% include hadith.html id="ihsan" %}
```

Verses are in `_data/quran.json`, hadith in `_data/hadith.json`. Add a text there only after checking it against a printed edition.

## A master in the Shijra-e-Tariqat

Edit the file in `_masters/`. `order` sets the place in the chain, and `parent_id` names the teacher. To add a photograph of a document, set `manuscript:` and `manuscript_alt:`.

## A name in the Shijra-e-Nasab

Names are in `_data/nasab.json`, in order. `url` links a name to a profile in `_ancestors/`. A profile accepts `born`, `died`, `father`, `photo`, `photo_alt`, `photo_note` and `document`.

## Photographs

- Use photographs you own, or for which you have written permission. Credit the photographer.
- Reduce them to about 1,600 pixels wide and save as WebP or JPEG under 300 KB. Save a copy 720 pixels wide as `name-s.webp`, and write `{% include pic.html n="name" w="1600" h="900" small=true alt="..." %}`. Phones then load the small one.
- Never remove a photographer's mark.
- Do not publish the faces of visitors or children without permission.

## Words, sayings and questions

- **A word:** add a line to its group in `_data/words.yml`. `m` lists the spellings under which the word is recognised in other pages.
- **A saying:** add it to `_data/sayings.yml` with the short name of the speaker, and add a new speaker under `by`. Give only sayings whose source you know, and translate them in your own words. The picture to share is made by the page itself.
- **A question:** English in `_data/faq.yml`, Roman Hindi in `_data/sawal.yml`.
- **Khatm-e-Khwajgan:** one line for each recitation in `_data/khatm.yml`. Change Arabic text only with the original beside you.
- **The band "You do not have to walk alone"** appears at the end of a page that has `write: true` in its first lines.

## Share pictures

When a page is sent on WhatsApp or Facebook, a picture with its title appears. These pictures are in `assets/share/`. The file name is the address of the page with `-` in place of `/`, so `/hi/murshid/` uses `hi-murshid.jpg`.

- A new page shows the general picture (`home.jpg`) until it has its own.
- You can make one in any picture program: JPEG, 1200 x 630 pixels, under 300 KB.
- Or let the tool draw it. Build the website, then run `npm install playwright` once and `node tools/share-pictures.js _site /hi/murshid/`. Without an address it makes all of them.
- Make the picture again when the title of a page changes.

"Send this page on WhatsApp" stands at the end of a page by itself. To leave it out, write `nosend: true` in the first lines.

## The seeker's pages

Everything on the home page, Begin the Path, Daily Practice and For Your Heart is in `_data/path.yml`, once for each language. The order of `acts` matches the order of the verses in `_includes/today.html`; keep fourteen of each. A verse must exist in `_data/quran.json`.

Urs days are in `_data/urs.yml` as Islamic month and day. The common dates are calculated in the browser from the Umm al-Qura calendar plus one day for India, and can be a day off from the moon.
