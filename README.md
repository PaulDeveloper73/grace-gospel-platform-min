# Grace Gospel Church Platform

**Full-stack Christian content, church engagement, administration and digital giving platform**

| Project detail | Standard |
|---|---|
| Application | Grace Gospel Church Platform |
| Frontend | React 18, TypeScript, Vite, Tailwind CSS v3 |
| UI icons | Lucide React |
| Backend | Node.js, Express.js, TypeScript |
| Database | PostgreSQL |
| ORM and migrations | Prisma ORM |
| Data fetching | TanStack Query |
| Forms and validation | React Hook Form, Zod |
| Rich-text editor | TipTap |
| Charts | Recharts |
| Testing | Vitest, React Testing Library, Supertest, Playwright |
| Developer attribution | Developed by Ebeneza Tech Solution Ltd. |
| Document purpose | Project setup, development, administration, operations and production handover |

> **Production-readiness statement:** This README defines the target architecture, setup conventions and operational requirements for the full-stack application. Documentation alone does not prove that a feature, provider integration or deployment is implemented. Mark a capability as **Live / Verified** only after its frontend, API, database behavior, permissions and external integration (where applicable) have been tested in the target environment.

> **Repository transition note:** The earlier HTML/vanilla-JavaScript version is a browser-based prototype that uses Local Storage. It is not the production React/Express/PostgreSQL application. When the full-stack implementation is present, update the project tree and commands below to match the actual package scripts and deployment environment. Do not use prototype credentials or Local Storage records as production data.

---

## 1. Project overview

Grace Gospel Church Platform is designed to provide one connected digital environment for church information, Christian resources, visitor engagement, events, giving, advertising and administration.

It consists of two coordinated experiences:

1. **Public website** — a responsive website where visitors discover church information, articles, sermons, devotionals, Bible resources, ministries, programmes, events and ways to participate.
2. **Administration dashboard** — a secure management workspace where authorized staff maintain content, church activities, inquiries, donations, advertisements, users, website appearance, reports and operational settings.

Both experiences use the same backend API and PostgreSQL database. PostgreSQL is the authoritative source of application records. The browser must not be treated as the source of truth for users, permissions, content, payments, donations or inquiries.

### Core objectives

- Publish useful, accurate and regularly updated Christian content.
- Make church information, services, programmes and events easy to find.
- Provide secure prayer request and testimony workflows.
- Enable transparent donation and offertory workflows through verified payment providers.
- Generate and manage legitimate advertising and partnership inquiries.
- Give authorized administrators control over content, branding and website configuration.
- Protect private information and financial records.
- Provide reliable reporting, backups, monitoring and maintainable deployment operations.

## 2. Product principles

1. **One source of truth:** PostgreSQL stores authoritative application data.
2. **One connected platform:** The public website and admin dashboard use the same secured API and approved configuration.
3. **Security at the API:** Hiding a button in the frontend is not authorization. Every protected operation is checked on the server.
4. **Privacy by default:** Prayer requests, personal information, giving records and private inquiries are restricted unless an approved consent-based workflow makes information public.
5. **Accurate reporting:** Analytics, donations, payment statuses, email delivery and backup status must represent measured or verified outcomes.
6. **Recoverability:** Important records and media have defined backup, retention and restore procedures.
7. **Maintainable delivery:** Features are modular, validated, tested and documented.
8. **Accessible experience:** Public and administrative workflows should be usable on desktop, tablet and mobile, including keyboard and assistive-technology users.

## 3. Technology stack

Use compatible, supported versions and commit the package lockfile.

### Frontend

- React 18 and TypeScript.
- Vite for the frontend development server and production bundling.
- Tailwind CSS v3 for utility styling and the shared design system.
- Lucide React for consistent interface icons.
- React Router for route management.
- TanStack Query for server-state fetching, caching and invalidation.
- React Hook Form and Zod for validated forms.
- TipTap for structured rich-text editing.
- Recharts for administrative reporting charts.
- An SEO strategy appropriate for crawlable public content. Use server rendering or reliable pre-rendering where required; do not assume a client-only SPA is sufficient for all search-engine needs.

### Backend

- A supported Node.js LTS runtime.
- Express.js and TypeScript.
- Prisma ORM for typed database access and migrations.
- Zod validation at API boundaries.
- Argon2id for password hashing.
- Secure HTTP-only cookie-based sessions or a carefully implemented access/refresh-token design.
- Helmet, restrictive CORS configuration and rate limiting.
- Structured application logging with secrets and sensitive values redacted.

### Data, storage and operations

- PostgreSQL as the primary relational database.
- S3-compatible object storage or another durable storage provider for uploaded media.
- A transactional email service for real email delivery.
- A verified payment provider for live giving and transactions.
- A persistent background job queue when scheduled publishing, email delivery or recurring tasks require it.
- Docker / Docker Compose where useful for repeatable local and deployment environments.
- CI/CD for linting, type checking, tests, builds and controlled deployment.

Do not add infrastructure such as Redis, a job queue, a message broker or a second database without a defined requirement and an operational plan.

