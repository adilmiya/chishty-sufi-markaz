---
title: Sawal Jawab
permalink: /sawal-jawab/
main_lang: hi-Latn
seo_title: "Khwaja Gharib Nawaz kaun the? Zikr kaise karein? Sawal Jawab"
lead: Khwaja Gharib Nawaz, Ajmer Sharif, zikr, silsila aur murshid ke baare mein seedhe jawab, aasaan Roman Hindi mein.
description: "Khwaja Gharib Nawaz kaun the, Urs kab hai, zikr kaise karein, silsila kya hai, sachche peer ki pehchaan kya hai? Seedhe jawab, aasaan Roman Hindi mein."
section: sawal
crumbs: [{ t: Sawal Jawab, u: /sawal-jawab/ }]
write: true
---
{% for g in site.data.sawal %}
## {{ g.h }} {#{{ g.id }}}
<div class="faq rd">{% for f in g.items %}<section><h3>{{ f.q }}</h3><p>{{ f.a }}{% if f.tr %} <a href="{{ f.u | prepend: '/hi' | relative_url }}" hreflang="hi">Hindi mein padhiye<span class="vh">: {{ f.q }}</span></a>{% endif %} <a href="{{ f.u | relative_url }}" hreflang="en">{% if f.tr %}English mein{% else %}English mein padhiye{% endif %}<span class="vh">: {{ f.q }}</span></a></p></section>{% endfor %}</div>
{% endfor %}
<script type="application/ld+json">{"@context":"https://schema.org","@type":"FAQPage","inLanguage":"hi-Latn","mainEntity":[{% for g in site.data.sawal %}{% assign gl = forloop.last %}{% for f in g.items %}{"@type":"Question","name":{{ f.q | jsonify }},"acceptedAnswer":{"@type":"Answer","text":{{ f.a | jsonify }}}}{% unless gl and forloop.last %},{% endunless %}{% endfor %}{% endfor %}]}</script>
