# J8SLAY.ORG: CI/CD and how a change goes live

Checked on December 30, 2026. The site is moving from Netlify to Cloudflare Pages, which is free.

## The two terms

- **CI (continuous integration):** automatic checks that run before a change is accepted.
- **CD (continuous deployment):** automatic publishing of an accepted change.

## What is built so far

| Part | On the Cloudflare site ([j8slay.pages.dev](https://j8slay.pages.dev)) | On `main` in GitHub |
| --- | --- | --- |
| Homepage | Yes | Yes |
| Songs: 27 songs with BandLab players and credits | Yes | Yes |
| 348 Spotify playlists in one searchable list | Yes | Not yet |
| Booking form that saves to Cloudflare | Yes | Not yet (`main` has the old Netlify form) |
| BAM, IXI and EZ pages | Yes | Not yet |

The parts marked "Not yet" are in the `j8slay-site` folder on Jade's computer.

## The CI/CD

The workflow is `.github/workflows/deploy.yml`. GitHub runs it by itself.

1. **Pull request opened or updated:** it checks the code and builds the site (CI). Then it uploads a preview with its own link. Anyone with the link can open it.
2. **Pull request merged into `main`:** it checks and builds again, then publishes to Cloudflare Pages (CD).
3. **Safety stop:** it won't publish `main` until `main` has every part in the table above. Publishing replaces the whole site, so an incomplete `main` would remove pages. The rules are in `.github/scripts/upload-gate.mjs`.

If the code check or build fails, nothing is uploaded.

## Next steps

- [ ] **Add two secrets** in GitHub under [Settings > Secrets and variables > Actions](https://github.com/jadeslaymusic/J8SLAY/settings/secrets/actions). Never put them in a file, a chat or a pull request.
  - `CLOUDFLARE_API_TOKEN`: a Cloudflare custom token with one permission, Account > Cloudflare Pages > Edit.
  - `CLOUDFLARE_ACCOUNT_ID`: shown in the Cloudflare dashboard on the j8slay.org overview page, under API.
  - Cloudflare's own steps: [Use Direct Upload with continuous integration](https://developers.cloudflare.com/pages/how-to/use-direct-upload-with-continuous-integration/)
- [ ] **Bring the `j8slay-site` code into GitHub** in its own pull request. The repository is public, so check it for keys and private information first.
- [ ] **Check that the Cloudflare project's production branch is `main`.** If it isn't, merges only make previews.
- [ ] **Confirm j8slay.org shows the Cloudflare site.** On December 30 it still showed the older one.
- [ ] **Then retire Netlify for this site only:** remove `netlify.toml` and disconnect this repository from the Netlify project `j8slay`. Until then the file stays, because the older site still depends on it. Other Netlify projects are separate and stay as they are.
- [ ] **Usability:** finish the checklist below in your own words.

Solved: the December 30 songs merge did not publish because the Netlify account had run out of credits.

## How a change goes live (fill in together)

1. I make the change on:
2. I check it by:
3. I merge it when:
4. I confirm it is live by:

## Change log

| Date | What changed | What I learned |
| --- | --- | --- |
| 2026-12-30 | Wrote down the current CI/CD state | |
| 2026-12-30 | Added the GitHub workflow for Cloudflare Pages and listed what is built so far | |