## 4. High-level architecture

```text
PUBLIC VISITORS                         AUTHORIZED ADMINISTRATORS
      |                                             |
      v                                             v
React Public Website                       React Admin Dashboard
      |                                             |
      +--------------------+------------------------+
                           |
                           v
                    HTTPS / REST API
                    Express + TypeScript
                           |
             +-------------+--------------+
             |             |              |
             v             v              v
       Authentication  Validation    Business Services
       & Authorization  (Zod)          & Workflows
             |             |              |
             +-------------+--------------+
                           |
                           v
                       Prisma ORM
                           |
                           v
                        PostgreSQL
                           |
          +----------------+----------------+
          |                |                |
          v                v                v
    Object Storage   Background Jobs   External Providers
    (images/files)   (email/schedules)  (payments/email/analytics)
```

### Request lifecycle

1. The user performs an action in the frontend.
2. The frontend validates input for usability and sends a request over HTTPS.
3. The API authenticates the user or applies the configured public-submission policy.
4. Server-side validation checks shape, types, lengths and allowed values.
5. Authorization verifies the user's role, permission, ownership and record scope.
6. The service layer applies business rules.
7. Prisma reads or changes PostgreSQL data, using a transaction for multi-record operations that must succeed or fail together.
8. The API returns a consistent response and correct HTTP status.
9. The frontend updates or invalidates affected TanStack Query data.
10. Important administrative or financial actions are recorded in the audit log.

## 5. Recommended repository structure

The following is the target monorepo layout. Keep the actual tree and this document synchronized as the project evolves.

```text
grace-gospel-platform/
├── apps/
│   ├── web/                         # React public website and admin dashboard
│   │   ├── public/
│   │   └── src/
│   │       ├── app/                 # App providers and bootstrapping
│   │       ├── assets/              # Local static assets
│   │       ├── components/          # Reusable UI components
│   │       ├── features/            # Feature-oriented frontend modules
│   │       ├── hooks/               # Shared hooks
│   │       ├── layouts/             # Public and admin layouts
│   │       ├── pages/               # Route-level pages
│   │       ├── routes/              # Route definitions and guards
│   │       ├── services/            # API client and service functions
│   │       ├── store/               # Client-only shared state
│   │       ├── styles/              # Tailwind and global styles
│   │       ├── types/               # Frontend types
│   │       └── utils/               # Safe shared utilities
│   └── api/                         # Express API
│       ├── prisma/
│       │   ├── migrations/
│       │   ├── schema.prisma
│       │   └── seed.ts
│       └── src/
│           ├── config/              # Environment and provider config
│           ├── controllers/         # HTTP request/response handlers
│           ├── middleware/          # Auth, permissions, errors, rate limits
│           ├── routes/              # Versioned API routes
│           ├── schemas/             # Zod validation schemas
│           ├── services/            # Business logic
│           ├── repositories/        # Database access when separated
│           ├── integrations/        # Payment, email, analytics, storage
│           ├── jobs/                # Background and scheduled jobs
│           ├── utils/               # Backend utilities
│           ├── app.ts               # Express application
│           └── server.ts            # Runtime startup and shutdown
├── packages/
│   └── shared/                      # Shared types, constants and schemas
├── infrastructure/                 # Docker, proxy, deploy and scripts
├── docs/                            # Architecture, API, security, runbooks
├── .env.example                     # Safe configuration template
├── .gitignore
├── docker-compose.yml
├── package.json
├── package-lock.json                # Or the selected package manager lockfile
└── README.md
```

Use feature-oriented modules and keep controllers thin. Avoid placing database logic, validation, authorization and business rules in one large route file.

## 6. Main application modules

| Module | Public experience | Administration responsibilities |
|---|---|---|
| Home | Church introduction, featured resources, announcements and calls to action | Configure homepage sections, order and visibility |
| About and leadership | Mission, vision, church profile and leadership | Maintain approved profile and leadership content |
| Posts and articles | Read, search, browse categories and tags | Draft, edit, review, schedule, publish and archive |
| Sermons | Browse audio/video teachings and preacher information | Manage sermon metadata, media and publication |
| Devotionals | Read devotional content | Create, review and schedule devotionals |
| Bible verses | View featured or daily Bible verses | Manage verse records and display schedules |
| Ministries | Discover ministry information | Maintain ministry profiles and contact details |
| Events | View upcoming and past events; register where enabled | Create events, manage capacity and registration lists |
| Programmes | View church programmes and schedules | Maintain recurring or one-off programmes |
| Announcements | Read published notices | Create, schedule and expire announcements |
| Prayer requests | Submit requests using clear privacy choices | Review private submissions and follow-up status |
| Testimonies | Read approved public testimonies | Review consent, moderate and publish submissions |
| Donations and offertory | View giving information and initiate supported payments | Reconcile verified transactions and campaigns |
| Advertising | View packages and submit inquiries | Manage advertisers, creatives, placements and campaigns |
| Contact and inquiries | Submit inquiries | Assign, track, respond to and close inquiries |
| Newsletter | Subscribe and unsubscribe | Manage consent, lists and provider delivery status |
| Media library | Display approved public media | Upload, organize, caption and manage media |
| Branding and settings | Render configured identity and contact details | Manage logos, colours, menus, footer and sections |
| SEO | Search-engine metadata and indexable pages | Manage metadata, redirects, sitemap and indexing controls |
| Analytics and reports | No private reporting interface | View real configured metrics and export authorized reports |
| Users and permissions | Optional public accounts, if enabled | Manage staff users, roles, permissions and sessions |
| System operations | Public health information only where appropriate | Authorized health, integration, logs and backup controls |

