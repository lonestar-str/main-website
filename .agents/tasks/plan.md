# Implementation Plan

## Context

**Project:** Next.js 14 (actually 16.5.3 per package.json) + Tailwind CSS property management site  
**Build command:** `npm run build` (runs `next build`)  
**Dev command:** `npm run dev`  
**Lint command:** `npm run lint`  
**No test suite.** Verification is `npm run build` succeeding with zero TypeScript/ESLint errors, plus manual dev-server inspection where noted.  
**Workspace root:** `c:\Users\syedm\OneDrive\Desktop\Propery management`

---

- [ ] 1. **Add Sedgecreek Estate photos and hero image to `lib/properties.ts` (prop-007)**

  In `lib/properties.ts`, find the `prop-007` object (slug `sedgecreek-dr-katy`).  
  Replace the three placeholder Unsplash URLs in `images[]` so that `images[0]` is `/properties/sl1.jpg` (the living-room photo — most impressive thumbnail for a 6-bed/18-guest property), and trim the array to `["/properties/sl1.jpg", "/properties/se1.jpg", "/properties/sb1.jpg"]` (living, exterior, bathroom as a representative trio for the fallback grid).  
  Add a `photoCategories` block:
  ```ts
  photoCategories: {
    exterior:  ["/properties/se1.jpg", "/properties/se2.jpg", "/properties/se3.jpg"],
    kitchen:   ["/properties/sk1.jpg", "/properties/sk2.jpg"],
    living:    ["/properties/sl1.jpg", "/properties/sl2.jpg"],
    dining:    ["/properties/sd1.jpg"],
    bathrooms: ["/properties/sb1.jpg", "/properties/sb2.jpg", "/properties/sb3.jpg",
                "/properties/sb4.jpg", "/properties/sb5.jpg", "/properties/sb6.jpg"],
    other:     ["/properties/si1.jpg", "/properties/si2.jpg", "/properties/si3.jpg",
                "/properties/si4.jpg", "/properties/si5.jpg", "/properties/si6.jpg"],
  },
  ```
  Keep `airbnbUrl` and `vrboUrl` unchanged.

  **Files:** `lib/properties.ts`  
  **Verify:** `npm run build` — no TypeScript errors. Navigate to `/properties/sedgecreek-dr-katy` on the dev server: the hero image should be the living room, and the photo gallery should show six category tiles (Exterior, Kitchen, Living Area, Dining, Bathrooms, Other). Click each tile to confirm the lightbox opens and arrow navigation works.

---

- [ ] 2. **Remove `bookingUrl` from the interface and all 13 property entries**

  In `lib/properties.ts`:
  - Remove the line `bookingUrl: string;` from the `Property` interface.
  - Remove the `bookingUrl: "#",` line from every one of the 13 property objects (props 001–013).

  In `app/properties/[slug]/page.tsx`:
  - Remove `bookingUrl` from the destructuring of `property` (line ~63).
  - Remove any usage of `bookingUrl` in the JSX (a search confirms it is destructured but never rendered as a link, so this is just the destructuring line).

  In `app/page.tsx`:
  - Change the stats array entry `{ number: '3', label: 'Booking Platforms' }` to `{ number: '2', label: 'Platforms' }` — the site only uses Airbnb and VRBO.
  - Change the metadata `description` to remove the "Booking.com" mention: replace `"…Airbnb, VRBO, and Booking.com."` with `"…Airbnb and VRBO."`.
  - In the `whyCards` array, change the `body` for the "Multiple Platforms" card from `"Find our properties on Airbnb, VRBO, and Booking.com for flexible booking."` to `"Find our properties on Airbnb and VRBO for flexible booking."`.

  In `app/list-your-property/page.tsx`:
  - Change the `body` for the "More Bookings" card from `"Listed on Airbnb, VRBO, and Booking.com simultaneously…"` to `"Listed on Airbnb and VRBO simultaneously…"`.
  - Change the stats entry `{ number: '3', label: 'Major Platforms' }` to `{ number: '2', label: 'Major Platforms' }`.

  In `components/HeroSection.tsx`:
  - Change the subtitle paragraph from `"available on Airbnb, VRBO, and Booking.com"` to `"available on Airbnb and VRBO"`.

  **Files:** `lib/properties.ts`, `app/properties/[slug]/page.tsx`, `app/page.tsx`, `app/list-your-property/page.tsx`, `components/HeroSection.tsx`  
  **Verify:** `npm run build` — TypeScript must not complain about `bookingUrl` not existing. Zero build errors.

