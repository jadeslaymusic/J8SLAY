# J8SLAY.ORG: CI/CD and how a change goes live

Checked on December 30, 2026 (GitHub `jadeslaymusic/J8SLAY` and the Netlify project `j8slay`).

## The two terms

- **CI (continuous integration):** automatic checks that run before a change is accepted.
- **CD (continuous deployment):** automatic publishing of an accepted change.

## What is in place

- Code lives on the `main` branch of the `J8SLAY` repository.
- Netlify builds with `npm run build` and publishes the `dist` folder (see `netlify.toml`).
- The live j8slay.org version was built from commit `b7a0565` ("Add files via upload", Dec 24 UTC).

- Netlify builds a deploy preview for pull requests, which checks that the site builds (seen on pull request #6).

## What is missing or open

- No automated tests found: there is no `.github` folder and no test script in `package.json`.
- The songs page (pull request #4, merged Dec 30 UTC) is not in the live version. The cause is not yet known.

## Next steps

- [ ] Functionality: find out why the Dec 30 merge did not publish.
- [ ] Security: check the deploy preview passes before merging. The repository is public, so keep private finance data out of it.
- [ ] Usability: finish the checklist below in your own words.

## How a change goes live (fill in together)

1. I make the change on:
2. I check it by:
3. I merge it when:
4. I confirm it is live by:

## Change log

| Date | What changed | What I learned |
| --- | --- | --- |
| 2026-12-30 | Wrote down the current CI/CD state | |