All pages and modules must be backed by a defined workflow and permission. Do not expose empty menu items as completed functionality.

## 7. User roles and access control

Use role-based access control (RBAC) with granular permissions. Assign only the minimum access required for a person's work.

### Recommended roles

| Role | Typical access |
|---|---|
| Super Administrator | Full platform configuration, user/role administration, integrations and system operations |
| Administrator | Day-to-day administration across approved modules; high-risk system actions may be restricted |
| Content Editor | Review and publish content, manage categories, media and editorial workflow |
| Author | Create and edit own drafts; publish only when explicitly granted permission |
| Events Manager | Manage events, programmes and registrations |
| Finance Manager | Access donation and transaction records, reconciliation and authorized finance reports |
| Advertising Manager | Manage packages, advertisers, ad creatives, campaigns and advertising leads |
| Moderator | Moderate comments, testimonies and community submissions within assigned scope |
| Support Staff | Handle assigned inquiries and support tasks without access to unrelated private or financial data |

### Permission requirements

- Enforce permissions on every protected API endpoint.
- Check record ownership and scope, not just module-level access.
- Restrict role and permission changes to authorized administrators.
- Require stronger controls or re-authentication for high-risk operations where appropriate.
- Revoke sessions when an account is disabled or access is removed.
- Log role changes, account changes, exports, deletions, payment adjustments and configuration changes.
- Do not treat frontend route guards as a security boundary.

Use explicit permission names such as `posts.create`, `posts.publish`, `prayer_requests.view_private`, `donations.reconcile`, `users.manage_roles` and `settings.manage`.

## 8. Content and publishing workflow

### Recommended article lifecycle

```text
Draft -> In Review -> Approved -> Scheduled -> Published -> Archived
                  \-> Changes Requested -> Draft
```

Not every content type needs every status, but each must have a documented lifecycle.

### Publishing requirements

- Validate title, slug, content and required metadata.
- Prevent duplicate slugs within the applicable route scope.
- Assign an author and relevant categories/tags.
- Support a featured image and meaningful alternative text.
- Support preview before publication.
- Store SEO title, description and social sharing metadata.
- Record publication and update timestamps.
- Keep a revision history for important editorial content where required.
- Make scheduled publication a server-side job, not a browser timer.
- Ensure draft, scheduled and archived content is not returned by public APIs.
- Sanitize rich-text HTML or render a safe structured representation to prevent stored XSS.
- Invalidate relevant caches when content is published, updated or unpublished.

## 9. Events and registrations workflow

### Event lifecycle

```text
Draft -> Published -> Registration Open -> Registration Closed -> Completed / Cancelled
```

Each event should support a title, summary, full description, start/end time, timezone, venue or online access details, capacity (if applicable), registration deadline, contact information, image, status and SEO metadata.

Operational rules:

- Validate date order and timezone.
- Prevent registrations after closure or capacity has been reached.
- Prevent duplicate registrations according to the chosen identity rule.
- Protect participant contact details from public access.
- Record cancellation and attendance status where required.
- Send confirmations only after the email provider accepts the delivery request; track later delivery/bounce status when supported.
- Export participant data only to users with the relevant permission.

## 10. Prayer request and testimony privacy

### Prayer requests

Prayer requests should be private by default. A submission may include a name or anonymous option, request text, optional contact information, preferred follow-up method and a clearly explained privacy choice.

- Do not publish a request automatically.
- Restrict access to specifically authorized staff.
- Do not display contact details in public views.
- Record any consent to share a request separately from the request itself.
- Provide a controlled status workflow such as `New`, `In Review`, `Assigned`, `Follow-up`, `Closed` and `Deleted/Retention Expired`.
- Avoid collecting unnecessary sensitive information.
- Define retention and secure deletion rules with the church's responsible data owner.

### Testimonies

- Explain whether a submission may be published and where it may appear.
- Capture explicit publication consent when needed.
- Support anonymous display without exposing the submitter's identity.
- Require moderation before public publication.
- Store approval details and publication status.
- Allow correction or withdrawal requests through an approved process.

## 11. Donations, offertory and financial controls

Financial functionality must be implemented with verified provider integrations and auditable records.

### Transaction lifecycle

```text
Initiated -> Pending Provider Confirmation -> Verified Success
                                         \-> Failed / Expired
Verified Success -> Refund Requested -> Refunded (where supported)
```

