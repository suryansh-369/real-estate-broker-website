# Aster Property Advisors

Responsive real estate broker website for customers and property advisors, built with Next.js.

## Customer and admin links

When the local app is running, open:

- [Customer site](http://localhost:3000/) — browse and search listings.
- [Admin dashboard](http://localhost:3000/admin) — review enquiries and manage properties.

These are local development links, not public deployment URLs. Start the app with the instructions below. The source for the [customer pages](https://github.com/suryansh-369/real-estate-broker-website/tree/master/src/app) and [admin pages](https://github.com/suryansh-369/real-estate-broker-website/tree/master/src/app/admin) is available on GitHub.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Browse 28 sample listings in `src/lib/properties.ts`, covering multiple property types, locations, sale prices and rental rates. Filter and sort the collection, compare three or four similar listings at `/compare`, and estimate purchase EMIs from any for-sale property page. Customer enquiries are saved through `/api/enquiries` on the local server and appear in the admin inbox.

## Planned backend configuration

The next integration phase will use `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and server-only `SUPABASE_SERVICE_ROLE_KEY`. Optional email notification configuration will use `BROKER_EMAIL` and a server-side email provider key. Do not add service-role or email provider credentials to client code.

## Current routes

- `/` — marketing homepage and property search
- `/properties` — searchable and filterable collection of 28 sample properties
- `/properties/[slug]` — property details and enquiry form
- `/compare` — side-by-side comparison for up to four properties
- `/properties/[slug]#emi` — purchase EMI estimate for for-sale properties
- `/admin` — broker dashboard preview
- `/admin/properties` — add and edit property listings

Property listings are sample data, with admin edits stored in this browser preview. Customer enquiries are saved through `/api/enquiries` to a server-side JSON file and shown in the admin inbox. For deployment with multiple instances, move enquiry and property storage to a shared database and configure admin authentication.

## Full feature audit skill

This repository includes the Codex skill at `skills/test-everything/SKILL.md`. In Codex, open this project and invoke **`$test-everything`** to audit customer and admin workflows, fix in-scope defects, rerun available checks, and report verified results and limitations. The skill is guidance for an agent; it is not an npm command or standalone test runner.
