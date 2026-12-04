# Grace Gospel Church — Administration System Flow & Operations Guide

**Document type:** System administration and operations specification  
**Application:** Grace Gospel Church digital platform  
**Platform owner:** Grace Gospel Church (configure the verified legal/operational owner in Website Settings)  
**Development attribution:** Developed by **Ebeneza Tech Solution Ltd.**  
**Target architecture:** React 18 + TypeScript + Tailwind CSS v3 + Lucide React + Node.js + Express + TypeScript + PostgreSQL + Prisma ORM  
**Document status:** Production implementation specification and operating guide  
**Primary audience:** Super Administrators, Administrators, Content Editors, Authors, Events Managers, Finance Managers, Advertising Managers, Moderators, Support Staff and technical operators

> **Important:** This document defines the required administration flows, operating rules and acceptance criteria. It is not proof that every workflow is already implemented or live. A feature may be marked **Live / Verified** only after its frontend, API, database behavior, permissions and relevant integrations have been tested in the target environment.

---

## 1. Purpose and administration principles

The Administration System is the central control centre for the entire Grace Gospel Church platform. It must allow authorized staff to manage public content, church activities, visitor engagement, advertising, donations, users, website appearance, reporting and operational settings without editing application source code.

The system must follow these principles:

1. **One source of truth:** PostgreSQL is the authoritative store for business records. Browser Local Storage must not be used for authoritative content, user, permission, donation, payment or inquiry records.
2. **One connected platform:** The public website and admin dashboard use the same backend APIs, database and approved configuration.
3. **Server-side security:** The API must enforce authentication, ownership and permissions. Hiding a button in React is not authorization.
4. **Traceable operations:** Important administrative actions must be attributable to an authenticated user and recorded in the audit log.
5. **Privacy by default:** Prayer requests, personal inquiries, payment details and private user data are not public unless an approved, explicit workflow permits publication.
6. **No false success:** Payment, email, analytics, backup and deployment status must reflect verified provider or system results—not a button click or a mocked response.
7. **Recoverability:** Important records must have defined retention, archival, backup and restoration procedures.
8. **Clear separation of duties:** Content publishing, payment reconciliation, user administration and system configuration should be assigned only to staff who need those permissions.

---

## 2. Application architecture and request flow

### 2.1 Logical architecture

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
           +---------------+----------------+
           |               |                |
           v               v                v
     Authentication   Validation       Business Services
     & Authorization  (Zod)             & Workflows
           |               |                |
           +---------------+----------------+
                           |
                           v
                     Prisma ORM
                           |
                           v
                      PostgreSQL
                           |
        +------------------+------------------+
        |                  |                  |
        v                  v                  v
  Object Storage      Background Jobs   External Providers
  (images/files)      (email, schedules,  (payments, analytics,
                       cleanup, reports)   email, monitoring)
```

### 2.2 Standard request lifecycle

Every data-changing operation should follow this sequence:

1. An authenticated user performs an action in the dashboard.
2. React validates the form for immediate user feedback.
3. The frontend sends an HTTPS request to the versioned API.
4. Express authenticates the session and checks the required permission.
5. The request is validated on the server using the shared or equivalent Zod schema.
6. The service layer applies business rules and ownership checks.
7. Prisma executes the required database operation, using a transaction when multiple records must change together.
8. The API returns a consistent response and suitable HTTP status.
9. TanStack Query updates or invalidates affected cached data.
10. The interface displays a truthful success or error message.
11. Sensitive actions are written to the audit log.

Never expose stack traces, SQL details, secrets, tokens or internal server configuration in public API responses.

### 2.3 Recommended API conventions

- Base path: `/api/v1`
- Use nouns for resources and HTTP methods for operations.
- Return consistent JSON response shapes.
- Use backend pagination, filtering and sorting for large datasets.
- Validate all input on the server.
- Return `401` for unauthenticated requests, `403` for authenticated users without permission, `404` for inaccessible or missing resources where appropriate, `409` for conflicts, `422` for validation failures and `500` only for unexpected server errors.
- Document endpoints in OpenAPI / Swagger.

Example route groups:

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
/api/v1/backups
/api/v1/system/health
```

---

## 3. Administration navigation map

The sidebar should use grouped navigation, clear active states, consistent Lucide icons and responsive collapse behavior.

| Navigation group | Admin pages | Main purpose |
|---|---|---|
| Overview | Dashboard | Operational summary, alerts, recent activity and quick actions |
| Content | Posts, Pages, Categories, Tags | Manage public articles and static pages |
| Christian Resources | Sermons, Devotionals, Bible Verses | Manage spiritual resources and featured material |
| Church | Ministries, Events, Programmes, Announcements | Manage church life and public schedules |
| Community | Prayer Requests, Testimonies, Comments | Review and moderate community submissions |
| Giving | Campaigns, Donations, Offertory, Transactions | Manage giving records and reconcile provider payments |
| Advertising | Packages, Advertisers, Advertisements, Inquiries | Manage ad inventory, campaigns and advertiser leads |
| Communications | Contact Inquiries, Newsletter, Notifications | Handle visitor communication and subscriptions |
| Access Control | Users, Roles, Permissions | Manage staff access and account lifecycle |
| Media | Media Library | Manage images, audio, documents and media metadata |
| Website | Homepage Sections, Menus, Branding, Settings | Configure public website appearance and content placement |
| Growth | Analytics, SEO, Reports | Measure actual traffic and improve discoverability |
| Governance | Activity Logs, Backups | Audit administration and protect recoverability |
| System | Health, Integrations, System Settings | View authorized operational status and provider configuration |