### Mandatory rules

- A browser redirect or client-side success message is never proof of payment.
- Verify provider callbacks/webhooks using the provider's documented signature or authentication mechanism.
- Store provider transaction references and preserve an immutable transaction history.
- Use idempotency to prevent duplicate processing.
- Reconcile provider records against application records.
- Use database transactions for related financial updates.
- Distinguish donation intentions, manual records, pending payments and verified payments.
- Restrict financial data to authorized roles.
- Do not store card numbers, PINs or authentication secrets.
- Record adjustments, refunds and manual reconciliation with actor, reason, timestamp and evidence/reference.
- Do not issue a receipt that claims payment was completed until payment is verified.

The selected provider, supported payment methods, currencies, fees, settlement timelines and production requirements must be confirmed before launch. Store provider secrets only in the server environment or approved secret manager.

## 12. Advertising and commercial inquiries

### Advertisement lifecycle

```text
Draft -> Submitted -> Under Review -> Approved -> Scheduled -> Active -> Expired / Paused
```

Each campaign should have an advertiser, approved creative, placement, destination URL, start/end dates, status and any contractual or pricing details required by the church's process.

- Validate creative dimensions, file types and file sizes.
- Validate destination URLs and restrict dangerous schemes.
- Do not publish unapproved advertisements.
- Automatically stop or hide expired campaigns through a reliable server-side process.
- Record measured impressions and clicks using a defined tracking method.
- Exclude known bot traffic where practical and document the measurement rules.
- Provide reports based on recorded events, not invented statistics.
- Keep advertiser contact data restricted to authorized staff.

Advertising inquiries should move through statuses such as `New`, `Contacted`, `Qualified`, `Proposal Sent`, `Won`, `Lost` and `Closed`, with internal notes and follow-up history.

## 13. Inquiries, email and newsletter operations

### Inquiry management

Supported inquiry types may include general contact, advertising, partnership, event, ministry, support and donation inquiries.

Each inquiry should include the minimum necessary contact details, submission source, consent state, status, assignment, timestamps and follow-up notes.

- Validate and sanitize submissions server-side.
- Apply spam protection and rate limits.
- Do not expose inquiry records through public endpoints.
- Restrict exports and assignment functions by permission.
- Configure retention and deletion rules.

### Email delivery

Use a transactional email provider. Keep templates branded and accessible. Common messages include:

- Contact submission acknowledgement.
- Event registration confirmation.
- Password reset and account verification.
- Prayer request acknowledgement where requested.
- Advertising inquiry acknowledgement.
- Donation receipt after verified payment.
- Administrator alerts.
- Newsletter confirmation and unsubscribe messages.

Track provider message IDs and delivery, bounce or failure events where the provider supports them. An API request being accepted is not proof that an email reached the inbox.

Configure the sending domain's SPF, DKIM and DMARC records using the actual email provider's instructions. Protect unsubscribe preferences and do not send marketing messages without a valid consent basis.

## 14. Media management and storage

Use durable object storage or another production-persistent storage provider for images, audio, documents and other uploads. PostgreSQL should store media metadata and references, not large file binaries.

Requirements:

- Validate extension, MIME type and actual file format.
- Enforce size and dimension limits.
- Generate safe, non-guessable object names.
- Scan files for malware where supported and appropriate.
- Re-encode or optimize images where appropriate.
- Generate thumbnails and responsive variants.
- Store alt text, captions, owner, visibility and usage references.
- Protect private attachments with authorization or short-lived signed URLs.
- Prevent path traversal and arbitrary file execution.
- Define deletion behavior for media referenced by published content.
- Back up media independently of the database.

Local filesystem storage may be used during development, but it must be persistent and appropriately backed up if used in production. Confirm that deployment does not erase uploads during application replacement or scaling.

## 15. Branding and website configuration

Manage configurable website identity through the admin dashboard and store approved settings in PostgreSQL.

Recommended settings:

- Church/platform name and tagline.
- Primary, secondary, light and dark logos.
- Favicon.
- Primary, secondary, accent and neutral colours.
- Typography choices supported by the design system.
- Header and footer configuration.
- Navigation menus.
- Social media links.
- Official contact details.
- Homepage section visibility and ordering.
- Homepage banners and featured resources.
- Copyright statement.
- Developer attribution.
- SEO defaults.
- Analytics configuration identifiers.

Validate URLs, colours, image types and text lengths. Preview changes before publishing where practical. Public configuration endpoints must return only fields safe for public display; never return secrets or private integration settings.

**Developer attribution:** Display “Developed by Ebeneza Tech Solution Ltd.” in an appropriate footer or About section. The church/platform's legal ownership and official contact details must be confirmed and configured by the authorized owner. Do not invent physical addresses, phone numbers, email addresses or legal claims.

## 16. API conventions

Use a versioned REST API, for example `/api/v1`.

Recommended resource groups:

