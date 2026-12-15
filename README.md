# Aster Property Advisors

Responsive real estate broker website MVP, currently in the frontend and mock-data phase.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. Property search, listing filters, sorting and property detail routes use realistic sample data in `src/lib/properties.ts`. Enquiries are saved in the current browser's local storage for this preview; they are not delivered to a broker yet.

## Planned backend configuration

The next integration phase will use `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and server-only `SUPABASE_SERVICE_ROLE_KEY`. Optional email notification configuration will use `BROKER_EMAIL` and a server-side email provider key. Do not add service-role or email provider credentials to client code.

## Current routes

- `/` — marketing homepage and property search
- `/properties` — searchable and filterable listing collection
- `/properties/[slug]` — property details and enquiry form
- `/admin` — broker dashboard preview
- `/admin/properties` — add and edit property listings

Property additions and edits currently save in the browser's local storage and appear in the public listings and property pages in that browser. Admin authentication, Supabase storage, database migrations and server-side enquiry delivery are planned for subsequent implementation phases.