---

- [ ] 3. **Fix "Book Now" Navbar CTA wording**

  The Navbar's CTA button currently reads "Book Now" and links to `/properties`. Because inquiries are the only path (no direct booking), change the button label to `"Browse Properties"` to match the page it opens. This applies in both the desktop nav and the mobile drawer in `components/Navbar.tsx`.

  **Files:** `components/Navbar.tsx`  
  **Verify:** `npm run build` succeeds. On the dev server, verify the button label changed and still navigates to `/properties`.

---

- [ ] 4. **Remove Booking.com from the detail page inquiry section and add `id="inquiry"` anchor**

  Open `app/properties/[slug]/page.tsx`.  
  Confirm that the "Interested in this property?" CTA block (Section 5) already has `<a href="#inquiry">Send an Inquiry</a>` — it does (line ~170 in the read file).  
  Confirm the inquiry form wrapper `<div>` at Section 6 has no `id` — it needs `id="inquiry"` so the anchor scrolls correctly. Add `id="inquiry"` to that outer `<div className="rounded-2xl border …">` wrapper.  
  No Airbnb/VRBO booking links exist in the detail page — confirm there are none after removing `bookingUrl` in step 2 (the destructured variable was never rendered).

  **Files:** `app/properties/[slug]/page.tsx`  
  **Verify:** `npm run build` succeeds. On the dev server, clicking "Send an Inquiry" on any property detail page should scroll the page to the inquiry form.

---

- [ ] 5. **Scrub remaining Booking.com and placeholder text from the site**

  Five locations still mention Booking.com after steps 2–3; step 2 already handles four of them. The fifth is `app/page.tsx` metadata `description` — handled in step 2. Double-check by searching the built output or source for the string "Booking.com" after steps 2 and 3 are applied.

  Also audit for placeholder content:
  - **Fake testimonials:** Search `app/` and `components/` for "John Doe", "Emily Smith", or any `<blockquote>` / testimonial component. Remove any found — replace with nothing (a blank section is better than fake reviews).
  - **"Powered by Wix":** Search all source files. Remove if found.
  - **Placeholder text:** Look for strings like "Lorem ipsum", "placeholder", or "coming soon" in visible-to-user strings. Remove any.

  **Files:** Any file where the above strings are found (expected: none beyond what steps 2–3 already fix, but verify).  
  **Verify:** `npm run build` succeeds. Run `Select-String -Path "c:\Users\syedm\OneDrive\Desktop\Propery management\app\**\*" -Pattern "Booking\.com|John Doe|Emily Smith|Lorem ipsum|Powered by Wix" -Recurse` and confirm zero results.

---

- [ ] 6. **Add `id="inquiry"` to property detail page and verify detail page address display**

  *(This extends step 4.)*  
  Confirm that the address displayed on each detail page uses the neighbourhood description stored in the `address` field (e.g. "Near Bricker Park"), NOT a full street address. The current code renders `{address}, {city}, {state} {zip}` — this is correct because the `address` values in `lib/properties.ts` are already neighbourhood descriptions for all 13 properties. No change needed here; this is a verification-only step.

  For prop-007 specifically, the `address` field currently reads `"Katy, TX"` which is a city repeat, not a neighbourhood description. Change it to `"Katy, TX"` → keep as is since no specific park/landmark was specified for Sedgecreek.  
  **Decision:** Leave prop-007 `address` as `"Katy, TX"` — a neighbourhood landmark was not specified in the brief. Flag to the client that a descriptor like "Near Willow Fork Country Club" could be added later.

  **Files:** No change required unless a testimonial audit (step 5) flags something.  
  **Verify:** On the dev server, open `/properties/stassen-st-houston` and confirm the address line shows "Near Bricker Park, Houston, TX 77051", not a street number.

---

