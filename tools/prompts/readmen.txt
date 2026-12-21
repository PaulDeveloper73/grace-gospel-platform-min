# SECURE REMEMBER ME AUTHENTICATION — COMPLETE PRODUCTION-READY IMPLEMENTATION

**Objective:** Implement a professional, secure and reliable **Remember Me** feature on the Church App login page. Users who explicitly select Remember Me should remain authenticated across browser restarts and subsequent visits for an appropriately configured period, without compromising account security, session integrity or access control.

This must be a genuine backend-supported authentication feature, not merely a frontend checkbox or localStorage workaround.

## 1. Login Page — Remember Me Checkbox

Enhance the existing login form with a professionally designed checkbox:

**☐ Remember me on this device**

Requirements:

1. Position it appropriately alongside the existing login options, such as Forgot Password.
2. Use the application's existing design system, branding and typography.
3. Ensure it works consistently across desktop, tablet and mobile.
4. Provide accessible labels and keyboard interaction.
5. Keep it unchecked by default unless an existing, explicitly documented security policy requires otherwise.
6. Do not automatically enable Remember Me without the user's consent.
7. Ensure its state is correctly submitted with the login request.
8. Preserve all existing authentication features, including email/password login, Google sign-in and other supported authentication methods.

## 2. Secure Persistent Authentication

Implement Remember Me using a secure, server-controlled persistent authentication mechanism.

When a user successfully logs in with Remember Me selected:

- Create a persistent authentication session or securely managed persistent login credential.
- Set an appropriate persistent cookie with a configurable lifetime.
- Restore the authenticated session when the user returns, including after closing and reopening the browser.
- Validate the persistent credential against the backend before granting authenticated access.
- Rotate persistent credentials securely after successful use where the chosen architecture supports token rotation.
- Maintain the user's existing account identity and authorized session context.

When Remember Me is not selected:

- Use the application's normal session lifetime.
- Do not issue a long-lived persistent login credential.
- Do not silently extend the session beyond the configured normal session policy.

**Important:** Remember Me must not mean that authentication never expires.

## 3. Cookie and Token Security

Use secure authentication practices appropriate to the existing backend architecture.

For persistent authentication cookies, enforce:

- `HttpOnly`
- `Secure` in production over HTTPS.
- An appropriate `SameSite` policy.
- Narrow, appropriate cookie path and domain settings.
- A defined expiration.
- Protection against cookie theft and replay.
- Secure token rotation and revocation where supported.

If persistent tokens are stored in the database:

1. Generate cryptographically secure, unpredictable tokens.
2. Store only a securely hashed representation of persistent credentials where feasible.
3. Associate each credential with its user, device/session record and expiration.
4. Never store raw persistent tokens in database logs.
5. Never expose persistent credentials through API responses, browser storage, application logs or frontend JavaScript.
6. Implement token rotation and replay detection where appropriate.
7. Revoke credentials after logout, account security events or expiration.

Do not store authentication tokens, refresh tokens or persistent credentials in localStorage or sessionStorage as a substitute for secure HttpOnly cookies.

If the application uses an external identity provider, follow its supported secure session and refresh-token mechanisms rather than creating a competing authentication system.

## 4. Configurable Session Duration

Enhance the appropriate central security or authentication settings to allow authorized administrators to configure Remember Me duration.

Provide sensible options such as:

- 7 days.
- 14 days.
- 30 days.
- 60 days.

Allow a custom duration only where appropriate and enforce a safe maximum.

Requirements:

- Display the current Remember Me policy clearly.
- Restrict configuration changes to authorized administrators.
- Validate duration values on the backend.
- Apply updated policies to newly issued persistent sessions.
- Define and document how existing persistent sessions are handled when the policy changes.
- Never allow frontend input to override backend session security limits.

Also maintain a separate normal-session expiration policy. Remember Me and ordinary session duration must not overwrite each other's settings.

## 5. Session Restoration Across the Entire Application

Remember Me must work consistently across the complete application, not only the login page.

Test session restoration on:

- Public website.
- Member Account Portal.
- Administration dashboard.
- All protected dashboard routes.
- Page refresh.
- Direct URL access.
- Browser restart.
- Subsequent browser visits.
- Supported Google authentication workflows.

On returning to the application:

1. Check whether a valid session or persistent authentication credential exists.
2. Validate it securely through the backend.
3. Restore the authenticated user context.
4. Retrieve the latest user roles and permissions.
5. Navigate according to the application's existing authentication and routing rules.
6. Display the correct authenticated navigation and account controls.

Do not display authenticated content before the backend has verified the session.

Avoid authentication flicker, duplicate login requests, redirect loops and unnecessary full-page reloads.

## 6. RBAC and Permission Integrity

This is mandatory.

Remember Me must never preserve permissions that a user no longer has.

Whenever a persistent session is restored:

- Retrieve or validate current user permissions.
- Respect updated role assignments.
- Respect disabled or suspended accounts.
- Respect revoked permissions.
- Respect disabled modules.
- Respect administrative restrictions.
- Reject access to unauthorized dashboard routes and APIs.

If a user's permissions change while a persistent session remains active, subsequent authorization checks must enforce the latest permissions.

If the account is suspended, disabled or otherwise restricted, revoke or invalidate the affected authentication sessions according to the application's security policy.

**Remember Me preserves authentication convenience, not permanent authorization.**

## 7. Device and Session Management

Where appropriate, introduce or enhance a secure **Active Sessions / Devices** management feature under the user's account security settings.

Allow users to review relevant information about their active sessions, such as:

- Device or browser description.
- Approximate location only where safely available and justified.
- Last activity.
- Login date.
- Session status.
- Whether a session uses persistent authentication.

Provide controls to:

- Revoke an individual session.
- Sign out from other devices.
- Revoke all active sessions.
- Review recent authentication activity.

Do not expose raw session tokens or sensitive device identifiers.

Do not rely solely on IP addresses to identify users or devices because IP addresses can change.

If device recognition cannot be implemented reliably within the existing architecture, provide secure session management without falsely claiming permanent device identity.

## 8. Logout and Session Revocation

Ensure logout behaves correctly.

When a user selects Logout:

1. Revoke the current server-side session.
2. Revoke or invalidate its associated persistent authentication credential.
3. Clear the relevant authentication cookies using matching cookie attributes.
4. Clear sensitive client-side authentication state.
5. Prevent reuse of the previous session.
6. Redirect the user according to the existing logout workflow.

If the user chooses **Sign out from all devices**, invalidate all relevant active sessions and persistent credentials.

After logout, the user must not regain access through an old Remember Me cookie.

The public website must correctly return to its anonymous state, including displaying the appropriate Sign In / Member Login navigation.

## 9. Password Changes and Security Events

Define and implement appropriate persistent-session invalidation rules for:

- Password changes.
- Password resets.
- Account suspension.
- Account disabling.
- Suspected account compromise.
- Administrative forced logout.
- Role or security policy changes where session invalidation is required.
- Expired or revoked persistent credentials.

Provide appropriate notifications for important security events where supported.

Do not unnecessarily revoke every session for harmless profile changes.

## 10. Protection Against Common Authentication Attacks

Audit the complete authentication lifecycle for:

- Session fixation.
- Session hijacking.
- Credential replay.
- Persistent token theft.
- CSRF.
- XSS.
- Brute-force login attempts.
- Credential stuffing.
- Account enumeration.
- Insecure cookie configuration.
- Concurrent session handling.
- Improper token rotation.
- Unauthorized session restoration.

Use the application's existing security middleware and authentication architecture.

Implement suitable rate limiting, login monitoring, secure token handling and session invalidation.

Do not introduce security controls that break legitimate authentication workflows.

## 11. User Experience and Error Handling

Provide clear, professional feedback for:

- Successful login with Remember Me.
- Successful login without Remember Me.
- Expired persistent session.
- Revoked persistent credential.
- Invalid authentication state.
- Suspended or disabled account.
- Session restoration failure.
- Forced logout.

When persistent authentication fails, fail securely and redirect the user to the login page with an understandable message.

Do not expose internal token validation errors, session identifiers or sensitive backend information.

## 12. Database and Backend Implementation

Inspect the existing database and authentication architecture before implementing changes.

If required, introduce a properly designed persistent-session or remembered-device table with suitable fields, such as:

- Unique record identifier.
- User reference.
- Hashed persistent credential.
- Credential family or rotation reference.
- Creation timestamp.
- Expiration timestamp.
- Last-used timestamp.
- Revocation timestamp.
- Device/browser description where appropriate.
- Relevant security metadata.

Use proper indexes, foreign keys, uniqueness constraints and database transactions.

Ensure concurrent requests cannot incorrectly reuse or rotate the same persistent credential.

Create safe migrations that preserve existing users, accounts and sessions wherever possible.

Do not store plaintext persistent tokens.

## 13. Comprehensive Testing

Create and execute automated tests covering the complete authentication lifecycle.

| Test scenario | Expected result |
|---|---|
| Login without Remember Me | Normal session policy applies |
| Login with Remember Me | Secure persistent session issued |
| Refresh browser | Authenticated session restored |
| Close and reopen browser | Session restored within configured lifetime |
| Persistent credential expires | User must authenticate again |
| Persistent credential revoked | Access denied |
| User logs out | Current session and credential invalidated |
| Sign out from all devices | All applicable sessions revoked |
| Password reset | Existing sessions handled according to security policy |
| Account suspended | Persistent authentication rejected |
| Permission revoked | Previously authorized access denied |
| Module disabled | Restricted module remains inaccessible |
| Multiple devices | Sessions independently manageable |
| Token rotation | Old credential cannot be reused |
| Browser without valid cookie | Normal anonymous experience |

Also test:

- Desktop, tablet and mobile.
- Light and dark themes.
- Google authentication, where supported.
- Login redirects.
- Protected routes.
- API authorization.
- Cookie attributes in production.
- Browser restart behaviour.
- Concurrent requests and token rotation.

Run the actual test suite, build, lint and type checks. Record the results.

## 14. Final Acceptance Criteria

The implementation is complete only when:

1. Remember Me is available and works on the login page.
2. Users explicitly choose whether to enable persistent login.
3. Persistent authentication is securely managed by the backend.
4. Authentication survives browser restarts within the configured period.
5. Ordinary sessions retain their separate expiry policy.
6. Persistent credentials can be revoked and expire correctly.
7. Logout invalidates the applicable credentials.
8. Current RBAC permissions are always enforced.
9. Suspended and disabled accounts cannot restore sessions.
10. No persistent authentication secrets are exposed to frontend storage or logs.
11. All existing login methods continue working.
12. The feature is tested across the entire application.

## 15. Implementation and Delivery Report

After implementation, provide:

- Files and components modified.
- Database migrations created.
- Backend endpoints or authentication services changed.
- Cookie and token security configuration.
- Default and configurable session durations.
- RBAC and session revocation verification.
- Automated tests executed and actual results.
- Any deployment configuration required.
- Any remaining limitations.

Use PASS, PARTIAL, FAIL or BLOCKED for each requirement.

Do not claim the feature is production-ready merely because the checkbox appears or login works once.

**Final objective:** Deliver a secure, reliable and professionally integrated Remember Me experience across the entire Church App, giving users convenient persistent authentication while preserving account security, session expiration, privacy and strict backend-enforced authorization.