**Navigation rule:** A menu item must not appear as a working feature until its page, API, permission and core workflow exist. Unavailable integrations should show a clear configuration state, not fabricated data.

---

## 4. Roles and permissions model

Implement role-based access control (RBAC), preferably with granular permissions assigned to roles. A user may have one or more roles according to the approved access policy.

### 4.1 Recommended roles

| Role | Primary responsibility | Typical scope |
|---|---|---|
| Super Administrator | Technical and platform governance | All modules, security, users, roles, integrations and system configuration |
| Administrator | Day-to-day platform oversight | Most operational modules; privileged system actions may be restricted |
| Content Editor | Editorial review and publishing | Posts, pages, categories, tags, sermons, devotionals and media |
| Author | Create and maintain assigned content | Own drafts and submissions; cannot grant roles or change global settings |
| Events Manager | Church calendar and registrations | Events, programmes, registrations and event communications |
| Finance Manager | Giving operations and reconciliation | Campaigns, donation records, transactions, receipts and finance reports |
| Advertising Manager | Advertising and partnerships | Packages, advertisers, ad placements, campaign scheduling and ad inquiries |
| Moderator | Community submissions | Prayer requests, testimonies and comments according to privacy policy |
| Support Staff | Visitor assistance | Assigned inquiries and limited account/support information |

### 4.2 Permission naming convention

Use explicit permission keys such as:

```text
posts.read
posts.create
posts.update
posts.submit_for_review
posts.publish
posts.archive
posts.delete
posts.restore

prayer_requests.read
prayer_requests.assign
prayer_requests.respond
prayer_requests.close

payments.read
payments.reconcile
payments.refund

users.read
users.create
users.update
users.disable
roles.manage
permissions.manage

branding.read
branding.update
settings.manage
backups.create
backups.restore
activity_logs.read
```

The list is illustrative; implement permissions for every protected module and action.

### 4.3 Access control requirements

- Deny access by default.
- Enforce permissions in Express middleware and in the service layer for sensitive records.
- Scope records by ownership, assignment, church/ministry context or other approved boundary when applicable.
- Prevent users from granting themselves additional roles.
- Require elevated permission and, where appropriate, re-authentication for role changes, financial actions, backup restoration and security configuration.
- Do not rely on React route guards alone.
- Record role and permission changes in the audit log.
- Review access periodically and disable accounts promptly when staff responsibilities end.

### 4.4 Permission matrix starting point

| Module | Super Admin | Admin | Editor | Author | Events | Finance | Advertising | Moderator | Support |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| System / integrations | Full | Limited | — | — | — | — | — | — | — |
| Users / roles | Full | Approved scope | — | — | — | — | — | — | — |
| Posts / pages | Full | Full | Full | Own drafts | — | — | — | — | — |
| Sermons / devotionals | Full | Full | Full | Own drafts | — | — | — | — | — |
| Events / programmes | Full | Full | Read | — | Full | — | — | — | Read |
| Prayer requests | Full | Approved scope | — | — | — | — | — | Moderate | Limited assigned |
| Testimonies / comments | Full | Full | Review | — | — | — | — | Moderate | — |
| Donations / transactions | Full | Read / approved | — | — | — | Full | — | — | — |
| Advertising | Full | Full | Read | — | — | — | Full | — | Assigned inquiries |
| General inquiries | Full | Full | — | — | Assigned | — | Assigned | — | Assigned |
| Media library | Full | Full | Manage content media | Upload own | Event media | — | Ad creative | — | — |
| Branding / SEO | Full | Approved scope | SEO content | Own metadata | — | — | Ad content | — | — |
| Reports / exports | Full | Operational | Content | Own content | Event | Finance | Advertising | Moderation | Assigned only |

This is a starting matrix, not a substitute for implementing and testing granular permissions. Confirm final access assignments with the church's authorized management.

---

## 5. Standard admin interface flow

### 5.1 Login and session flow

```text
Open /admin
   |
   v
Check existing secure session
   |
   +---- valid session ----> Load current user and permissions
   |                              |
   |                              v
   |                         Load dashboard
   |
   +---- no valid session --> Login page
                                  |
                                  v
                         Submit credentials
                                  |
                                  v
                       Server verifies password
                                  |
                     +------------+------------+
                     |                         |
                  Invalid                    Valid
                     |                         |
                     v                         v
               Safe error message       Create secure session
                                               |
                                               v
                                   Return user and permissions
                                               |
                                               v
                                        Load dashboard
```

Requirements:

- Use secure, HTTP-only, Secure and appropriate SameSite cookies in production.
- Use a tested session or token rotation strategy.
- Apply CSRF protection when required by the chosen cookie authentication design.
- Rate-limit login and password-reset endpoints.
- Do not disclose whether an account exists in password-reset responses.
- Revoke sessions on logout, account disablement, password reset and relevant security events.
- Require MFA for privileged users where enabled by policy.