```text
/api/v1/auth
/api/v1/users
/api/v1/roles
/api/v1/permissions
/api/v1/dashboard
/api/v1/posts
/api/v1/pages
/api/v1/categories
/api/v1/tags
/api/v1/sermons
/api/v1/devotionals
/api/v1/bible-verses
/api/v1/ministries
/api/v1/events
/api/v1/event-registrations
/api/v1/programmes
/api/v1/announcements
/api/v1/testimonials
/api/v1/prayer-requests
/api/v1/donation-campaigns
/api/v1/donations
/api/v1/payment-transactions
/api/v1/advertising-packages
/api/v1/advertisers
/api/v1/advertisements
/api/v1/advertising-inquiries
/api/v1/contact-inquiries
/api/v1/newsletter
/api/v1/media
/api/v1/menus
/api/v1/homepage-sections
/api/v1/branding
/api/v1/settings
/api/v1/seo
/api/v1/analytics
/api/v1/reports
/api/v1/notifications
/api/v1/activity-logs
/api/v1/system/health
```

Use a consistent response envelope, for example:

```json
{
  "data": {},
  "meta": {
    "requestId": "server-generated-request-id"
  }
}
```

For errors, return a stable machine-readable code, safe user-facing message, optional field errors and a request ID. Do not return secrets, raw SQL errors or stack traces in production.

List endpoints should define a consistent pagination contract, such as `page`, `pageSize`, `sort`, `order` and validated filter parameters. Set sensible maximum page sizes.

Document the API through OpenAPI/Swagger and keep the specification synchronized with the implementation.

## 17. Environment configuration

Create `.env.example` files with placeholder values only. Keep real `.env` files out of version control. Validate required variables at application startup and fail safely when critical configuration is missing.

The following is a reference inventory; actual variable names must match the application configuration code.

### API environment example

```dotenv
NODE_ENV=development
API_HOST=0.0.0.0
API_PORT=4000
API_BASE_URL=http://localhost:4000
WEB_URL=http://localhost:5173
CORS_ORIGINS=http://localhost:5173

# PostgreSQL - replace placeholders with local development values
DATABASE_URL=postgresql://APP_USER:APP_PASSWORD@localhost:5432/grace_gospel_db?schema=public

# Authentication - generate long, random secrets; never use these placeholders
SESSION_SECRET=REPLACE_WITH_A_LONG_RANDOM_SECRET
ACCESS_TOKEN_SECRET=REPLACE_WITH_A_LONG_RANDOM_SECRET
REFRESH_TOKEN_SECRET=REPLACE_WITH_A_DIFFERENT_LONG_RANDOM_SECRET
COOKIE_DOMAIN=localhost
COOKIE_SECURE=false

# Storage: local development or configured S3-compatible provider
STORAGE_DRIVER=local
UPLOAD_DIR=./uploads
MAX_UPLOAD_SIZE_MB=10

# Email provider - configure only when selected
EMAIL_PROVIDER=
EMAIL_FROM_NAME=Grace Gospel Church
EMAIL_FROM_ADDRESS=REPLACE_WITH_VERIFIED_SENDER_ADDRESS
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASSWORD=

# Payment provider - configure using official provider credentials
PAYMENT_PROVIDER=
PAYMENT_PUBLIC_KEY=
PAYMENT_SECRET_KEY=
PAYMENT_WEBHOOK_SECRET=

# Analytics and error monitoring
GA4_MEASUREMENT_ID=
SENTRY_DSN=

# Background jobs / optional services
REDIS_URL=
```

### Configuration rules

- Do not put API secrets, payment secret keys, SMTP passwords or database credentials in frontend environment variables.
- Variables exposed through Vite's `VITE_` prefix are public and must never contain secrets.
- Use different secrets and credentials for development, staging and production.
- Enable secure cookies and HTTPS-only behavior in production.
- Restrict CORS to the actual trusted frontend origins.
- Use a secret manager or the hosting provider's encrypted environment-variable facility where available.
- Rotate credentials when exposure is suspected and document the rotation process.

## 18. Local development setup

These commands assume the recommended monorepo and package scripts have been implemented. Confirm the actual `package.json` scripts before running them; do not invent scripts silently.

### Prerequisites

- Git.
- A supported Node.js LTS version compatible with the project dependencies.
- npm (or the package manager selected by the repository).
- PostgreSQL installed and running.
- Optional Docker and Docker Compose.
- Access to any provider accounts needed for integration testing.

### Clone and install

```bash
git clone YOUR_REPOSITORY_URL grace-gospel-platform
cd grace-gospel-platform
npm install
```

### Configure environment

```bash
cp .env.example apps/api/.env
```

Create the required frontend environment file only for public configuration, such as the API base URL. Do not copy server secrets into the frontend.

### Create the local database

Create a PostgreSQL database and a dedicated application role. Use a least-privilege local development account. Do not use the PostgreSQL superuser as the runtime application account.

Example using `psql` as a database administrator (replace the sample password before use):

```sql
CREATE ROLE grace_gospel_app LOGIN PASSWORD 'REPLACE_WITH_LOCAL_DEV_PASSWORD';
CREATE DATABASE grace_gospel_db OWNER grace_gospel_app;
```

