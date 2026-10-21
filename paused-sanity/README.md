# Sanity CMS - paused

Sanity (the `/studio` admin and the CMS-driven `/gallery`) is paused. The code is kept here, unchanged, and mirrors the repo layout so it can be restored by copying it back.

This folder is excluded from TypeScript (`tsconfig.json`) and ESLint (`eslint.config.mjs`), and the Sanity npm packages are removed from `package.json`, so nothing here is built, installed or audited.

## What was changed to pause it

- Moved into this folder: `sanity/`, `sanity.config.ts`, `sanity.cli.ts`, `app/studio/`.
- `/gallery` now uses static images: `lib/galleryImages.ts` (originals: `app/gallery/page.tsx`, `components/gallery/GalleryClient.tsx` in this folder).
- Removed from `package.json`: `@sanity/client`, `@sanity/image-url`, `@sanity/vision`, `next-sanity`, `sanity`, and dev dependency `@sanity/cli`.
- Left in place (harmless): `cdn.sanity.io` in `next.config.ts` image `remotePatterns`, the `/studio` check in `components/Header.tsx`, and the generated `.sanity/` and `dist/` folders.

## How to reactivate

1. Copy everything in this folder (except this README) back to the repo root, overwriting:
   - `sanity/`, `sanity.config.ts`, `sanity.cli.ts`
   - `app/studio/` (new)
   - `app/gallery/page.tsx` and `components/gallery/GalleryClient.tsx` (replaces the static versions)
2. Install the packages at current versions (these were the last pinned ranges - prefer the latest patched releases):
   ```bash
   npm install @sanity/client @sanity/image-url @sanity/vision next-sanity sanity
   npm install -D @sanity/cli
   ```
   Previous ranges: `@sanity/client ^7.8.1`, `@sanity/image-url ^1.1.0`, `@sanity/vision ^6.0.0`, `next-sanity ^13.1.0`, `sanity ^6.0.0`, `@sanity/cli ^8.21.0` (bumped by Dependabot).
3. Set env vars (e.g. `.env.local` and the hosting provider): `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, optionally `NEXT_PUBLIC_SANITY_API_VERSION`.
4. Remove `"paused-sanity"` from `exclude` in `tsconfig.json` and the `ignores` entry in `eslint.config.mjs`, then delete this folder and `lib/galleryImages.ts`.
5. Add the production domain to the Sanity project's CORS origins if it changed, then run `npm run build`.