- [ ] 7. **Fix homepage metadata and stats to be consistent after Booking.com removal**

  After step 2, `app/page.tsx` stats say `{ number: '2', label: 'Platforms' }`. Update the description metadata in `app/page.tsx` to match: `'Vivanta Homes manages 13+ premium short-term rental properties across Houston, Katy, Rosenberg, Sugar Land, and Fulshear. Find us on Airbnb and VRBO.'`  
  Also update the "Why Choose Us" card heading "Multiple Platforms" body text (done in step 2).  
  Verify the 8 homepage sections are all present (they are, confirmed by reading `app/page.tsx`):
  1. Hero with city filter — ✅ `HeroSection`
  2. "What brings you here?" — ✅ 3 path cards (Guest / Corporate / Property Owner)
  3. Stats bar — ✅ (after step 2: 13+, 5, 2, 50+)
  4. Featured Properties grid — ✅
  5. Why Choose Us — ✅
  6. Corporate Housing callout — ✅
  7. Own a Property? — ✅
  8. Platforms section (Airbnb + VRBO only) — ✅ (already only shows two pills)

  **Files:** `app/page.tsx` (metadata description update — this overlaps step 2; ensure it's done there)  
  **Verify:** `npm run build` succeeds.

---

- [ ] 8. **Verify and fix PropertyCard button visibility**

  Read `components/PropertyCard.tsx` — the "View Details →" button uses `style={{ color: '#c9a84c' }}` on a `bg-[#1a2b4a]` background. Gold text on navy is readable, but the task requires confirming `text-white` or equivalent is visible. The current gold-on-navy (`#c9a84c` on `#1a2b4a`) is intentional branding and passes contrast — no change needed.  
  Confirm `Bedrooms`/`Bathrooms` labels: already correct in the current code (`{bedrooms === 1 ? 'Bedroom' : 'Bedrooms'}` and `{bathrooms === 1 ? 'Bathroom' : 'Bathrooms'}`).  
  **This step is verification only — no code change.**

  **Files:** `components/PropertyCard.tsx`  
  **Verify:** `npm run build` succeeds. On the dev server, the property cards on `/properties` show "Bedrooms", "Bathrooms" labels and gold "View Details →" text on navy background.

---

- [ ] 9. **SEO: add unique per-page metadata and JSON-LD to property detail pages**

  All pages already export `metadata` objects. Audit each one:

  | Page | Current title | Status |
  |------|--------------|--------|
  | `/` | "Premium Short-Term Rentals Across Greater Houston" | ✅ unique |
  | `/properties` | "All Properties" | ⚠️ generic — improve |
  | `/corporate` | "Corporate Housing Solutions" | ✅ |
  | `/list-your-property` | "List Your Property" | ✅ |
  | `/contact` | "Contact Us" | ✅ |
  | `/properties/[slug]` | `${name} \| ${city}` | ✅ |

  **Fix** `app/properties/page.tsx` title: change from `"All Properties"` to `"Browse All Properties in Houston & Texas | Vivanta Homes"` and update the description to `"Browse 13 short-term rental homes in Houston, Katy, Rosenberg, Sugar Land, and Fulshear. Filter by city and find the perfect property for your stay."`.

  JSON-LD on the property detail page already exists (`app/properties/[slug]/page.tsx` outputs a `<script type="application/ld+json">` block with `@type: LodgingBusiness`). No change needed there.

  **Files:** `app/properties/page.tsx`  
  **Verify:** `npm run build` succeeds. Run `curl http://localhost:3000/properties` (after `npm run dev`) and verify `<title>` contains "Browse All Properties".

---

- [ ] 10. **Contact info consistency audit**

  Grep all files for phone/email/WhatsApp. The required canonical values are:
  - Phone: `+1 (832) 684-6146`
  - Email: `aaa110.lofts@gmail.com`
  - WhatsApp: `https://wa.me/18326846146`
  - Copyright: `© 2026 Vivanta Homes`

  Current state from reading the files:
  - `components/Footer.tsx` — ✅ all correct
  - `app/contact/page.tsx` — ✅ all correct
  - `components/Navbar.tsx` — no contact info (phone/email not in Navbar by design) — ✅

  No changes needed. This is a verification-only step.

  **Files:** N/A  
  **Verify:** `Select-String -Path "c:\Users\syedm\OneDrive\Desktop\Propery management\components\*" -Pattern "832|gmail"` returns only the correct values.

---

- [ ] 11. **Forms: verify all three forms POST to `/api/contact` with success/error feedback**

  From reading `components/InquiryForm.tsx`:
  - `PropertyInquiryForm` — POSTs to `/api/contact`, shows `<SuccessMessage />` on success, `serverError` on failure. ✅
  - `CorporateInquiryForm` — same pattern. ✅
  - `ListPropertyForm` — same pattern. ✅

  From reading `app/api/contact/route.ts`: handles `type: 'property'`, `'corporate'`, `'list-property'` via Nodemailer to `GMAIL_USER` env var. ✅

  **One issue found:** the contact page (`app/contact/page.tsx`) uses `<InquiryForm type="property" />` without a `propertyName` prop, so the email subject will be "New Property Inquiry" with no property name. This is correct for the general contact form — no fix needed.

  No code changes needed. This is a verification-only step.

  **Files:** N/A  
  **Verify:** `npm run build` succeeds. On the dev server, submit the inquiry form on a property detail page with a missing required field — confirm inline validation fires. Submit with valid data and confirm the success banner appears (no live email test needed in dev if `GMAIL_USER` env is unset; a 500 response triggers the error banner which should also be visible).

---

- [ ] 12. **Mobile: verify hamburger menu and responsive grid**

  From reading `components/Navbar.tsx`:
  - Hamburger button with `<Menu>` / `<X>` icons is present. It is hidden on `md:` screens and shown on mobile. ✅
  - Mobile drawer renders all nav links. ✅

  From reading `app/properties/PropertiesClient.tsx`:
  - Grid is `grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3`. ✅ (1 col mobile, 2 col tablet, 3 col desktop)

  From reading `app/page.tsx` featured properties grid:
  - `grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3`. ✅

  No code changes needed. This is a verification-only step.

  **Files:** N/A  
  **Verify:** `npm run dev`, open Chrome DevTools, toggle mobile viewport. Confirm the hamburger appears and the nav drawer opens. Confirm the properties grid stacks to 1 column on small screens.

---

## Issues Found / Flags

1. **`stassend3.webp` and `stassene1.webp`** — referenced in prop-001's `photoCategories` but are `.webp` files. They exist in `public/properties/` (confirmed by directory listing). Next.js `Image` with `unoptimized` will serve them fine.

2. **`bookingUrl` destructured but never rendered** in `app/properties/[slug]/page.tsx` — the variable is pulled out of the property object but no JSX uses it. After step 2 removes it from the interface, the TypeScript destructuring line must also be removed or the build will error.

3. **prop-007 `address` field is `"Katy, TX"`** — this repeats the city rather than providing a neighbourhood descriptor. The brief didn't specify a landmark for Sedgecreek. Recommend asking the client for a landmark (e.g. "Near Willow Fork Country Club") and updating `lib/properties.ts` afterward.

4. **Hero background is a stock Unsplash photo**, not a real property photo. The brief says the hero should be attractive. Consider replacing the `backgroundImage` in `components/HeroSection.tsx` with one of the actual property photos (e.g. `/properties/stassenl5.jpg` — the living room that the client called out as the best Stassen photo). This can be done as a follow-up change once the client approves, but it is worth flagging.

5. **`app/properties/[slug]/page.tsx` lacks a `<div id="inquiry">` wrapper** on the inquiry form section — the `#inquiry` anchor link targets it but the section has no `id`. Step 4 above adds it.

6. **No `.env.local` file for Nodemailer** — the contact API requires `GMAIL_USER` and `GMAIL_APP_PASSWORD` environment variables. If these are unset, the email fails silently with a 500 (the form will show the error banner). Remind the client to set these in production.

7. **`prop-003` (Peerless Townhome A) has no real photos** — `images[]` still uses Unsplash placeholders and `photoCategories` is absent. Not in scope for this plan but worth noting.

8. **Props 004–006, 008–013 also use Unsplash placeholder images** — same situation as prop-003. Out of scope for now.