Set `DATABASE_URL` in the API environment to the connection string for the new database.

### Run Prisma migrations and seed development data

```bash
npx prisma generate --schema=apps/api/prisma/schema.prisma
npx prisma migrate dev --schema=apps/api/prisma/schema.prisma
npx prisma db seed --schema=apps/api/prisma/schema.prisma
```

The exact command may be wrapped in package scripts. Seed data must be clearly identified as demo content. Production seeding must never create public demo records or a predictable administrator password.

### Start the application

If the root workspace provides the recommended scripts:

```bash
npm run dev
```

Otherwise start the frontend and API using their documented workspace scripts in separate terminals. Typical local endpoints are:

- Frontend: `http://localhost:5173`
- API: `http://localhost:4000`
- Health check: `http://localhost:4000/api/v1/system/health`
- API documentation: the configured OpenAPI/Swagger route, if enabled

These are recommended local defaults, not a claim that the current repository already uses these exact ports or routes.

## 19. Database lifecycle and Prisma operations

### Development

```bash
npx prisma migrate dev --schema=apps/api/prisma/schema.prisma
npx prisma generate --schema=apps/api/prisma/schema.prisma
```

### Production migration

Run migrations as a controlled release step using the deployment process:

```bash
npx prisma migrate deploy --schema=apps/api/prisma/schema.prisma
```

Do not use `prisma migrate dev` against production. Do not use destructive schema reset commands in production.

### Database rules

- Review migration SQL before release.
- Back up production data before high-risk schema changes.
- Use expand-and-contract migrations for changes that require application compatibility across deployment versions.
- Use transactions where supported and appropriate.
- Index frequently filtered, joined and sorted fields based on query plans.
- Avoid unbounded list queries.
- Use a connection pool sized for the hosting and database limits.
- Keep a separate migration/deployment credential from the limited runtime database credential where practical.
- Never expose the database directly to the public internet without a justified, hardened network design.

## 20. Testing and quality gates

Run the actual scripts defined in the repository. A typical validation sequence is:

```bash
npm run lint
npm run typecheck
npm run test
npm run test:integration
npm run test:e2e
npm run build
```

Do not report a command as passed unless it was executed and the result recorded.

### Minimum coverage areas

**Frontend:** route rendering, accessible interactions, forms, validation, protected routes, error/loading/empty states and responsive navigation.

**API:** authentication, authorization, validation, pagination, CRUD, database constraints, privacy boundaries, file handling, error responses and rate limits.

**End-to-end:** publish an article, create an event, register for an event, submit a prayer request, moderate a testimony, manage an inquiry, update branding, create a user, enforce permissions, initiate a test payment and verify its webhook.

**Operations:** database migration, backup, restore, health checks, job retries, logging and graceful shutdown.

### Negative tests

Test missing and invalid fields, unauthorized access, expired sessions, duplicate submissions, duplicate webhooks, unsupported uploads, oversized files, database outages, provider timeouts, concurrent updates and invalid date ranges.

## 21. Security baseline

Before production, verify at minimum:

- Passwords are hashed with a modern password hashing algorithm such as Argon2id.
- Sessions/cookies use secure settings in production and are revoked when appropriate.
- CSRF protections are applied when the cookie-based authentication design requires them.
- CORS allows only approved origins.
- Helmet security headers are configured and reviewed.
- Rate limits protect login, password reset, public forms and sensitive endpoints.
- All API inputs are validated server-side.
- Database access uses parameterized ORM operations and safe query construction.
- Rich-text content is sanitized or safely rendered.
- Uploads are validated by content, not only filename extension.
- Authorization is enforced on the server and includes resource-level checks.
- Sensitive data is not unnecessarily logged or exposed in API responses.
- Secrets are stored outside source control and rotated when needed.
- Dependencies are scanned and high-risk vulnerabilities are addressed.
- Production stack traces and debug endpoints are disabled.
- Administrative and financial actions are auditable.
- Security-sensitive exports and backups are access-controlled.

Arrange independent security review or penetration testing appropriate to the sensitivity and scale of the production deployment.

## 22. Privacy and data governance

The church/platform owner must approve the privacy notice, terms, retention periods and data access policy before collecting real visitor information.

Apply data minimization and access restrictions to:

- Prayer requests.
- Testimony submissions and consent records.
- Contact and advertising inquiries.
- Event registration details.
- Newsletter subscriptions.
- User accounts.
- Donation and payment references.

Document who can access each category, why it is needed, how long it is retained and how correction/deletion requests are handled. Configure cookies and analytics according to the applicable legal and provider requirements. Do not treat consent to submit a prayer request as consent to publish it.

## 23. Analytics and reporting

Use configured analytics providers and/or clearly defined first-party event collection. Define each metric before showing it in the admin dashboard.

Examples include:

- Visitors and sessions.
- Page views.
- Top public pages and articles.
- Traffic sources.
- Device categories.
- Event registrations.
- Advertising impressions and clicks.
- Inquiry submissions and statuses.
- Newsletter subscriptions.
- Verified donation totals.

