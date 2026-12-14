# Environmental Services

A standalone Hertfordshire waste collection website, built independently of LIFT. React, TypeScript and Vite frontend with a small Node HTTP server. Deploys on Railway from this repository.

## Current release: public preview

All prices are explicitly **examples**. No payment is taken, no personal details are submitted, and no booking or collection date is confirmed. Customers can browse items, add quantities and packages, check indicative postcode coverage, and download a local collection estimate or enquiry draft. Their basket persists only in their own browser.

Features include domestic, commercial and probate service sections; eight catalogue filters; search; an editable basket; three itemised packages with calculated savings; local postcode checks; accessible dialogs; and desktop/mobile layouts. Custom SVG illustrations and self-hosted fonts avoid external asset requests.

Sofas and upholstered chairs are flagged for handling assessment. Loose foam and liquids are enquiry only. No claim is made about licences, insurance, customer reviews, recycling rates, or guaranteed availability. Relevant operating guidance: https://www.gov.uk/guidance/manage-waste-upholstered-domestic-seating-containing-pops

## Run

Node 22+ (Node 24 recommended).

```sh
npm ci
npm run build
npm start
```

The server listens on `0.0.0.0` and Railway's `PORT` (default 3000). Health endpoint: `/api/health`. Development: `npm run dev`. There is no database, payment connection or shared infrastructure with LIFT.

## Validation

```sh
npm test
npx playwright test
```

Browser tests launch the built production server on port 4173. Install Chromium with `npx playwright install chromium` when needed. Browser screenshots and reports are not committed.

## Before live bookings

Replace example catalogue/package prices in `src/catalog.ts` and verify unit limits and service coverage. Add verified business contact details, waste carrier and operating information, final service terms, tax treatment and a business privacy notice. Implement a durable booking backend and owner notification destination, then test delivery end to end. Add scheduling/payment only after the operating process is defined. Update the visible preview labels and remove `noindex,nofollow` from `index.html` only when the site is ready for customers.

Preview copy and browser downloads intentionally do not imply that an enquiry was sent. No API accepts personal details. Do not enable live acceptance by changing labels alone.

## Infrastructure separation

Use only the Environmental Services Railway project and this repository. Do not attach LIFT services, variables, domains, payment accounts or databases.

## Fonts

DM Sans and Manrope are bundled from Fontsource. Their SIL Open Font License files are included in the respective npm packages. All website illustrations are project-local SVG.
