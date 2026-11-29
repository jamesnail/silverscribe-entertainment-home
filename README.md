# Silver Scribe Entertainment: home page

The site at `https://silverscribe.dev`: a home page, the Privacy Policy and the Terms of
Service that cover every Silver Scribe app.

- `lib/site.ts` holds the facts the pages share: the contact address, the legal effective
  date and the list of apps. Change them there.
- `app/privacy/page.tsx` and `app/terms/page.tsx` are the legal pages. When their meaning
  changes, update `legalEffective` in `lib/site.ts` too.
- The site sets no cookies and loads nothing from third parties, fonts included.

## Develop

```
pnpm install
pnpm dev
```

`pnpm lint`, `pnpm typecheck` and `pnpm build` must pass before merging.

## Deploy

Pushes to `main` deploy through Coolify on the owner's server.