For every metric, document its source, time range, timezone, filtering rules and update interval. Separate provider-reported values from internal records. Do not label sample or seeded data as live traffic. Respect applicable consent and privacy requirements.

## 24. Backups, restore and disaster recovery

Backups are not proven until restoration has been tested.

### Required procedures

- Define a backup schedule with the application owner.
- Back up PostgreSQL using an approved method such as `pg_dump` or managed database backups.
- Encrypt backups at rest and during transfer.
- Store copies separately from the primary application/database host.
- Define retention and deletion periods.
- Back up uploaded media and relevant configuration separately.
- Restrict backup access to authorized operators.
- Monitor backup job success and alert on failure.
- Periodically restore to an isolated environment and validate records and relationships.
- Document recovery point objective (RPO) and recovery time objective (RTO) based on realistic business needs.

Example manual local backup and restore commands (replace placeholders and use the correct PostgreSQL tools and credentials):

```bash
pg_dump --format=custom --no-owner --file=grace-gospel.backup "$DATABASE_URL"
createdb grace_gospel_restore_test
pg_restore --clean --if-exists --no-owner --dbname="$RESTORE_DATABASE_URL" grace-gospel.backup
```

Do not run destructive restore commands against production without an approved recovery procedure, a verified backup and explicit authorization.

## 25. Monitoring, logs and incident management

Monitor:

- API availability and latency.
- Database connectivity and capacity.
- Error rates and failed requests.
- Background job queue health.
- Email provider failures and bounces where available.
- Payment webhook failures and reconciliation discrepancies.
- Object storage availability.
- Backup success and restore test status.
- Security-relevant events.

Use structured logs with request IDs. Redact passwords, tokens, cookies, payment secrets and unnecessary personal information.

### Incident response sequence

1. Record the alert, time and affected service.
2. Assess impact and protect users/data first.
3. Identify the failing component using logs and health checks.
4. Apply a safe mitigation or rollback.
5. Verify service recovery and data consistency.
6. Notify the responsible stakeholders according to the incident policy.
7. Document root cause, impact, remediation and preventive work.

Do not make operational claims (uptime, server CPU, delivery status or payment settlement) unless the system has a real measurement source.

## 26. Deployment and release management

Maintain separate development, staging and production environments with separate databases, secrets and provider credentials.

### Release sequence

1. Review changes and approve the release.
2. Run lint, type checking and automated tests.
3. Build the frontend and backend.
4. Scan dependencies and secrets.
5. Back up production data when required by the migration risk.
6. Apply reviewed production migrations.
7. Deploy backend and frontend using the agreed rollout strategy.
8. Verify health checks and logs.
9. Test authentication, key public pages, content, forms and storage.
10. Verify configured external provider callbacks using safe test procedures.
11. Confirm scheduled jobs and alerts are operating.
12. Record release version and deployment result.
13. Keep a rollback plan available.

### Production deployment requirements

- Domain and DNS configured by the authorized owner.
- Valid HTTPS certificates.
- Production environment variables stored securely.
- PostgreSQL network access restricted to required services.
- Database migrations reviewed and applied.
- Persistent media storage configured.
- Email sending domain verified.
- Payment provider production credentials and webhook URL configured, approved and tested.
- Analytics IDs configured with appropriate consent handling.
- Error monitoring and operational alerts configured.
- Backups enabled and restore process tested.
- Admin user created securely; no demo credentials retained.

The final hosting platform, process manager, reverse proxy and deployment commands must be documented to match the actual infrastructure. Do not assume a local development server is suitable for production.

## 27. Recommended package scripts

The root workspace should expose clear scripts for routine operations. Adjust names to the actual package manager and project configuration.

```json
{
  "scripts": {
    "dev": "run-web-and-api-in-development",
    "build": "build-web-and-api",
    "start": "start-production-api",
    "lint": "lint-all-workspaces",
    "typecheck": "typecheck-all-workspaces",
    "test": "run-unit-tests",
    "test:integration": "run-integration-tests",
    "test:e2e": "run-playwright-tests",
    "db:generate": "generate-prisma-client",
    "db:migrate:dev": "run-development-migrations",
    "db:migrate:deploy": "run-reviewed-production-migrations",
    "db:seed": "seed-development-data",
    "db:studio": "open-prisma-studio-for-local-development"
  }
}
```

The values above are descriptive placeholders, not executable commands. Replace them with real workspace commands in `package.json`; never leave placeholder scripts in the live project.

## 28. Administration guide and operational ownership

Use the companion document **`ADMIN_SYSTEM_FLOW_README.md`** for detailed dashboard navigation, role workflows, content operations, financial processes, advertising management, privacy handling, backup operations and administrative acceptance criteria.

The authorized platform owner should maintain a current operations register containing:

- Named technical owner and backup contact.
- Named content owner/editor.
- Named finance/reconciliation owner.
- Named advertising contact.
- Provider account ownership and renewal dates.
- Domain and DNS ownership.
- Hosting and database ownership.
- Approved data-retention rules.
- Incident and escalation contacts.

