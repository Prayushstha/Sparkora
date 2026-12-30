# Phase 11 — Store and business information

## Objective

Help customers explore sample branches and preview a customer care enquiry.

## Completed Work

Added a searchable directory, branch links, contact placeholders and local form validation.

## User Experience

Open Our stores in the footer. Search by city or branch name, then choose Ask about this branch. The form preselects that branch. A direct visit to Contact starts a general enquiry.

## File Structure

- `src/types/branch.ts` defines Branch, including optional hours and contact details.
- `src/data/branches.ts` holds the fictional directory.
- `src/features/branches/` shares the list between screens.
- `src/app/router.tsx` routes the two storefront pages.

## Component Breakdown

`StoresPage` renders matching cards and a clear-search action on empty results. `ContactPage` pairs business information with a form for branch, name, email and message. The first invalid field receives focus.

## Application Logic

BranchProvider initializes its list once from getBranches. The directory keeps the query locally. The link carries only the branch ID. The contact form prevents submission, checks native constraints and trimmed values, then resets on success. No message is retained.

## Code Reference

- `src/services/branchService.ts` — getBranches
- `src/features/branches/BranchProvider.tsx` and `src/features/branches/useBranches.ts` — BranchProvider and useBranches
- `src/pages/storefront/StoresPage.tsx` — StoresPage
- `src/pages/storefront/ContactPage.tsx` — ContactPage and validate

## Dependencies

Existing React, React Router and Lucide packages.

## Verification

TypeScript, lint, changed-file formatting and production build passed. Chromium checked search, clearing, branch selection, invalid and valid forms and absence of outgoing submissions. Both pages fit at 320, 390, 768, 1024 and 1440 pixels.

## Known Limitations

Replace sample locations with verified records and connect a customer care service before accepting enquiries. No actual addresses, social links, hours or telephone numbers were supplied.

## Suggested Git Commit

`feat: implement branch discovery and business information`

## Next Phase

Phase 12 introduces the branch seller dashboard.
