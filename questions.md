---
title: Questions Answered
permalink: /questions/
lead: Short answers to what people ask most about Khwaja Gharib Nawaz, Ajmer Sharif, zikr, silsila, murshid and our family.
description: "Who was Khwaja Gharib Nawaz? Who can visit Ajmer Sharif? How do I start zikr? What is a silsila, and how do I know a genuine pir? Short, clear answers."
section: questions
faq_page: true
crumbs: [{ t: Questions Answered, u: /questions/ }]
write: true
---
<nav class="jump" aria-label="Questions by subject"><ul>{% for g in site.data.faq %}<li><a href="#{{ g.h | slugify }}">{{ g.h }}</a></li>{% endfor %}<li><a href="{{ '/sawal-jawab/' | relative_url }}" lang="hi-Latn">Roman Hindi mein</a></li></ul></nav>

{% for g in site.data.faq %}
## {{ g.h }}
{: #{{ g.h | slugify }}}
<div class="faq">{% for f in g.items %}<section><h3>{{ f.q }}</h3><p>{{ f.a }} <a href="{{ f.u | relative_url }}">Read more<span class="vh"> about: {{ f.q }}</span></a></p></section>{% endfor %}</div>
{% endfor %}