Only verified contact information should be entered. Do not store passwords, recovery codes or secret keys in this README.

## 29. Production launch checklist

Use this checklist only after the relevant checks have been performed. A checked box means there is test evidence or an approved operational record.

### Product and functionality

- [ ] Public pages, routes and navigation work.
- [ ] Admin modules have real workflows and no decorative controls.
- [ ] CRUD operations persist correctly in PostgreSQL.
- [ ] Published content is public; drafts and private content remain restricted.
- [ ] Forms validate, submit and display truthful results.
- [ ] Search, filters, sorting and pagination work against real data.
- [ ] Mobile, tablet and desktop layouts are tested.

### Database and data

- [ ] Production database and least-privilege application account are configured.
- [ ] Migrations have been reviewed and applied successfully.
- [ ] Foreign keys, uniqueness, indexes and constraints are verified.
- [ ] Production contains no demo accounts, sample transactions or fabricated analytics.
- [ ] Backups are enabled and a restore test has passed.

### Security and privacy

- [ ] No default or predictable production credentials remain.
- [ ] Password hashing, session security and access revocation are verified.
- [ ] API permissions and resource-level authorization are tested.
- [ ] HTTPS, CORS, security headers, rate limits and CSRF protections are configured as applicable.
- [ ] Secrets are not committed or exposed to the frontend.
- [ ] Prayer requests and personal/financial data have restricted access.
- [ ] Privacy notice, consent and retention policies are approved.

### Integrations

- [ ] Email provider sends a real test message and delivery events are handled where available.
- [ ] Payment provider sandbox and webhook verification tests pass.
- [ ] Production payment credentials and provider approval are confirmed before accepting live payments.
- [ ] Media uploads and retrieval use durable storage.
- [ ] Analytics and Search Console are configured and reporting sources are labelled accurately.
- [ ] Background jobs, retries and failure alerts are verified.

### Operations and release

- [ ] Frontend and backend production builds succeed.
- [ ] Automated tests pass and results are recorded.
- [ ] Dependency and secret scans are reviewed.
- [ ] Monitoring, logging and health checks work.
- [ ] Domain, DNS, HTTPS and production CORS settings are verified.
- [ ] Deployment, rollback and incident procedures are documented.
- [ ] Named application and operational owners are confirmed.
- [ ] Final QA report records completed features and remaining blockers.

**Go-live rule:** Do not accept real payments or collect substantial personal information until the corresponding production security, privacy, provider and operational checks are complete.

## 30. Known limitations and honest status reporting

The following are not automatically provided by the technology stack and require implementation, credentials, provider configuration or deployment access:

- Production domain, DNS and hosting.
- Email sending domain and transactional email provider.
- Payment provider account, merchant approval, production keys and webhook configuration.
- Analytics and Search Console ownership/verification.
- Object storage account and access policies.
- Monitoring and alerting provider.
- Legal ownership details, approved privacy text and retention policy.
- Real church contact details and official content.

For each feature, use one of these statuses in the project QA report:

- **Not Implemented** — the feature does not exist.
- **Partially Implemented** — only part of the workflow exists.
- **Implemented** — code exists but full verification is incomplete.
- **Tested** — the defined tests passed in the stated environment.
- **Live / Verified** — the deployed workflow and real provider/system behavior were successfully verified.
- **Blocked** — a specific external dependency or access requirement prevents verification.

Never use “100% production-ready” as a blanket statement while any critical functionality, security control, provider integration, backup/restore test or deployment requirement remains unverified.

## 31. Developer attribution and contact information

The application should display the developer attribution in an appropriate footer/About location:

**Developed by Ebeneza Tech Solution Ltd.**

The church/platform owner must provide and verify its official name, email address, telephone number, physical address, website and social media links before publication. This README intentionally does not invent those details.

## 32. Contributing and change management

- Use feature branches and reviewed pull requests.
- Keep changes focused and document schema/API changes.
- Add or update tests for every behavioral change.
- Include migration notes for database changes.
- Update relevant documentation and environment examples.
- Never commit secrets or real personal/financial data.
- Require review for authentication, authorization, payment, privacy and database migration changes.
- Keep the lockfile synchronized with dependency changes.
- Record significant architectural decisions in `docs/architecture-decisions/` or an equivalent decision log.

## 33. License and ownership

Add the approved software license and intellectual-property ownership statement before public distribution. The legal owner of the platform and the developer attribution are separate matters and must be confirmed by the relevant parties. Do not assume a license or transfer of ownership based on the developer credit alone.

---

## Final operating standard

Grace Gospel Church Platform should be managed as a real production service, not as a static website or visual demonstration. Keep the public website and administration dashboard connected to the same secured API and PostgreSQL database. Require verified workflows, documented ownership, tested recovery and accurate external integration status before launch.

**The application is ready for production only when the implemented system has passed its agreed acceptance tests in the target production environment and all critical launch blockers have been resolved.**