### 5.2 Dashboard landing flow

After authentication:

1. Load the current user's profile and permission set.
2. Load only dashboard cards the user is authorized to see.
3. Load data from real API endpoints.
4. Apply the configured reporting period and timezone.
5. Display recent assigned tasks, new inquiries and operational alerts.
6. Show empty, loading and failure states accurately.
7. Provide quick actions only where the user has permission.

Dashboard data must distinguish actual, estimated, unavailable and sample data. Production must not silently fall back to demo statistics.

---

## 6. Core record lifecycle and status conventions

Use consistent status names, with module-specific state transitions where required.

| Record type | Suggested states | Important rule |
|---|---|---|
| Post / Page | Draft, In Review, Scheduled, Published, Archived | Only approved Published content is public |
| Sermon / Devotional | Draft, In Review, Scheduled, Published, Archived | Media must be available before public playback |
| Event | Draft, Published, Registration Open, Registration Closed, Completed, Cancelled | Registration obeys capacity and deadlines |
| Testimony | Submitted, In Review, Approved, Published, Rejected, Withdrawn | Publication requires recorded consent and approval |
| Prayer Request | New, Assigned, In Prayer, Follow-up Required, Closed | Private by default; never publish automatically |
| Inquiry | New, Assigned, Contacted, In Progress, Converted, Closed, Spam | Preserve contact history and assignment changes |
| Advertisement | Draft, Pending Approval, Scheduled, Active, Paused, Expired, Rejected | Enforce placement dates and approval |
| Donation Campaign | Draft, Scheduled, Active, Paused, Completed, Archived | Show accurate goal and received totals |
| Payment | Initiated, Pending, Successful, Failed, Cancelled, Refunded, Reversed | Only verified provider results change financial status |
| Newsletter Subscription | Pending Confirmation, Subscribed, Unsubscribed, Bounced | Respect consent and unsubscribe events |
| User | Invited, Active, Suspended, Disabled | Disabled users cannot establish new sessions |

Do not use one generic status enum for records with different business rules. Define valid transitions and enforce them in the backend.

---

## 7. Content publishing workflow

### 7.1 Article creation and publication

```text
Author / Editor opens Posts
        |
        v
Create draft and enter content
        |
        v
Validate title, slug, body, category and media
        |
        v
Save draft in PostgreSQL
        |
        v
Preview public layout and SEO metadata
        |
        v
Submit for review (if workflow requires it)
        |
        v
Editor reviews content, links, images and accuracy
        |
        +------ changes required ------> Return to author with notes
        |                                      |
        |                                      v
        |                                 Revise draft
        |                                      |
        +<-------------------------------------+
        |
        v
Approve and publish now or schedule
        |
        v
Backend verifies permission and publication rules
        |
        v
Published content becomes publicly available
        |
        v
Update sitemap / caches / related content as applicable
        |
        v
Record publication event in audit log
```

### 7.2 Content administration rules

- Generate unique, SEO-friendly slugs and handle collisions safely.
- Store publication and update timestamps in UTC; render in the configured site timezone.
- Store author and editor attribution.
- Maintain revisions for material editorial changes.
- Sanitize rich-text output and validate embeds.
- Validate image ownership, MIME type and file size.
- Prevent draft and scheduled content from appearing in public feeds prematurely.
- Ensure archive, delete and restore behavior is explicit.
- Use a server-side scheduler for scheduled publishing.
- Make scheduled jobs idempotent so retries cannot publish twice.
- Keep an audit trail of publish, unpublish, archive and restore actions.

### 7.3 Media selection flow

1. User opens media library from a content form.
2. API returns media the user is authorized to use.
3. User uploads or selects an existing asset.
4. Backend checks file size, extension, MIME type and storage policy.
5. File is stored in configured object storage or persistent storage.
6. Database stores metadata, ownership, storage key, alt text and usage relationships.
7. The content form stores the media reference—not a local filesystem path.
8. Public pages request the authorized public media URL or a signed URL where appropriate.

---

## 8. Events and registration workflow

### 8.1 Event creation

1. Events Manager selects **Events → Add Event**.
2. Enters title, description, venue, start/end times, banner, contact details and registration settings.
3. Sets timezone-aware dates and optional capacity/deadline.
4. Saves draft and previews the public event page.
5. Publishes or schedules the event.
6. The public event page becomes available.
7. Registration opens only when configured and within the allowed date window.

### 8.2 Visitor registration

1. Visitor opens event details.
2. System checks registration status, capacity and deadline.
3. Visitor completes the registration form.
4. Backend validates input and applies duplicate/capacity rules.
5. Registration is stored in PostgreSQL.
6. Confirmation is displayed only after successful persistence.
7. Confirmation email is queued when email service is configured.
8. Events Manager can view, search, export and manage registrations.

### 8.3 Event controls

- Prevent registration after closure or capacity is reached.
- Define whether a user can register more than once.
- Keep registration data private.
- Support cancellations and attendance status if required.
- Record event changes and cancellations.
- Clearly communicate event date, timezone, venue and status.

---

## 9. Prayer request and testimony moderation

### 9.1 Prayer request flow

