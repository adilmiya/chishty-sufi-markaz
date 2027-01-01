# Chishty Sufi Markaz

Source of [chishtysufimarkaz.com](https://chishtysufimarkaz.com), the website of Syed Adil Ali Chishti, Gaddi Nashin of Dargah Ajmer Sharif: his family's nisbat with Khwaja Gharib Nawaz, the Chishti Tariqat and Tasawwuf.

It is a static website. GitHub Pages builds it with its own Jekyll, so there is no server, database or paid service.

| Read this | For |
|---|---|
| [docs/publishing-guide.md](docs/publishing-guide.md) | Adding articles, masters, photographs and documents |
| [docs/going-live.md](docs/going-live.md) | Publishing, checking and undoing a release |
| [docs/owner-review.md](docs/owner-review.md) | Content that needs the founder's records or approval |
| [docs/architecture.md](docs/architecture.md) | Audit summary, page map, data and SEO |
| [docs/design-system.md](docs/design-system.md) | Colours, type and components |
| [docs/testing-report.md](docs/testing-report.md) | What was tested, and the results |

**Do not delete the `CNAME` file.** It connects the website to its domain.

## Rules for content

1. Never invent a quotation, date, ancestor or source.
2. Cite the Qur'an by verse, and hadith by collection, number and grading.
3. Say whose account it is in plain words ("the Chishtis relate", "our family has always held"). Write about the teaching, and leave disputes aside.
4. Never publish bank details, identity documents or private papers. This repository is public, and deleted files stay in its history.

## Local preview

```
gem install bundler && printf 'source "https://rubygems.org"\ngem "github-pages"\ngem "webrick"\n' > Gemfile
bundle install && bundle exec jekyll serve
```
