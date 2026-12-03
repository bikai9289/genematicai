# Upgrading an existing project

## 2026-12-03 Public navigation and SEO consistency

- Hide unfinished `/prompts` in desktop/mobile headers and the shared footer; keep noindex until reviewed content is available.
- Keep one shared application definition with catalog-derived offers; remove the separate pricing-page definition.
- Describe `/video-face-swap` as a face swap alternative with a brand-free heading. Portrait generation does not replace faces in existing videos.
- Sitemap dates change only for significant page changes, never on build/request.

## 2026-10-24 Payment atomicity, screened private uploads and public page follow-up

- Payment checkout, verified legacy paid-order repair, renewal, and provider refund writes now use `atomic()`. Subscription checkout and renewals require provider-reported amount/currency validation too. Replays from a different provider cannot fulfill an order. Renewal guards prevent duplicate or backward period advances. Provider-refunded orders use `refunded`, not `failed`.
- `settleCheckoutOrder` is again exported for integration tests. Tests use full amount/currency envelopes. SQLite test cleanup closes its client and retries Windows EBUSY deletion. HUF/TWD ledger precision is fixed at ISO two decimals despite ICU display changes; fractional whole-unit PayPal amounts are rejected rather than rounded.
- Task failure, timeout and credit restoration are bundled atomically. A late success cannot resurrect a refunded terminal task. This does not automatically audit or refund every historical failed task.
- Create private R2 bucket `genematicai-private-media` and bind it as `PRIVATE_MEDIA` (root wrangler config includes the binding). Keep public access disabled. Existing public buckets/assets are not deleted. Newly migrated generated media uses the private bucket on Workers; provider-hosted URLs remain subject to provider access and retention until migration completes.
- Enable Cloud Vision API with billing in your Google Cloud project. Set `GOOGLE_CLOUD_VISION_API_KEY` as a Worker Secret (or a local server env value). Restrict the key to Cloud Vision API. No browser/public configuration needs the key. Missing credentials, request failures, or incomplete/unknown verdicts reject new uploads with 503.
- Uploads now allow still JPEG/PNG/WebP, max 5 MiB per file, nine files and 20 MiB total. Animated inputs are rejected because a single-frame check cannot establish safety for all frames. Uploaded bytes are sent to Google SafeSearch before storage; adult or violence rated LIKELY/VERY_LIKELY is rejected (422). This is not age, consent, ownership or CSAM verification, and does not independently review generated outputs.
- Browser private reads require the owner session. Provider reads use one-hour HMAC grants scoped to an object; signatures are bearer credentials until expiry. Reference generation accepts only the caller's screened private uploads; older public/external references must be reuploaded. GET/HEAD support private reads; range requests support media playback. This is intentionally stricter than the former arbitrary reference URL contract.
- `/video-face-swap` stays at the same URL and embeds the actual image-to-video workspace, initially in image mode. It animates authorized portraits; source-video face replacement is not implemented. No URL/domain redirect is introduced.
- Removed all remaining route keywords tags, empty sameAs and FAQPage markup. Google discontinued FAQ rich results on May 7, 2026. Removed the manual hero preload (React already emits one). Pricing AggregateOffer is derived from the three current catalog packs. Starter recommends the Creator pack for the 750-credit example without duplicated zero-count warnings; one-video grammar and model-dependent resolution labels are corrected.

## 2026-10-24 Public page accuracy

- The built-in prompt guide moves from `/posts/8-best-nano-banana-2-prompts` to `/posts/4-nano-banana-2-prompts`; old URLs redirect permanently (301), preserving the active locale. Update external links when practical.
- Desktop and mobile navigation hide the empty Showcases destination. Its existing noindex policy remains; restore navigation and indexing together only after reviewed content is available.
- Shared application markup no longer advertises a zero-dollar offer or a nonexistent site search. Home FAQ markup matches the visible questions; it does not promise Google FAQ rich results.
- All credit packs show Seedance 2.5 costs and separate whole-pack quantities for 480p, 720p and 1080p at five seconds. Starter explicitly warns that its 400 credits cannot cover one 750-credit 1080p clip. Prices and credit charging are unchanged.
- Sitemap dates represent known significant content changes only. Unknown dates remain omitted; do not replace them with request or build timestamps.