```text
Visitor submits prayer request
          |
          v
Server validates fields and consent
          |
          v
Store as private request in PostgreSQL
          |
          v
Notify approved moderators (if configured)
          |
          v
Moderator reviews and assigns request
          |
          v
Authorized team handles request confidentially
          |
          v
Update internal status / follow-up notes
          |
          v
Close or retain according to retention policy
```

Privacy requirements:

- Private by default.
- Never include private prayer text in public feeds, search results or public analytics.
- Restrict access to named roles and assigned users.
- Minimize personal information collected.
- Do not send the full request to broad email distribution lists unless specifically approved and protected.
- Keep internal notes separate from visitor-visible messages.
- Define retention and deletion rules.

### 9.2 Testimony submission and publication

1. Visitor submits testimony and selects a name-display preference.
2. Visitor explicitly records consent for publication and any attached media use.
3. Submission is stored as private / pending review.
4. Moderator checks content and consent.
5. Moderator approves, rejects or requests changes.
6. Approved content is published only after required consent is confirmed.
7. Withdrawal requests are handled through a defined takedown process.
8. Every approval, publication and removal action is audited.

Do not publish a visitor's phone number, email address or other private information as part of a testimony.

---

## 10. Donations, offertory and payment reconciliation

Financial records require stricter access and audit controls than ordinary content.

### 10.1 Donation journey

```text
Visitor selects campaign / giving purpose
               |
               v
Server creates pending donation intent
               |
               v
Payment provider checkout / mobile money prompt
               |
               v
Provider processes payment
               |
               v
Provider sends authenticated webhook
               |
               v
Backend verifies signature and transaction reference
               |
               v
Check idempotency and reconcile transaction
               |
       +-------+-------+
       |               |
   Verified         Not verified
       |               |
       v               v
Mark successful   Keep pending / failed and investigate
       |
       v
Update campaign totals in a safe transaction
       |
       v
Generate confirmation / receipt if configured
       |
       v
Write finance audit event
```

### 10.2 Financial operating rules

- A browser redirect is not proof of payment.
- Verify provider signatures and transaction status server-to-server.
- Use idempotency keys and unique provider transaction references.
- Never create duplicate successful records from webhook retries.
- Keep the original provider response reference in a protected audit record, excluding unnecessary sensitive data.
- Distinguish donation intent, provider transaction and confirmed donation records.
- Do not manually change a failed transaction to successful without a documented reconciliation process and authorized evidence.
- Refunds, reversals and corrections must be separate auditable events; do not silently overwrite the original transaction.
- Separate Finance Manager permissions from advertising and content permissions.
- Do not store card numbers, security codes, PINs or mobile-money credentials.
- Ensure public campaign totals are derived from confirmed eligible donations only.
- Provide clear donor privacy and receipt preferences.

### 10.3 Manual giving records

Where authorized staff record cash, bank transfer or another offline gift:

1. Capture amount, currency, date, purpose/campaign and reference where available.
2. Record the staff member entering the record.
3. Require supporting reference or reconciliation notes according to finance policy.
4. Use a separate `manual` source/type from provider-verified transactions.
5. Apply any approval or dual-control policy required by the church.
6. Include the record in reports with its source clearly identified.

Do not present manual entries as provider-verified payments.

---

## 11. Advertising and partnership workflow

### 11.1 Advertiser inquiry

1. Visitor opens **Advertise With Us**.
2. Reviews approved packages and placement information.
3. Submits organization, contact person, email, phone, campaign objective and message.
4. Backend validates and stores the inquiry.
5. Advertising Manager receives an alert where notifications are configured.
6. Manager assigns an owner and updates the lead status.
7. Manager records follow-up notes and approved package/quotation details.
8. The inquiry is marked converted or closed with an outcome.

### 11.2 Advertisement lifecycle

```text
Create package / placement
          |
          v
Receive advertiser brief and creative
          |
          v
Review content, format and rights
          |
          v
Approve or request changes
          |
          v
Create campaign with start/end and placement
          |
          v
Schedule and activate at approved time
          |
          v
Track real impressions and clicks
          |
          v
Automatically expire / pause according to rules
          |
          v
Prepare advertiser performance report
```

Rules:

- Validate creative dimensions, format, size and destination URL.
- Do not run unapproved advertisements.
- Prevent campaigns from serving outside their approved date range.
- Record impression and click events consistently and apply reasonable bot filtering.
- Distinguish raw events from unique or filtered metrics.
- Use safe external-link behavior and validate redirect destinations.
- Keep advertiser contact and billing records restricted to authorized roles.
- Avoid claiming campaign results until tracking has been implemented and tested.

---

## 12. Inquiries, newsletter and communications flow

### 12.1 General inquiry handling

1. Visitor submits a form with a clearly stated purpose and privacy notice.
2. Backend validates and applies spam/rate-limit controls.
3. Inquiry is stored with source, category, timestamp and status.
4. System assigns it to a queue or authorized staff member.
5. Staff reviews, assigns, contacts the visitor and adds internal notes.
6. Staff updates the status and records outcome.
7. Inquiry is closed or retained according to policy.

Do not expose internal notes to the visitor or public API.

### 12.2 Newsletter subscription

