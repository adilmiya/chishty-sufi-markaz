# Going live

The live website is built from the `main` branch. The new website is on `claude/busy-cerf-vi3yeq` and changes nothing until it is merged.

1. Review the preview and [owner-review.md](owner-review.md).
2. On github.com open **Pull requests → New pull request**, choose `main` as base and `claude/busy-cerf-vi3yeq` as compare.
3. Check that `CNAME` is **not** in the list of changed files, then merge.
4. Wait for the green tick under **Actions**, about two minutes.
5. Open `https://chishtysufimarkaz.com`, `/shijra-e-tariqat/`, `/shijra-e-nasab/`, `/about.html` (it should redirect) and `/sitemap.xml`.

## Settings only the owner can change

- **Settings → Pages:** source `main`, folder `/ (root)`, custom domain `chishtysufimarkaz.com`. Tick **Enforce HTTPS**.
- **www:** at the domain company, `www` should be a CNAME record to `adilmiya.github.io`. In the audit it showed a certificate for another domain.
- **Search Console and Bing Webmaster Tools:** add the domain and submit `https://chishtysufimarkaz.com/sitemap.xml`.
- **Old copy:** in the repository `chishtysufimarkaz`, turn Pages off under Settings → Pages. Search engines see it as a duplicate.

## Undoing a release

On github.com open the merged pull request, press **Revert** and merge the pull request it creates. The earlier website returns in about two minutes. The commit of the earlier website is `72f7330`.