## 2026-10-23 Environment-only system configuration

- Migrate all active DB settings to deployment Variables/Secrets before deploying this change. Original setting names map to uppercase env names; app public values retain VITE\_ names. Run `pnpm exec tsx scripts/config-env-map.ts` for the complete name map (no values printed).
- `getAllConfigs()` reads Worker bindings first, process env second, then existing defaults. D1 config rows are ignored, not deleted. Retain an existing encryption key only while encrypted rollback backups are needed.
- Online config GET/POST, custom config and settings tests now return 410; corresponding Agent/MCP operations are removed. The old settings page contains only a retirement notice and is removed from navigation. Other admin functions remain available.
- Keep runtime-only deployment settings out of wrangler vars when Dashboard changes should survive deployments; keep*vars is enabled. Public VITE* values require a rebuild and must never contain private credentials.
- Use CUSTOM_CONFIG_JSON only for custom string keys; it cannot override predefined infrastructure settings. See `docs/operations/environment-configuration.md` for the migrated services and validation limits.

## 2026-10-23 Launch copy and reference consent

- Reference-image generation now requires `options.media_consent: true`, including first/last-frame references. API clients must collect an explicit rights declaration. Missing declarations return `MEDIA_CONSENT_REQUIRED` before new credits are consumed. This records a declaration; it does not verify ownership or replace safety screening.
- Main image/video workspaces collect a checkbox before reference upload. Other generation entry points ask for confirmation before submitting references. Text-only generation remains available without a reference declaration.
- The default Seedance workspace resolution and pricing examples are now 480p. Existing task charges and balances are unchanged. At 140 credits per 5-second clip, the 400-credit pack covers two such clips.
- Payment enable flags are server-rendered for consistent pricing CTAs. No keys are exposed by this loader field. The social card now uses a 1200x630 PNG.
- Terms use the support address and accurately describe currently implemented safeguards. The portrait guide explicitly states that source-video face replacement is not implemented. Independent input/output screening, sample moderation and deferred credit settlement are not introduced by this change.

## 2026-10-23 — Launch credit packs and model pricing

- New USD-only products: genematic_starter_v2 ($9.99/400), genematic_creator_v2 ($24.99/1100), genematic_studio_v2 ($49.99/2300). Each expires 365 days after purchase. Existing product IDs and expiry rules remain intact for historical orders and fulfillment.
- Update Creem/Waffo product mappings for the new IDs and exact USD amounts before enabling checkout. New packs have no CNY price, so Alipay/WeChat are unavailable for these packs.
- Deploy frontend and backend together: Seedance 2.5 costs 28/60/150 credits per second at 480p/720p/1080p; Nano Banana Pro costs 18 credits at 1K/2K and 24 at 4K. These generation rates apply to all balances; communicate rate changes to existing customers before deployment. In-flight tasks retain their recorded charge.
- No automatic trial grants, subscription, permanent file storage or priority support is introduced. Failure refunds continue through existing atomic credit flows.

## 2026-10-22 — KIE request and billing alignment

- Redeploy server and frontend together. Nano Banana Pro now calls the actual Pro model, so provider costs may differ from the former ordinary Nano Banana mapping.
- Seedance 2.5 now forwards first/last frame images. KIE Kling and Wan 2.7 offer only 720p/1080p; unsupported video resolutions are rejected before billing instead of silently upgraded.
- The admin KIE test uses Nano Banana Pro and respects the configured base URL. A submitted task still requires completion checking.

## 2026-10-22 Public controls and dance page follow-up

