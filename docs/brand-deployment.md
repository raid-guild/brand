# Brand guide and Storybook deployment

The visual authority is the current [RaidGuild website](https://www.raidguild.org/).
The inspected website revision and current rendering contract are recorded in
[current-brand-canon.md](current-brand-canon.md). Historical composition studies
are references, not a replacement for that authority.

Publish reviewed brand changes through `raid-guild/brand` on `main`:

| Surface | Source | Build | Start |
| --- | --- | --- | --- |
| `www.brand.raidguild.org` | Vercel, `raid-guild/brand`, `main` | `npm run build` | Managed by Vercel |
| `raidguild-brand-guide-production.up.railway.app` | Railway, same repository and branch | `npm run build` | `npm start` |
| `storybook.raidguild.org` and `brand-storybook-production.up.railway.app` | Railway, same repository and branch | `npm run build-storybook` | `npx --yes http-server@14.1.1 storybook-static -p $PORT -c-1` |

Railway project: `9bca8b30-2355-4964-815d-40df7ac1d0d3`.
Production environment: `ba55f36c-913c-473f-8304-f12cccc58913`.
Guide service: `5f62aefd-f3dd-49f1-b3b8-7cdde3296366`.
Storybook service: `f79eb911-b427-42ea-a87b-67d8e1472e4a`.

Configure each existing Railway service's GitHub source with its explicit service
ID and `--repo raid-guild/brand --branch main`, using `railway service source
connect`. Retain the service-specific build/start commands above. Do not use an
untracked local upload as the normal Storybook release process. No additional
GitHub Actions deployment credential is required for Railway's repository source.

## Verify a release

1. Check that each deployment's recorded commit is the reviewed `main` revision.
2. Read `/packages/brand-system.json` on the guide origins and Storybook. Its
   `revision` identifies the brand build; `websiteSourceRevision` identifies the
   inspected visual reference. The two revisions have different purposes.
3. Check Storybook `/index.json` for the current typography and reign matrix
   stories, including `foundations-typography--venture-beyond-axes`.
4. Inspect the served styles and actual loaded faces: current display is Venture
   Beyond, body is Ubuntu, and utility text is Ubuntu Mono. No active Last Duel
   registration should remain. Test explicit archive choices separately.
5. Fetch representative current artwork and font files and verify they are image
   or font bytes, not missing files or Git LFS pointer text.

The repository includes Git LFS-managed WebP archives. Preserve their availability
when changing build providers; a successful JavaScript build alone does not prove
that every image was materialized.