- Collect only required subscription details.
- Record consent, source, timestamp and relevant policy version.
- Use double opt-in where required by policy or law.
- Provide a working unsubscribe path in every marketing email.
- Process unsubscribe requests promptly.
- Keep suppressed/unsubscribed records from being re-added by imports without valid consent.
- Distinguish queued, sent, delivered, bounced and failed statuses according to provider callbacks.

### 12.3 Email delivery

Email jobs must be queued through a background worker and use a configured transactional email provider. Store provider message IDs and delivery events where supported. A successful API request to the email provider is not necessarily proof that a message reached the recipient's inbox.

---

## 13. Branding, navigation and homepage management

### 13.1 Branding settings

Authorized administrators can manage:

- Church / website name and tagline.
- Primary, secondary, light and dark logos.
- Favicon.
- Brand colour tokens.
- Fonts and typography options.
- Header and footer presentation.
- Social media links.
- Contact details and location.
- Copyright text.
- Developer attribution.

Store structured configuration in PostgreSQL and validate all values. Use server-provided design tokens or CSS custom properties. Provide preview, save and publish controls. Keep a safe default theme so invalid settings cannot make the public website unusable.

### 13.2 Homepage sections

Provide a controlled section manager for the hero, welcome/mission, Bible verse, articles, sermons, events, ministries, prayer, testimonies, giving, advertising and newsletter areas.

Each section should support, where appropriate:

- Enabled / disabled state.
- Display order.
- Heading and description.
- Selected content records.
- Image or media reference.
- CTA label and destination.
- Desktop/mobile presentation settings.

Do not permit arbitrary unsafe HTML or script injection through section configuration.

### 13.3 Menus

- Support approved menu groups and nested items.
- Validate internal routes and external URLs.
- Prevent broken or unsafe destinations.
- Provide preview and ordering controls.
- Require suitable permission to publish navigation changes.

### 13.4 Ownership and developer attribution

Display the configured platform ownership and verified contact information. The developer credit may read **“Developed by Ebeneza Tech Solution Ltd.”** Use verified company website and contact details only. Do not invent addresses, telephone numbers or email addresses. Keep the church's identity visually primary.

---

## 14. SEO, analytics and reporting administration

### 14.1 SEO controls

For public pages and content, support:

- SEO title and description.
- Slug and canonical URL.
- Open Graph / social image.
- Indexing directive.
- Structured data where appropriate.
- Image alternative text.
- Redirect management for changed URLs.

Generate and validate XML sitemaps and `robots.txt`. Do not include private, draft, deleted or restricted content in public sitemaps.

### 14.2 Analytics controls

Support configured integrations such as Google Analytics 4 and Google Search Console. Protect credentials and use approved consent settings.

Report:

- Visitors / sessions as defined by the connected source.
- Page views.
- Top landing pages.
- Top content.
- Traffic channels.
- Device categories.
- Event conversions.
- Advertising events.

Every metric must identify its source and date range. Do not combine incompatible metrics without explaining the calculation. If data collection has not been configured, show **Not configured** or **No data available** rather than zero or invented values.

### 14.3 Operational reports

Provide permission-controlled reports and exports for content, events, registrations, inquiries, advertising and finance. Apply date filters and clearly show timezone, currency and data source. Record sensitive exports in the audit log and avoid including unnecessary personal information.

---

## 15. Notifications and administrator work queues

The dashboard should help staff identify what requires attention.

Recommended work queues:

- Posts awaiting review.
- Scheduled content failures.
- New prayer requests.
- Testimonies awaiting moderation.
- New inquiries not assigned.
- Event registrations requiring action.
- Advertising creatives pending approval.
- Campaigns expiring soon.
- Payment transactions requiring reconciliation.
- Failed email or background jobs.
- Backup failures.
- Security alerts.

Notifications must:

- Be permission-aware.
- Link to the relevant record where safe.
- Track read/unread status.
- Avoid exposing private request contents in notification previews.
- Be deduplicated for repeated provider callbacks or job retries.
- Respect user preferences and delivery channel configuration.

---

## 16. Audit logging and accountability

Record important actions including:

- Login success/failure and security events.
- User creation, update, disablement and role changes.
- Permission changes.
- Content creation, editing, publication, unpublication, deletion and restoration.
- Prayer request assignment and status changes.
- Testimony approval and publication.
- Donation reconciliation, refund and manual correction.
- Advertisement approval and campaign changes.
- Branding and global setting changes.
- Data exports.
- Backup creation and restoration.
- Integration configuration changes.

Recommended audit fields:

```text
id
actor_user_id
action
resource_type
resource_id
summary
before_snapshot (minimized and redacted)
after_snapshot (minimized and redacted)
ip_address (according to privacy policy)
user_agent (where appropriate)
request_id
created_at
```

Audit logs should be append-only for ordinary administrators. Protect them from unauthorized editing or deletion. Do not put passwords, tokens, card data or full private content in logs.

---

## 17. Data management, retention and deletion

Define a retention schedule for each data category with the church's responsible management and legal/privacy adviser where needed.