- Locale selectors now render crawlable native links before hydration, preserving the current path and query. Theme toggles no longer render a disabled placeholder.
- Replace the empty footer showcase link with the dance workspace, remove the remaining unverified generation-time promise, and remove legacy preview/footer styling.
- Dance pages now include localized steps, six FAQs, matching FAQ structured data, Twitter metadata, hreflang, and a page-specific preview title. Both LLM index files include the new route.

## 2026-10-22 Production domain and email verification

- Rebuild with `VITE_APP_URL=https://genematicai.com` and `AUTH_URL=https://genematicai.com`; runtime-only changes cannot update client metadata.
- Bind both the root and www domains. Public pages on www and the legacy Worker hostname redirect permanently to the root domain; API endpoints retain their original host.
- Auth now loads merged environment and database configuration. Enable `email_verification_enabled` only with a working mail provider; new password accounts must verify before signing in.
- Set `RESEND_REPLY_TO=support@genematicai.com` for authentication and test email replies.
- Remove unverified render-time claims and the template comparison; add a dance prompt workspace without claiming choreography transfer.

Read this when a project built from this template pulls newer template code.
Entries are newest first. Apply **every entry dated after the template version
the project last pulled**, oldest of those first.

## 2026-10-18 — Terms and homepage consistency

- Restore the video generator Chinese sitemap alternate after the latest public check confirmed a non-redirecting Chinese page.
- Replace the template reporting and appeal addresses in both terms pages with the owner-approved public mailbox, remove unsupported music service references, and update their revision date.
- Send the homepage photo creation CTA to the video workspace and list the two current model names in the pricing badge.

## 2026-10-18 — Public hreflang verification

- Restore the verified Chinese face-swap alternate in the sitemap. Temporarily omit the video generator Chinese alternate following the public redirect report; local SSR alone does not establish a valid production hreflang target.
- Remove the unsupported background-removal keyword from root metadata and describe the homepage gallery as examples to be published. Empty gallery routes retain their existing noindex metadata.

## 2026-10-18 — Video page rendering and localized articles

- Add the missing video form translations in every locale; undefined Paraglide functions crash SSR. Run `node --import tsx --test tests/video-generator-translations.test.ts` after changing the video workspace.
- Video generator now supplies localized metadata and canonical URLs.
- The unverified Wan 2.7 announcement is removed (404 in both locales); the retained prompt guide has complete Chinese content and localized canonical URLs.
- Public copy and output usage terms no longer promise unverified resolution, frame rate, rendering speed, or blanket commercial rights.

## 2026-10-18 — Public content and indexing

- `/blog` now redirects permanently to `/posts`, preserving the current locale.
- `/prompts` and `/showcases` are temporarily noindex and excluded from the sitemap until they contain published content.
- Static article metadata uses `updatedAt` and JSON-LD `dateModified`; remove unsourced publication dates when porting custom posts. The four-prompt guide keeps its old URL for existing links.

## How to upgrade (every time)

1. **Find the baseline.** The last template commit the project took. Check
   `git log` for a `Template-sync:` trailer. If there isn't one, use the date of
   the last template pull.
2. **Bring the code over.** Merge or cherry-pick the template changes. When a
   file conflicts, keep the project's own changes, but re-apply the template's
   fixes inside it. Never keep the project's old copy of one service while
   taking the template's new copy of a service that depends on it, or the build
   breaks. Pairs that must move together are listed in each entry.
3. **Port the schema by hand.** `src/config/db/schema.ts` is the project's
   gitignored working copy, so pulling does not update it. Diff the template's
   `schema.<dialect>.ts` against the previous version and copy the new
   columns and tables into `schema.ts`.
4. **Apply the schema.**
   - Dev: `pnpm db:push`.
   - Production: `pnpm db:generate`, review the SQL, then `pnpm db:migrate`.
   - Cloudflare D1: re-run `/deploy-cloudflare`. Its Phase 4 generates and
     applies migrations.
