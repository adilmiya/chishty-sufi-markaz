---
title: Annotated Bibliography
lead: The books behind this website, for readers who wish to go further.
description: "Annotated bibliography of Chishti Sufism: early Persian sources, translations, classics of Tasawwuf, modern scholarship and family documents."
section: library
crumbs: [{ t: Library, u: /library/ }, { t: Annotated Bibliography, u: /library/bibliography/ }]
---
{% assign gs = "early|Early Chishti sources,later|Later biographies,classical|Classics of Tasawwuf,translation|Translations,modern|Modern scholarship,family|Family documents,scripture|Translations of the Qur’an" | split: "," %}
{% for g in gs %}{% assign p = g | split: "|" %}
## {{ p[1] }}

<ul class="bib">{% for s in site.data.sources %}{% if s[1].g == p[0] %}<li id="{{ s[0] }}"><b>{{ s[1].t }}</b><span>{{ s[1].a }}. {{ s[1].d }}.</span>{% if s[1].n != '' %}<p>{{ s[1].n }}</p>{% endif %}{% if s[1].u %}<a href="{{ s[1].u }}" rel="noopener external">Read the document</a>{% endif %}</li>{% endif %}{% endfor %}</ul>
{% endfor %}

## Hadith

Hadith are cited by collection and number, following the numbering used on sunnah.com, with the grading given there. The two *Sahih* collections are those of al-Bukhari and Muslim.
