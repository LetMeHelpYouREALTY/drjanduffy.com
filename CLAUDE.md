@AGENTS.md

## Local rules
- Secrets live only in .env.local (gitignored) and 1Password; .env.example holds placeholders only.
- Run pnpm build before committing; it type-checks too. pnpm lint fails: Next.js 16 has no lint command and the repo has no ESLint.
- middleware.ts still works but Next.js 16 calls it deprecated; the replacement name is proxy.ts.
- Pushing main can deploy production. Ask first.