5. **Register new permissions.** Run `pnpm admin:token sync-permissions`. It
   adds missing `admin.*` permission rows and never changes role assignments.
   Re-running `/deploy-cloudflare` does **not** do this, because it skips RBAC
   once roles exist. For remote D1, run the command against the local D1 copy
   and apply the `INSERT OR IGNORE` dump, the same way Phase 4.5 of that skill
   does. `super_admin` holds `*` and works without this step. You only need the
   new rows to grant new permissions to other roles.
6. **Install and verify.** Run `pnpm install`, `pnpm build`, and the
   `pnpm test:*` scripts. On Workers, also run `pnpm cf:build`.
7. **Record the sync.** End the upgrade commit with
   `Template-sync: <template sha>`.
8. **Hand over what code can't do.** Some items need the project owner:
   deployment env vars, running migrations on production, re-entering
   secrets. List every such unchecked item to the user when the upgrade is
   done, with the exact value to set (e.g. `PLAUSIBLE_SCRIPT_HOSTS=stats.example.com`,
   taken from the project's own settings), not just a link to this file.

When you change the template itself, add an entry here for anything an
existing project must act on. That covers schema, env vars, renamed or removed
exports, permission codes, and behavior that changes for end users.

---

## 2026-10-12: Activity timeline, product events, admin password reset

### Action required

- [ ] **Schema**: one new table, `user_event` (product events). Port it into
      `schema.ts` from the template for your dialect and apply it (steps 3–4).
      Nothing existing changes.
- [ ] **Permissions**: run step 5 to register `admin.passwords.reset`.
- [ ] **Self-hosted Plausible** (only if admin Settings → Analytics → Plausible
      script URL is a full URL on a host other than `plausible.io`): set the
      server env var `PLAUSIBLE_SCRIPT_HOSTS` to that host, e.g.
      `PLAUSIBLE_SCRIPT_HOSTS=stats.example.com`. On Workers put it in
      wrangler `vars`; on Docker/Node in the container or server env. A
      restart or redeploy is enough. Until it is set, the script does not load
      and saving that URL is refused. This replaces the build-time
      `VITE_PLAUSIBLE_SCRIPT_HOSTS` from 2026-10-11, which still works.
      Same-site proxy paths like `/js/script.js` need nothing.

### New, no action needed

- **Settings save** only validates fields that changed, so a stored
  Plausible URL that no longer passes no longer blocks saving the rest of
  the tab (e.g. the Google Analytics ID). The save error names the host to
  add.

- **Product events**: register kinds in `src/config/events.ts`. Record them
  with `recordEvent()` (`@/modules/events/service`) on the server, or with
  `track()` (`@/lib/track`) from the browser for kinds marked
  `client: true`. Browser reports go through `POST /api/events`, which is
  signed-in only, same-origin only, rate-limited, and capped to a small flat
  detail. `PricingTable` reports `plan_selected`. See AGENTS.md → "Product
  events".
- **Custom timeline sources**: `src/server/admin/timeline-sources.ts` plugs
  rows from the project's own tables into the timeline.
- User detail page: an "Activity" timeline (`users_timeline`,
  `GET /api/admin/users/timeline?userId=`, `users.read`). Built-in events
  come from existing tables, so existing history shows up right away: sign-up,
  orders created, paid, closed and refunded, subscriptions, credit grants and
  charges, AI tasks and tickets. It shows oldest first by default, with a
  toggle. Each row opens its record. The subscriptions and credits admin pages
  now accept `?search=`.
- Admin users list: "Set password" in the row menu
  (`users_set_password`, `POST /api/admin/users/password`). It needs the
  dedicated `admin.passwords.reset` code, which sits outside `admin.users.*`
  so the `admin` role does not pick it up; only `super_admin` has it unless you
  grant it (run step 5 to register the row). It signs the user out everywhere,
  adds an email/password login for OAuth-only users, refuses agent API keys,
  and refuses users whose roles exceed the caller's permissions. The row menu
  is also wider so labels no longer wrap.

---

## 2026-10-11: Atomic writes on D1, payment hardening, Agent API

### Action required

- [ ] **Schema** (additive only, nothing is dropped). Port these into
      `schema.ts`, then apply them (steps 3–4):
  - `user.type`: text, not null, default `'user'`. Agent accounts use `'api'`.
  - `apikey.type`: text, not null, default `'user'`. Agent keys use `'admin'`.
  - `apikey.expires_at`: nullable timestamp_ms. Null means the key never expires.
  - `order.refund_amount`, `order.refunded_at`, `order.refund_result`.
  - The new table `admin_execution`.
  - The `utm_*`, `referrer` and `country` columns on `user`, if the project
    predates them.
- [ ] **Alipay / WeChat Pay**: every product sold through them needs
      `cnyPriceInCents` in `src/config/pricing.ts`. Without it those providers
      now refuse the product. Previously a USD price was silently charged as CNY.
- [ ] **Dependencies**: run `pnpm install`. better-auth is now `^1.7.7`, and
      `seroval`/`seroval-plugins` are pinned to `1.6.8` through pnpm overrides.
- [ ] **Permissions**: run step 5. New codes include `admin.payments.refund`
      and the analytics and agent operations.
- [ ] **Self-hosted Plausible**: superseded by the 2026-10-12 entry (runtime
      `PLAUSIBLE_SCRIPT_HOSTS`, no rebuild). Old text kept for reference: if
      `plausible_src` is a full URL on a host
      other than `plausible.io` (e.g. `https://stats.example.com/js/script.js`),
      add that host to `VITE_PLAUSIBLE_SCRIPT_HOSTS` (comma-separated, exact
      hostnames) and **rebuild**. It is a `VITE_` var, so it is baked into the
      client bundle: put it in `.env.production` or the build environment.
      Setting it only at runtime (or only in wrangler `vars`) does not work.
      Without it the script silently stops loading; the stored setting is kept
      and works again once the host is listed. Also switch any `http://` URL to
      `https://`. Same-site proxy paths such as `/js/script.js` keep working
      with no change.
- [ ] **Initial role**: if `initial_role_name` in admin settings points at a
      role that grants admin access, point it at a non-admin role. Otherwise new
      signups get no role (see "Behavior changes").
- [ ] **Optional data repair (D1 deployments only).** Before this change, a
      write that failed halfway on D1 could leave an order marked paid with no
      credits. Find such orders:
  ```sql
  SELECT o.order_no, o.user_id, o.credits_amount FROM "order" o
  WHERE o.status = 'paid' AND o.credits_amount > 0
    AND NOT EXISTS (SELECT 1 FROM credit c
      WHERE c.order_no = o.order_no AND c.transaction_type = 'grant');
  ```
  Grant the missing credits from the admin console after checking each one.

### Breaking code changes (only if the project calls these directly)

- `deductForRefund(...)` was replaced by `planDeductForRefund(...)`, which
  returns `{ deducted, steps }`. Run the steps with `atomic()`.
- `consume(...)` no longer accepts `tx`. To charge credits together with your
  own writes, use `planConsume(...)` and put its `steps(q)` into the same
  `atomic()` call. `src/modules/ai-tasks/service.ts` shows how.
- `enforceMinIntervalRateLimit` no longer reads cookies. Passing `extraKey`
  now keys the limit to that value, the user id, **instead of** the IP.
- **Move these together:** `src/core/db/atomic.ts`,
  `src/modules/credits/service.ts`, `src/modules/payment/service.ts` and
  `src/modules/ai-tasks/service.ts`.

### Behavior changes users may notice

- **OAuth linking**: signing in with Google or GitHub no longer attaches to an
  existing password account whose email was never verified. This closes the
  pre-registration account takeover.
- **Endpoint secrets**: changing `openai_base_url`, `anthropic_base_url` or
  `r2_endpoint`, `telegram_api_base` or `notify_webhook_url` in settings now
  requires re-entering the matching secret.
- **Uploads**: at most 10 files and 20 MB per request, 10 MB per file. Only
  jpg/png/webp/gif/avif/heic are accepted. SVG is refused because it can carry
  script, and the stored extension comes from the MIME type, never the filename.
- **Rate limits**: requests are now limited per IP, and per user once signed in.
- **Initial role**: a role that grants admin access (`*`, `admin.*`) can't be
  set as `initial_role_name`, and signup also re-checks it. If an existing
  project already points `initial_role_name` at such a role, new users now get
  no role at all (an error is logged). Point it at a non-admin role.
- **Payment test amount**: `<provider>_test_amount` now applies only to users
  with `admin.access`. Everyone else pays the catalog price.
- **Credits**: `consume` rejects amounts that aren't positive integers, and
  fails with "insufficient credits" instead of under-deducting when the
  balance runs out mid-way.
- **Refunds**: refunding requires `admin.payments.refund`. Only `super_admin`
  holds it by default; the `admin` role no longer picks it up through
  `admin.payments.*`.
- **Admin order edit**: the status can only go from an unpaid order
  (`created`/`pending`) to `failed`. Paid, refunding and refunded states change
  only through checkout and refunds. Before this, moving a paid order back to
  pending let the next payment notification grant its credits again.
- **Checkout settlement** additionally requires `paid_at` to be empty and no
  existing grant for the order. New grants use `transaction_no =
grant_<orderNo>`, so the unique index allows one grant per order. Older
  rows keep their numeric transaction numbers.
- **Alipay / WeChat**: notifications are checked against the configured
  `app_id` / `mchid` and the order amount. Mismatches are rejected.
- **Embed IDs are validated**: `google_analytics_id`, `adsense_code`,
  `crisp_website_id`, `tawk_property_id`, `tawk_widget_id` must match their
  provider's format (see `src/lib/embed-ids.ts`), and `plausible_src` must be
  a same-site path or an https URL on `plausible.io` or on a host listed in
  the deployment env `PLAUSIBLE_SCRIPT_HOSTS` (since 2026-10-12; previously
  the build-time `VITE_PLAUSIBLE_SCRIPT_HOSTS`). Bad values are refused on save. Values already stored in the
  database that don't match are no longer rendered, so check these settings
  after upgrading.
- **Checkout return page**: after a successful payment the user now lands on
  `/settings/payments` by default (pricing block, `PricingTable`, and the
  checkout/callback fallbacks). If the project pointed it somewhere else on
  purpose, keep its own `callbackUrl`.
- **Admin search**: the search boxes on users, payments, subscriptions, credits,
  tickets and invite codes are case-insensitive on every database. They also
  match the account's email and name, and an exact user ID. Subscription search
  used to be ignored by the API; it now filters.

### New, no action needed

- `atomic()` / `guard()` in `src/core/db/atomic.ts`. See AGENTS.md
  → "Atomic writes".
- Admin Agent API (`/admin/agent`), the conversion funnel, overview KPIs and the
  `analytics_report` operation. See `docs/admin-agent.md`.
- `src/lib/sql-search.ts` for admin list search.
- `src/components/user-cell.tsx` (`UserCell`): avatar + name + email that
  links to `/admin/users/$id`. Payments, subscriptions, credits and tickets
  open it in a new tab.
- Admin users list: ID column with copy, effective roles column, and a
  `utm_source` filter (`users_sources` operation, `GET /api/admin/users/sources`,
  `users.read`). The subscriptions and credits list APIs now also return
  `userName` / `userImage`.

## Database sync script credentials

`scripts/sync-remote-to-local.ts` now requires `REMOTE_DATABASE_URL` in the process environment. Hardcoded source database credentials have been removed. Rotate any credentials previously committed; removing them from the current code does not revoke them.