| Data | Required handling |
|---|---|
| Published content | Retain while published; archive or remove under editorial policy |
| Drafts and revisions | Retain according to editorial retention policy |
| Prayer requests | Restricted access and a defined retention/deletion schedule |
| Testimonies | Retain consent evidence; process withdrawal/takedown requests |
| Event registrations | Retain only as long as operational, legal and reporting needs require |
| Inquiries | Retain according to follow-up and privacy policy |
| Newsletter records | Respect consent, unsubscribe and suppression records |
| Donation/payment records | Retain according to applicable financial and legal requirements |
| User accounts | Disable promptly when access is no longer required; delete/anonymize according to policy |
| Audit logs | Retain according to security and governance requirements |
| Media | Check usage references before deletion; preserve required records |

Deletion must be intentional, permission-controlled and auditable. Use soft deletion only where it has a defined purpose and does not conflict with legal deletion requirements. Avoid cascading deletion of financial and audit records.

---

## 18. Dashboard metrics and calculation rules

Dashboard statistics must be derived from actual records or connected analytics sources.

| Metric | Recommended definition |
|---|---|
| Published Posts | Count of posts whose status is Published and publication time has passed |
| Draft Posts | Count of posts in Draft status |
| Upcoming Events | Published events whose start time is in the future and status is not Cancelled |
| New Inquiries | Inquiries in New status within the selected period |
| Pending Prayer Requests | Private prayer requests requiring moderation or follow-up |
| Pending Testimonials | Submitted testimonials awaiting review |
| Active Advertisements | Approved campaigns within their configured active window and not paused |
| Confirmed Donations | Eligible donations backed by verified provider results or approved manual reconciliation |
| Newsletter Subscribers | Active consented subscriptions, excluding unsubscribed / suppressed records |
| Visitors / Page Views | Values from the configured analytics source for the selected reporting period |

All date-based reporting must state the timezone. Financial reporting must state currency and whether totals include or exclude reversals, refunds and pending transactions.

---

## 19. Database, backup and recovery operations

### 19.1 Routine database operations

- Apply reviewed Prisma migrations through a controlled deployment process.
- Do not edit production data directly unless an authorized, documented incident procedure requires it.
- Use transactions for multi-step operations that must remain consistent.
- Monitor connection pool usage and slow queries.
- Verify indexes for frequent filters and joins.
- Keep staging data separate from production data.
- Never seed demo records into production.

### 19.2 Backup procedure

1. Run scheduled PostgreSQL backups using an approved tool such as `pg_dump` or a managed provider's backup service.
2. Encrypt backup files and transfer them to a separate protected storage location.
3. Apply retention and access policies.
4. Record backup timestamp, database/environment, size, checksum and result.
5. Alert authorized operators when a backup fails.
6. Periodically restore a backup into an isolated environment.
7. Verify schema, record counts and application functionality after restoration.

### 19.3 Restore procedure

Restoration must be restricted to authorized technical operators and require explicit confirmation. Verify the target environment before restore. Preserve a pre-restore backup. Record the operator, reason, source backup and result. Never test restoration against the live production database.

---

## 20. Security and privacy operating checklist

Before each release and periodically thereafter, verify:

- HTTPS is enforced.
- Production cookies are Secure, HTTP-only and appropriately SameSite.
- CORS permits only approved origins.
- CSRF defenses match the cookie/session architecture.
- Authentication endpoints are rate-limited.
- Passwords use a strong password hashing algorithm such as Argon2id.
- Authorization is enforced in the API.
- Inputs are validated server-side.
- Rich-text output is sanitized.
- File uploads validate actual file type, size and ownership.
- Secrets are stored outside source control.
- Payment webhook signatures are verified.
- Sensitive records are access-restricted.
- Error messages do not disclose internal details.
- Dependencies are scanned and updated under change control.
- Audit logs capture sensitive operations without recording secrets.
- Backup files are encrypted and access-controlled.
- Privacy, cookie and data-retention notices are accurate.

Use a recognized security checklist such as OWASP ASVS as a verification reference. A checklist is not a substitute for testing and, where appropriate, an independent security assessment.

---

## 21. Operational schedules and responsibilities

The exact schedule should be agreed with the church and hosting provider. The following is a suggested operating model.

| Frequency | Responsible role | Activities |
|---|---|---|
| Daily | Administrator / assigned operators | Review new inquiries, content queues, prayer requests, event registrations, payment exceptions and system alerts |
| Daily | Content Editor | Review scheduled posts, broken media reports and publishing queue |
| Daily | Finance Manager | Review payment exceptions and reconcile supported giving channels |
| Weekly | Administrator | Review dashboard trends, upcoming events, advertisements and unresolved inquiries |
| Weekly | Content Editor | Review content accuracy, freshness, internal links and SEO metadata |
| Weekly | Technical Operator | Review application errors, failed jobs, storage and database health |
| Monthly | Super Administrator | Review user access, role assignments, integrations, backups and dependency updates |
| Monthly | Finance Manager | Reconcile donations, refunds, reversals and campaign totals |
| Monthly | Platform team | Review performance, accessibility, security findings and recovery readiness |
| Before each release | Technical Operator / QA | Run migrations in staging, tests, build, smoke tests and rollback readiness checks |

Do not assign finance, privacy or security responsibilities to staff without the required authorization and training.

---

