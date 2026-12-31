# J8SLAY.ORG: CI/CD and how a change goes live

Checked on December 30, 2026. The site is moving from Netlify to Cloudflare Pages, which is free.

## The two terms

- **CI (continuous integration):** automatic checks that run before a change is accepted.
- **CD (continuous deployment):** automatic publishing of an accepted change.

## The three sites (plans)

- **j8slay.org:** the organized, categorized hub.
- **j8slay.net:** draws people in. Plans include the spin-the-wheel, a planet map and tour tracking.
- **j8slay.store:** the shop and booking requests. What it sells first is not decided.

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

## Site decisions

- The website runs everything, not Notion.
- All 27 BandLab songs go on j8slay.org with credits, played through BandLab's player.
- Future finished songs go live automatically, with covers and samples credited.
- All 348 Spotify playlists link back to Spotify, with Spotify credited and non-commercial use. Folders come later.
- Bot pages live at j8slay.org/bam, /ixi and /ez. j8slay.ai will not be bought.
- j8slay.org shows the sky as it is now.

## Next steps

- [x] **Add two secrets** in GitHub: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. Done December 30. Never put their values in a file, a chat or a pull request.
- [x] **Test the key with a pull request.** Done December 30: pull request 7 built and uploaded a preview to Cloudflare.
- [ ] **Bring the `j8slay-site` code into GitHub** in its own pull request. The repository is public, so check it for keys and private information first.
- [ ] **Check that the Cloudflare project's production branch is `main`.** If it isn't, merges only make previews.
- [ ] **Finish the nameserver switch** from Squarespace to Cloudflare. DNS can take up to 2 days.
- [ ] **Confirm j8slay.org shows the Cloudflare site.** On December 30 it still showed the older one.
- [ ] **Then retire Netlify for this site only:** remove `netlify.toml` and disconnect this repository from the Netlify project `j8slay`. Until then the file stays, because the older site still depends on it. Other Netlify projects are separate and stay as they are.
- [ ] **Add email alerts for bookings.** The booking form's subject line also still says j8slay.store.
- [ ] **Link the homepage to the bot pages.**
- [ ] **Make the IXI and BAM pages publish for real.** Today they only explain their jobs.
- [ ] **Fix or remove the blog:** `blogs/index.html` is empty, and `script.js` points to an audio file that is not in the repo.
- [ ] **Decide whether the original Figma design is coming back.**
- [ ] **Decide what goes on j8slay.net, then build and connect it.**
- [ ] **Choose a checkout platform for j8slay.store and connect the domain.**
- [ ] **Usability:** finish the checklist below in your own words.

Solved: the December 30 songs merge did not publish because the Netlify account had run out of credits.

## Getting off Netlify (in this order)

1. Bring the `j8slay-site` code into GitHub.
2. Merge to `main` and check that Cloudflare publishes it.
3. Point j8slay.org at the Cloudflare project and switch the nameservers.
4. Check that j8slay.org shows the Cloudflare site and the booking form saves.
5. Remove `netlify.toml` and disconnect this repository from the Netlify project `j8slay`.

Netlify stays on until step 4 passes, so the site does not go down.

## Possibly out of date

- Older notes and `README.md` still point to Netlify. The move to Cloudflare replaces that.
- `AGENTS.md` still describes Figma Make.
- GitHub Pages was suggested earlier and replaced by Cloudflare Pages.
- j8slay.store showed "Coming Soon" on December 29. The Netlify project named `j8slay-store` is a different page.
- What visitors see today on j8slay.net has not been checked.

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
| 2026-12-30 | Combined the non-private parts of two Claude project summaries | |
| 2026-12-30 | Added both Cloudflare secrets, tested them with a preview, listed the Netlify exit steps | |

## .store first draft (Dec 30, 2026)

- `store.html` + `src/store.ts`: tick a box and the item drops into a basket that follows the cursor. Items are placeholders; there is no checkout.
- Preview on the pull request only. Pointing j8slay.store at it is not done.

## j8slay.net: "Network with me" (Dec 30, 2026)

- j8slay.net is the bookings page. It uses `public/bookwithme/index.html`, now headed "Network with me", with links to YouTube and the songs page.
- Still to do: point j8slay.net at it, add streaming platform links, and make the form send on Cloudflare (it still relies on Netlify).
