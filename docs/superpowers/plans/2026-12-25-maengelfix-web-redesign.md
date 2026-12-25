# maengelfix web redesign implementation plan

> Required sub-skill: executing-plans, verification-before-completion.

Goal: Implement approved B in the current separate web-client checkout, only for local review. Architecture: add reusable scoped React marketing/header component and stylesheet; preserve current App routing, billing/pricing text, legal documents and functional workspace. Use static SVG architectural illustration, reused existing actual brand mark. Tech: React/Vite, Node test, CSS, no new dependencies. Spec: docs/superpowers/specs/2026-12-25-maengelfix-web-redesign-design.md.

## Global constraints

- Exact lowercase UI brand, no use of unrelated website. No production services, account registration, purchase, or DB.
- Existing login, private/management registration and signed-in app destinations, all guide and legal routes remain intact; all legal copy and tariffs preserved.
- Mark sample content explicitly, no customer counts, testimonials, false promises, no scope changes to offline outbox.
- Keyboard, mobile responsive layout and reduced motion supported; shared CSS changes visual properties only in authenticated surfaces.

## Task 1

- [ ] Write `client/tests/landing-redesign.test.js` SSR regression checking components, labels, real store / entry paths, DE/EN, existing pricing/legal and unchanged route selection.
- [ ] Run test (RED because component absent). Implement `client/src/PublicMarketing.jsx` and `client/src/public-design-v3.css`, import scoped CSS in `main.jsx`, replace only old public header and landing hero markup, keep pricing/legal contents and route logic.
- [ ] Run test GREEN, existing client tests and `npm run build`. Review `git diff` against base and check untouched server/native/SEO functionality.
- [ ] Serve preview-only Vite build at 127.0.0.1:3110; verify local routes/assets. Test desktop/mobile actual browser where supported, do not submit forms or authenticate. Report limitation if real browser testing unavailable; user has Safari visual preview.
- [ ] Commit only known redesign files locally on separate branch, never publish.

## Account recovery regression fix

The existing forgot-password component, token-bearing reset route and email-verification page were not dispatched by App. Restore all three routes before the landing fallback; use the existing server endpoints without changes to backend authentication. The existing email-generated tokens are 32 random bytes, base64url-encoded (43 characters). Do not send an invalid token to the API. Clear client session state after successful reset; keep the server's session revocation unchanged. Do not copy tokens into canonical or Open Graph metadata.

Verification: 4 new recovery tests failed before implementation, then passed. Full client suite (44 tests), full server suite (43 tests with a separate disposable loopback PostgreSQL instance), and production Vite build passed. Local live HTTP and isolated SMTP sink verified new fictional registration, single-use verification, identical known/unknown reset response, real mail generation, no-store/noindex/no-referrer reset page, rejected weak password and unknown token, successful reset, denied token reuse, revoked session, denied old password, accepted new password. No real mail or production data used. Production release depends on its existing SMTP configuration and existing HTTPS `APP_ORIGIN` pointing to the correct MängelFix domain; do not copy any preview database, mail sink, or credentials into deployment.