## 22. Incident response and support flow

### 22.1 Incident categories

- **P1 — Critical:** Suspected data breach, unauthorized financial activity, production database loss, full site outage or compromised privileged account.
- **P2 — High:** Core workflows unavailable, payment verification broken, widespread login failures or major data inconsistency.
- **P3 — Medium:** A module or integration is impaired but a safe workaround exists.
- **P4 — Low:** Cosmetic issue, minor content display problem or non-critical enhancement.

### 22.2 Response process

1. Record the incident, reporter, time and affected service.
2. Assign severity and incident owner.
3. Preserve relevant logs and evidence.
4. Contain the issue without destroying evidence.
5. Protect users and suspend compromised credentials or integrations where necessary.
6. Restore service using the approved recovery procedure.
7. Verify database integrity and critical workflows.
8. Communicate status through approved channels.
9. Record root cause and corrective actions.
10. Close only after verification and documentation.

For suspected personal-data or financial incidents, follow the organization's approved legal, regulatory and payment-provider notification procedures.

---

## 23. Production configuration and environment management

Use separate `.env` files or secret-manager configurations for development, staging and production. Commit only `.env.example` with variable names and safe placeholder values.

Typical configuration groups:

```dotenv
NODE_ENV=
PORT=
WEB_ORIGIN=
API_BASE_URL=
DATABASE_URL=
SESSION_SECRET=
ACCESS_TOKEN_SECRET=
REFRESH_TOKEN_SECRET=
COOKIE_DOMAIN=

EMAIL_PROVIDER=
EMAIL_API_KEY=
EMAIL_FROM_ADDRESS=
EMAIL_FROM_NAME=

STORAGE_PROVIDER=
STORAGE_BUCKET=
STORAGE_REGION=
STORAGE_ACCESS_KEY=
STORAGE_SECRET_KEY=
STORAGE_PUBLIC_BASE_URL=

PAYMENT_PROVIDER=
PAYMENT_PUBLIC_KEY=
PAYMENT_SECRET_KEY=
PAYMENT_WEBHOOK_SECRET=

ANALYTICS_PROVIDER=
GA4_MEASUREMENT_ID=
SEARCH_CONSOLE_SITE_URL=

SENTRY_DSN=
REDIS_URL=
```

The actual variable set must match the integrations selected by the project. Do not define unused secrets merely for appearance. Never place private provider keys in React/Vite variables exposed to the browser. Prefixes such as `VITE_` are public at build time and must contain no secrets.

Production configuration must define:

- Approved frontend and API domains.
- HTTPS and reverse proxy behavior.
- Secure cookie settings.
- Database SSL and connection limits as required by the host.
- Persistent object storage.
- Email sending domain and provider credentials.
- Payment production credentials and webhook URL.
- Analytics and consent configuration.
- Monitoring and alerting.
- Backup and restore policy.
- Log retention.

---

## 24. Release and go-live workflow

```text
Developer completes change
          |
          v
Code review and static checks
          |
          v
Unit / API / integration tests
          |
          v
Build frontend and backend
          |
          v
Deploy to staging
          |
          v
Run migrations on staging
          |
          v
Run end-to-end and acceptance tests
          |
          v
Review security, performance and logs
          |
          v
Approve release and verify rollback plan
          |
          v
Deploy to production
          |
          v
Run production smoke tests
          |
          v
Monitor errors, jobs, payments and database
          |
          v
Close release with evidence and notes
```

### Go-live acceptance gates

A release must not proceed if any of the following critical conditions apply:

- Production database migration has not been tested in staging.
- Login or API authorization can be bypassed.
- Private prayer requests or sensitive financial records are publicly accessible.
- Payment webhooks can mark unverified payments successful.
- Critical database integrity tests fail.
- Backup restoration has not been verified for the agreed recovery plan.
- Required production secrets are missing or exposed.
- Core public and admin workflows fail.
- Known critical security findings remain unmitigated.

Non-critical issues may be released only with documented risk acceptance, owner and resolution target.

---

## 25. Required production acceptance tests

The following end-to-end scenarios must pass in staging before production release. Payment and email tests must use provider sandbox/test facilities until production credentials and approval are available.

| ID | Scenario | Expected result |
|---|---|---|
| ADM-001 | Admin signs in with valid credentials | Secure session established and dashboard loads |
| ADM-002 | User without permission opens restricted module | API returns forbidden; no sensitive data is returned |
| ADM-003 | Editor creates and submits an article | Draft persists and enters correct review state |
| ADM-004 | Authorized editor publishes approved article | Public page displays the correct database record |
| ADM-005 | User changes branding | Settings persist and public website reflects approved changes |
| ADM-006 | Events Manager creates event | Event appears on public site when published |
| ADM-007 | Visitor registers for open event | Registration persists and capacity is respected |
| ADM-008 | Visitor submits prayer request | Request is private and visible only to authorized staff |
| ADM-009 | Visitor submits testimony | Request remains unpublished until consent and moderation are complete |
| ADM-010 | Finance reviews payment webhook | Valid event is reconciled once; duplicate event is idempotent |
| ADM-011 | Invalid payment callback arrives | No successful donation is recorded |
| ADM-012 | Advertising campaign reaches end date | Campaign stops serving according to schedule |
| ADM-013 | Visitor submits inquiry | Inquiry persists and enters correct work queue |
| ADM-014 | Newsletter user unsubscribes | Future marketing sends are suppressed |
| ADM-015 | Staff uploads approved media | File is validated, stored and usable by authorized content |
| ADM-016 | Admin exports report | Export reflects selected filters and user permission |
| ADM-017 | Authorized operator creates backup | Backup artifact and metadata are recorded |
| ADM-018 | Operator restores backup to isolated environment | Restored database passes integrity and smoke tests |
| ADM-019 | User logs out or is disabled | Session is revoked and protected access is denied |
| ADM-020 | Scheduled content reaches publication time | Server-side job publishes once and records result |

