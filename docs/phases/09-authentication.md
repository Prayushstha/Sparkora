# Phase 09 — Authentication interface

## Objective

Demonstrate customer sign-in, registration, password recovery and sign-out with fictional inputs. Keep the shopping bag independent of the temporary session.

## Completed Work

- Added responsive sign-in, registration and recovery forms using existing theme and form styles.
- Added inline validation, first-error focus and independent password visibility controls.
- Connected the header and account destination to a shared, memory-only demo session.
- Preserved shopping, checkout and the guest bag without requiring authentication.

## User Experience

Open **Sign in** from the header or mobile menu. Enter a fictional address such as `mira@example.test` and any made-up password of at least eight characters. Sign-in displays the generic name **Demo customer**. No registration is required.

**Create an account** additionally asks for a fictional name and a matching password confirmation. The session screen shows the submitted name. Sign out or reload to end the session. A later sign-in does not retrieve an earlier registration.

**Forgot password?** opens a local email form, followed by a new password and confirmation step. A completion message links back to sign-in. No email is sent and no password is changed.

## File Structure

- `src/pages/account/` contains the authentication flow and session screen.
- `src/features/auth/` contains shared fields, the form, validation and session context.
- `src/App.tsx`, `src/app/router.tsx`, `src/components/header/header.tsx` and `src/constants/navigation.ts` integrate authentication into the storefront.

## Component Breakdown

`AuthPage` selects the heading, guidance and form for each step. `AuthForm` chooses the required fields and handles submission. `AuthField` connects errors to inputs and controls visibility for one password at a time. `SessionPage` provides a signed-in greeting, shopping link and sign-out button.

## Application Logic

Routes use distinct keys to reset form state between login, registration and recovery. Recovery changes steps locally, remounts the form and focuses the new heading. Submission prevents a browser form request. Validation checks the email format, a name containing a letter when required, an eight-character minimum for nonblank passwords and matching confirmation where applicable. Invalid submission focuses the first failing input.

`App` holds a nullable display name in React state. Only the registration display name passes out of the form. Login accepts any valid demo input. The app never passes email or password values to a service, route or storage API. Guest visits to `/account` redirect to `/login`. Signed-in visits to the auth forms redirect to `/account`. These redirects simulate navigation and provide no security.

A future backend must verify identity, manage sessions, authorize protected operations and handle recovery. The prototype has no real authentication or persistent customer records.

## Code Reference

| File                                | Definitions                                 |
| ----------------------------------- | ------------------------------------------- |
| `src/app/router.tsx`                | `AppRoutes` registers the four destinations |
| `src/App.tsx`                       | `App` owns the demo session                 |
| `src/features/auth/useAuth.ts`      | `DemoSession`, `AuthContext`, `useAuth`     |
| `src/features/auth/validation.ts`   | `validateAuth`, `AuthMode`, `AuthErrors`    |
| `src/features/auth/AuthField.tsx`   | `AuthField`                                 |
| `src/features/auth/AuthForm.tsx`    | `AuthForm`, `submit`                        |
| `src/pages/account/AuthPage.tsx`    | `AuthPage`, `success`                       |
| `src/pages/account/SessionPage.tsx` | `SessionPage`                               |
| `src/components/header/header.tsx`  | `NavActions`, `HeaderDialog`                |

## Dependencies

No new packages. The implementation uses React state and context, React Router, Lucide icons and native form controls.

## Verification

- TypeScript, ESLint, changed-file Prettier checks and production build passed.
- Chromium on the local development server checked sign-in overflow at 320, 360, 390, 768, 1024, 1440 and 1920px. Also reviewed registration at 360px in dark mode.
- Verified required fields, malformed email, short and mismatched passwords, first-error focus, keyboard submission, visibility controls, recovery, sign-in, registration, desktop and mobile account navigation, sign-out, refresh and guest bag preservation.
- The completed run recorded only local GET requests. Test input values were absent from observed requests, URL, history state, web storage and accessible cookies. No console, page or request errors were observed.

## Known Limitations

Only a display name is held for the current session. There is no real account, credential verification, message delivery or order history. No physical device, password manager or screen reader was tested.

## Suggested Git Commit

`feat: implement customer authentication prototype`

## Next Phase

Phase 10 will build the customer account overview, orders, addresses, wishlist and settings after approval.
