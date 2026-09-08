# Dokio landing site

Bilingual marketing site for Dokio, an Egyptian merchant commerce platform. Built with Nuxt 4, Vue, Nuxt UI 4 and Tailwind 4, with localized SEO, Takumi OG images, product demonstrations and scroll-triggered motion. It links to the merchant dashboard; it does not authenticate users or call the commerce API.

## Run locally

Use declared `pnpm@11.20.0` and preserve `pnpm-lock.yaml`. CI selects Node 22; check package-manager/dependency engine requirements. No `.env` is currently required.

```sh
pnpm install
pnpm exec nuxt prepare
pnpm dev --port 3002
```

Port 3002 avoids the sibling dashboard's usual 3000. Standalone `pnpm dev` uses Nuxt's default port. Visit `/` for Arabic RTL and `/en` for English LTR. Browser language detection is disabled; the site is intentionally light-themed.

Postinstall is a Linux esbuild permission workaround, not Nuxt prepare. Windows may need a compatible shell for `chmod ... || true`; address the hook rather than disabling all dependency scripts.

## Where to change things

| Source | Responsibility |
| --- | --- |
| `app/pages/index.vue` | Section order: Hero, Band, Journey, Platform, Egypt, CTA |
| `app/components/landing/` | Sections and illustrative dashboard/store/checkout panels |
| `app/components/app/` | Header/footer, logo, background and language navigation |
| `app/components/shared/` | Shared CTA/presentation primitives |
| `app/components/ui/` | Nuxt UI adapters; only layer allowed vendor `U*` tags |
| `i18n/locales/ar.json`, `en.json` | Marketing and SEO copy |
| `app/assets/css/main.css` | Tokens, typography, responsive styling and motion |
| `app/composables/`, `app/plugins/reveal.ts` | Navigation observers, counters and reveal motion |
| `app/utils/vendor.ts` | Merchant CTA destination (`VENDOR_URL`) |
| `app/utils/social.ts` | Social profiles |
| `app/app.vue`, `nuxt.config.ts` | Metadata, organization/software schema, locale/site config |
| `app/components/OgImage/Dokio.takumi.vue` | Share-image template |

Product screens, counts and animations are marketing demonstrations, not live telemetry. Confirm product claims before expanding copy; do not infer implemented payment/shipping/analytics capabilities from panels.

## Origins, SEO and integrations

Site origin `https://dokio.shop` is hardcoded in site/i18n/schema config and app schema data. CTAs use `https://vendor.dokio.shop/` through `VENDOR_URL`, including locally. Change the centralized helper deliberately when changing destinations.

SSR is enabled; route rules prerender `/`, `/en`, `/sitemap.xml` and `/robots.txt`. OG generation uses Takumi with Arabic/Latin font subsets. Google Analytics is configured to load on Nuxt ready; review collection behavior when changing tracking. Font/OG builds may need downloads or cached assets in an offline environment.

## Checks and production output

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm preview
```

CI runs lint/typecheck on push using Node 22, without build/browser tests. No automated behavior suite, deployment manifest or `generate` script exists. Validate the build against the intended host.

Check both languages, mobile/desktop, CTA/social links, section navigation, keyboard access and reduced motion. Preserve the no-JavaScript reveal visibility fallback in `app.vue`. For SEO changes inspect rendered titles/descriptions, canonical/hreflang, sitemap/robots and OG images in both languages.

Read [AGENTS.md](AGENTS.md) and `.cursor/rules/` for conventions. Parent [development](../DEVELOPMENT.md) and [testing](../TESTING.md) guides are available when sibling applications are checked out together.
