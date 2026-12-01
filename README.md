# FlightDealFinder

Premium responsive Next.js flight-discovery website for **flightsdealfinder.com**.

## Included
- Original FlightDealFinder logo asset and branded responsive header
- Refined navigation alignment, mobile menu and Deals / Destinations dropdowns
- Premium flight-search panel at the top of every page
- Round-trip / one-way selector, airport suggestions, swap route, dates, travelers and cabin class
- Home, deals, domestic and international destinations, individual destination pages
- About, Contact, Privacy Policy, Terms, Cancellation & Refund, Cookie Policy, Disclaimer and Advertisement Disclosure pages
- Footer with business address and policy navigation

## Business details included
7900 N Stadium Dr, Unit 256, Houston, TX 77030, United States

The phone number was not provided, so the header is configured to show a professional “Speak with our team” prompt until you add it.

## Add your phone number
Copy `.env.example` to `.env.local` and set:

```env
NEXT_PUBLIC_BUSINESS_PHONE=+1XXXXXXXXXX
```

Use your actual verified number. Restart the local server after changing environment variables. Add the same variable in Vercel under Project → Settings → Environment Variables, then redeploy.

## Run locally
Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev
```
Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Deploy
Push the complete project to GitHub, import the repository at https://vercel.com/new, choose Next.js and deploy. Build command: `npm run build`.

## Important before launch
- Connect the Amadeus API using secure server-side route handlers and Vercel environment variables. The current search form is a UI prototype and does not retrieve live fares or issue tickets.
- Connect the contact form to a verified email or form service; its current submission is local only.
- Review policy copy and business/legal details with an appropriate professional before launch.
- Add the verified phone number and any support email you want publicly displayed.

TheFondTravels was used only as a high-level layout reference. This project uses its own branding, generated logo and independently written UI copy.