Store test reports, timestamps, environment identifiers and failure details. Never include real passwords, payment secrets or unnecessary personal data in evidence.

---

## 26. Definition of Done and implementation status

Use the following status labels in project management and handover records:

- **Not Implemented:** No usable implementation exists.
- **Partially Implemented:** Some workflow steps exist, but the full workflow is incomplete.
- **Implemented:** Code and configuration exist, but verification is incomplete.
- **Tested:** The defined tests passed in a named environment.
- **Live / Verified:** The real integration or deployed workflow has been successfully exercised in the target live environment.
- **Blocked:** A specific external dependency, approval, credential or access requirement prevents completion.

A module is considered complete only when:

1. The required UI exists and is usable.
2. The API endpoint exists and is protected.
3. Server-side validation and business rules are implemented.
4. PostgreSQL persistence and relationships work.
5. Loading, empty, success and error states are handled.
6. Roles and permissions are verified.
7. Audit events exist for sensitive operations.
8. Automated tests cover core and negative scenarios.
9. Relevant integrations are tested or explicitly marked Blocked.
10. The module is documented for administrators and operators.

### Final handover record

Complete this section during the real deployment handover:

| Item | Handover value |
|---|---|
| Production website URL | To be entered after deployment |
| Admin URL | To be entered after deployment |
| API URL | To be entered after deployment |
| Production database host | Record securely; do not publish credentials here |
| Deployment date | Record actual date |
| Release / commit identifier | Record actual commit or release tag |
| Backup location | Record protected location, not public credentials |
| Backup restoration test | Pass / Fail + evidence reference |
| Email provider | Configured provider and test evidence |
| Payment provider | Configured provider and sandbox/live verification state |
| Analytics | Configured property and verification state |
| Monitoring | Configured service and alert test |
| Outstanding blockers | List owner and target resolution date |
| Accepted risks | Record approver, reason and expiry/review date |

---

## 27. Administrator daily operating checklist

Use this as a practical daily routine, adapting it to staff roles and church operations.

### Start of day

- [ ] Sign in using an individual account; do not share administrator credentials.
- [ ] Review system alerts and failed background jobs.
- [ ] Review new inquiries and assign owners.
- [ ] Review prayer requests using privacy rules.
- [ ] Review testimonies awaiting moderation.
- [ ] Check scheduled posts and upcoming church events.
- [ ] Review payment exceptions if assigned to Finance.
- [ ] Review advertising campaigns due to start or expire if assigned to Advertising.

### During operations

- [ ] Create and update content using the editorial workflow.
- [ ] Check dates, Bible references, links, images and spelling before publishing.
- [ ] Confirm events show the correct venue, timezone and registration status.
- [ ] Record inquiry follow-ups and outcomes.
- [ ] Review permissions before assigning staff access.
- [ ] Report suspicious activity or system errors promptly.

### End of day

- [ ] Ensure urgent inquiries have an owner.
- [ ] Check failed payment/email/job alerts where assigned.
- [ ] Confirm important content changes were saved and published correctly.
- [ ] Sign out on shared or public devices.
- [ ] Record unresolved operational issues for the next shift.

---

## 28. Technical ownership and change control

The platform should maintain a clear distinction between church ownership, editorial responsibility, finance responsibility and software development support.

- Church management approves public identity, policies, financial procedures and authorized staff roles.
- Content leadership approves editorial standards and publication workflow.
- Finance leadership approves giving reconciliation, refund and reporting procedures.
- System administrators manage user access and operational settings within delegated authority.
- Technical maintainers manage source code, infrastructure, upgrades, backups and incident remediation.

Developer attribution may be displayed as **“Developed by Ebeneza Tech Solution Ltd.”** Company contact details and website links must be entered only after they are verified.

All production changes should be reviewed, recorded and deployed through the release process. Avoid undocumented edits directly on the production server.

---

## 29. Final operational standard

The administration system is production-ready only when it is secure, connected to the live PostgreSQL database, operationally documented and verified through real workflows.

A visually complete dashboard is not sufficient. Each module must have its full user journey, API behavior, database rules, permission checks, audit trail and tests.

The platform must never claim that a donation was received, an email was delivered, an advertisement was viewed, a backup was completed or a system is healthy unless the relevant provider or service has confirmed the result.

When a required external service is not configured, display its state accurately and provide a controlled setup process for an authorized administrator.

**Primary standard: Protect people and their data, keep records accurate, make administration accountable, and ensure that public content and church services remain reliable.**
