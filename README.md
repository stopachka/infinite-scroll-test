# Infinite Scroll Test

Testing the experimental `useInfiniteQuery` hook from `@instantdb/react` ([PR #2334](https://github.com/instantdb/instant/pull/2334)).

A simple page that lists ~268 blog post titles from [stopa.io](https://stopa.io), loading 20 at a time with infinite scroll powered by `IntersectionObserver`.

## Setup

```bash
pnpm install
cp .env.example .env  # fill in your app ID and admin token
npx instant-cli push schema --yes
npx tsx scripts/seed.ts
pnpm dev
```
