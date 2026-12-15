---
name: test-everything
description: Systematically test, improve, and validate every customer-facing and admin feature in a web application. Use when asked for a full feature audit, end-to-end test pass, or to fix all broken user workflows.
metadata:
  short-description: Audit and fix customer and admin features
---

# Test Everything

Audit and improve the complete customer and admin experience in the current application. Treat “everything” as every in-scope user-visible feature and its supporting server behavior, not merely a happy-path smoke test.

## Workflow

1. **Map the product.** Inspect project guidance, routes, components, data flow, APIs, storage, package scripts, and existing tests. Build a checklist of customer and admin features, including responsive layouts and shared workflows. Include sign-in/authorization when present. Do not assume a feature works because it renders.
2. **Establish a baseline.** Start the app using its documented workflow. Run the relevant existing unit, integration, lint, type, and build checks when available. Exercise pages in a real browser when tools allow. Record failures and reproduction steps before changing code.
3. **Test each feature.** Cover normal use, validation, empty/loading/error states, boundary values, navigation, refresh/persistence, and customer-to-admin data flow. Check keyboard and narrow-screen usability where applicable. Prefer observable behavior over tests that only inspect implementation details.
4. **Fix defects in scope.** Make the smallest complete fixes. Follow existing project patterns. Add or update regression tests for defects where the project has a suitable test framework. Do not weaken validation, hide failures, or replace meaningful behavior with placeholders. Protect user data and avoid destructive production actions.
5. **Re-run checks.** Repeat affected checks and run the broader available suite after fixes. Revisit each checklist item in the app. Distinguish verified behavior from unverified infrastructure or external integrations.
6. **Report evidence.** Summarize features exercised, fixes made, checks and outcomes, and remaining limitations. Never claim perfection or complete coverage without evidence; state what could not be exercised and why.

## Customer-side coverage

Inspect the actual product and adapt this list to available features:

- Entry pages, navigation, responsive layouts, links, calls to action, and page-not-found behavior.
- Search, filters, sorting, pagination or load-more, and combinations of controls.
- Detail pages, media, availability, price/formatting, and valid/invalid identifiers.
- Forms: required fields, formats, submission feedback, duplicate submissions, server errors, and durable storage or delivery.
- Persistence across reloads and sessions where promised.

## Admin-side coverage

Adapt to available admin capabilities:

- Access control and session behavior; never bypass authentication to make a test pass.
- Dashboard totals, filters, search, empty states, detail views, and customer-generated records.
- Create, edit, status transitions, validation, persistence, and public/customer-visible updates.
- Error recovery, stale data, concurrent updates when supported, and responsive/keyboard interactions.

## Boundaries

- Follow repository instructions and the user's explicit scope. “Test everything” authorizes reasonable local testing and in-scope fixes; it does not authorize production deployments, paid services, external messages, data publication, destructive production changes, or access/permission changes.
- Use test accounts and disposable data where possible. Do not expose secrets in logs, screenshots, commits, or reports.
- If the app needs credentials, unavailable external services, or a manual-only flow, continue independent checks and report the exact limitation rather than inventing a pass.
- Do not spend time testing generated/vendor files or unrelated infrastructure unless a user workflow depends on it.
