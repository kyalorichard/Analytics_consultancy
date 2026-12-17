# Richard Kyalo — Independent Data Science Consultancy

**Turning complex data into intelligent decisions.**

A premium responsive consultancy website built with Next.js, React and TypeScript.

## Capabilities
- Artificial intelligence and machine learning
- Advanced statistical analytics
- Geospatial analytics and Earth observation
- Data engineering and infrastructure
- Business intelligence and dashboards
- NLP, LLMs and intelligent applications
- MLOps and model lifecycle engineering

## Target audiences\nThe consultancy is positioned to serve research institutions and universities, development organisations and public-sector programmes, and private-sector businesses. Engagements are scoped to the organisation’s context and intended outcomes.\n\n## Portfolio case studies
The website includes six concise case-study summaries covering methane phenotype analytics, date-palm suitability modelling, Central Asian soil-erosion assessment, the EU SEE Early Warning Mechanism Dashboard, early-warning text analytics, and predictive health analytics. Descriptions are intentionally method- and deliverable-focused; client-sensitive details and quantitative results should be published only after verification and approval.

## Website pages
- `/` — consultancy homepage and service overview.
- `/case-studies` — expanded project case studies.
- `/insights` — research themes and analytical perspectives.
- `/engagements` — consultancy engagement models.\n- `/capability-statement` — downloadable consultancy capability statement.
- `/privacy` — privacy notice (requires owner review before production).

Set `NEXT_PUBLIC_SITE_URL` to the final canonical website origin in Vercel and local environments. It is used for canonical metadata and the sitemap. The current fallback is the Vercel project domain; replace it when a verified custom domain is connected.

## Enquiry management setup

The contact form posts to a server-side Next.js API route. Enquiries are stored in a private Supabase Postgres table and email notifications are sent through Resend. Server-side validation, a honeypot, same-origin checking, and a database-backed limit of five submissions per IP hash per 15 minutes are included. The raw IP address is not intentionally stored in the enquiry table.

1. Create a Supabase project and run `supabase/migrations/202612110001_create_enquiries.sql` in its SQL Editor.
2. Create a Resend account, verify the sending domain, and configure the sender address.
3. Copy `.env.example` to `.env.local` and fill in every value. Use a long random `RATE_LIMIT_SALT`.
4. Add the required environment variables to the Vercel project (Preview and Production as appropriate), then redeploy. The default notification recipient is kyalorichard11@gmail.com; set CONTACT_TO_EMAIL in Vercel only if you want to override it.
5. Submit a test enquiry and confirm that it appears in the private `enquiries` table and that the notification reaches `CONTACT_TO_EMAIL`.

The Supabase service-role key is server-only and must never be added to client-side code or committed as a real secret. No public enquiry-listing or admin endpoint is exposed; manage submissions through the authenticated Supabase dashboard until a separately authenticated admin interface is built. Complete and review `/privacy`, including retention, deletion and contact details, before public launch.

## Local development
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Validation
```bash
npm run typecheck
npm run build
```

GitHub Actions runs the TypeScript check and production build on pushes and pull requests targeting `development` and `main`.

## Production build
```bash
npm run build
npm start
```

## Deployment
The application uses Next.js standalone output. It can be deployed to a suitable Node.js host, a VPS or Vercel. Hosting will be selected after production requirements are reviewed.

## Launch checklist
1. Configure `RESEND_FROM_EMAIL` and `RESEND_API_KEY` in Vercel and verify the sending domain. The default enquiry recipient is kyalorichard11@gmail.com.
2. Replace the generic LinkedIn URL with the correct profile URL.
3. Add approved headshot, CV, publications and project screenshots.
4. Confirm project descriptions; publish only verified metrics and approved materials.
5. Complete the Supabase and Resend configuration above, test enquiry delivery, and review/publish the privacy notice.
6. Configure the final domain, analytics and production environment.

## Branch strategy
- `development`: active implementation and review.
- `main`: production-ready releases after review.
