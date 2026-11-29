# Maintenance quality batch 01

Branch `cursor/maintenance-quality-batch-01-6f18`. Fifteen scoped improvements; no curriculum, engine-semantics, or package changes.

| #   | Area         | Change                                                                                           |
| --- | ------------ | ------------------------------------------------------------------------------------------------ |
| 1   | OPUS-009     | Defer workbench `draftDirty` until an autosave is scheduled or urgent, not on every effect mount |
| 2   | OPUS-005     | Laptop-width toolbar uses horizontal scroll instead of isolating controls on a second row        |
| 3   | OPUS-007     | Mental-model cache keys include bounded canonical world/program identity                         |
| 4   | Performance  | `colorAhead` sorts floor zones once per call                                                     |
| 5   | Hosting      | `vercel.json` adds `X-Frame-Options` and `Cross-Origin-Opener-Policy`                            |
| 6   | Hosting      | `public/_headers` mirrors baseline security headers for Netlify                                  |
| 7   | HTML shell   | `color-scheme` meta supports native form controls in light/dark themes                           |
| 8   | Docs         | `DEPLOYMENT.md` documents header parity and Netlify `_headers`                                   |
| 9   | Storage      | `import-export` module import order (catalog before local helpers)                               |
| 10  | Storage      | `parseImport` reports invalid JSON distinctly from schema errors                                 |
| 11  | Navigation   | Document title shows mission slug on `/missions/:id` routes                                      |
| 12  | Tests        | Remove stray `console.log` from load benchmark                                                   |
| 13  | Tests        | `maintenance-quality-batch-01.test.ts` regressions MQ-01–MQ-03                                   |
| 14  | Batch record | This manifest                                                                                    |
| 15  | CI gate      | Full `npm run check` on the branch before merge                                                  |
