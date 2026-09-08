# Landing site working guidance

Read [README.md](README.md), check Git status and inspect the relevant section, translations and styles before editing. Preserve user changes and `.cursor/rules/` conventions.

- This is a Nuxt SSR marketing site, not the dashboard/storefront. Do not invent API endpoints or present product demos as live functionality.
- Use pinned pnpm and preserve its lockfile. Keep typed Vue `<script setup>`, auto-imports and existing ESLint style.
- Follow domain folders: `app/` for chrome, `landing/` for sections, `shared/` for reusable pieces, `ui/` for adapters and `OgImage/` for share templates.
- Use `Ui*` wrappers; only `components/ui/` may contain vendor `U*` tags. Preserve wrapper attrs/slots/events.
- Put visible/accessibility/SEO copy in both locale files. Preserve Arabic `/`, English `/en`, RTL/LTR and intentional light presentation.
- Keep CTAs in `utils/vendor.ts` and social links in `utils/social.ts`. Public config is not secret storage. Origin changes must cover Nuxt site/i18n/schema and app metadata consistently.
- Reuse CSS tokens and motion composables. Preserve reduced-motion finished states, observer cleanup, SSR-safe browser access and no-JS reveal fallback. Essential content needs a nonanimated fallback.
- Treat marketing metrics, order toasts and product panels as illustrative. Confirm claims against implemented behavior.
- For code changes run `pnpm lint`, `pnpm typecheck` and `pnpm build` when feasible; inspect both languages, responsive layouts, keyboard navigation and reduced motion. Metadata changes require rendered SEO/OG checks. No automated behavior suite exists.
- For docs-only changes verify links, claims and whitespace instead of rebuilding. Do not edit generated output or dependencies as source fixes.
- Report actual checks and limitations, including unavailable font/asset downloads. Keep README and rules aligned when workflows change.
