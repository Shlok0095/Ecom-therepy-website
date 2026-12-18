# Where to change things

Everything a non-developer is likely to edit lives in one of a few small files. Pages read from these files, so a change is made once.

| To change | Edit |
| --- | --- |
| The call number, the WhatsApp number, the pre-filled WhatsApp messages | `lib/contact.ts` |
| Prices, packages, what is included or excluded, add-ons, timelines, GST rate, the price disclaimer | `lib/pricing-data.ts` |
| Plain-language service copy, the six workflow steps, delivery notes, service FAQs, the enquiry button text | `lib/service-guide.ts` |
| Service names, descriptions and highlights | `lib/content.ts` |
| Deliverables, technologies, business value, use cases, related services | `lib/service-details.ts` |
| Homepage and pricing FAQs | `lib/faq.ts` (answers that mention prices are computed from the price file) |
| Industries on the homepage | `lib/industries.ts` |
| The six stages on the Process page | `lib/process-stages.ts` |
| The four figures under the homepage buttons (years in business, projects delivered, happy clients, countries) and the founding year | `lib/stats.ts` (see "Trust figures" below) |
| The five solution groups (digital marketing, data, messaging, industry software, IT staff augmentation): names, every facility in each, steps, roles | `lib/solutions.ts` (see "Solutions and specialisms" below) |
| The named kinds of work inside each service (Shopify, Android, AWS, VAPT...) | `lib/specialisms.ts` |
| The technology rows on the homepage | `lib/site.ts` (`TECH_STACK` fills rows 1 and 2, `MORE_TECH` row 3), logos in `components/home/Technologies.tsx` |
| Photos, alt text and credits | `scripts/images/sources.json`, then `node scripts/build-images.mjs` |
| Email address (where enquiries are sent), website and its address, location, response time, social links | `lib/site.ts`, `lib/social.ts` |
| Loader timings | `components/site/SiteLoader.tsx` (`MIN_VISIBLE_MS`, `MAX_WAIT_MS`, `FADE_MS`) |
| Colours, borders, surfaces, shadows, focus ring | `tailwind.config.ts` and the `:root` block of `app/globals.css` (see "Theme" below) |
| The typeface | `app/layout.tsx` (Geist from the `geist` package, exposed as `--font-geist-sans`; the Tailwind `font-sans` stack in `tailwind.config.ts` points at it) |
| Whether photos are black and white | `--photo-filter` in `app/globals.css` (`none` today, so photos show their real colours; `grayscale(1) contrast(1.06)` for black and white) |

## Theme: white and black

The site is bright and minimal, in the style of Vercel's own site: white is the dominant background, black carries the headings and primary actions, greys carry secondary text and borders, and orange is a restrained accent. Change a colour in both `tailwind.config.ts` and the `:root` block of `app/globals.css` (the CSS variables mirror the Tailwind tokens for places that cannot use classes).

| Role | Value |
| --- | --- |
| Page / secondary / alternate section / card / elevated | `#FFFFFF` / `#FAFAFA` / `#F7F7F7` / `#FFFFFF` / `#FCFCFC` |
| Text: headings / body / secondary / muted / disabled | `#000000` / `#333333` / `#666666` / `#888888` / `#AAAAAA` |
| Borders: default / subtle / strong / hover | `#EAEAEA` / `#F0F0F0` / `#DCDCDC` / `#BDBDBD` |
| Primary button | black fill, white text, `#333333` on hover |
| Secondary button | white fill, black text, `#DCDCDC` border, `#F5F5F5` on hover |
| Accent | `#FF8A3D` (gradient `#F45B4A` to `#FFB347`) |
| Focus ring | `#000000` |

Use `#888888` (`text-fg-dim`) only for placeholders, small icons and decorative numerals. It is 3.5:1 on white, so readable copy uses `#666666` (`text-fg-muted`, 5.7:1) or darker.

The accent is used sparingly: the rotating word in the home headline, the small dot on section labels and the hero pill, and the loader and scroll-progress bars. Everything else is black, white and grey. Do not add it to buttons, cards or borders.

The older token names are kept so existing class names still work, but every value now follows the light palette: `violet` is the black primary (use `text-on-primary` on a `bg-violet` fill), `violet-soft` a dark grey, `cyan` the secondary grey, `midnight`/`graphite`/`charcoal`/`slate`/`haze` the surface ladder, `fg`/`fg-body`/`fg-muted`/`fg-dim` the text ladder, `line` the borders. The hero is a white surface like the rest of the site (`stage-*` are black and grey inks). The laptops in the hero and the services showcase keep their dark device screens, as product shots do on a white page; their colours (violet and cyan accents on a navy interface) and the technology marks' official brand colours are fixed values, not tokens. The hero's decorative layers (waves, discs, skyline, orbits, particles, technology tiles and marks) are pale greys with dark marks.

Selection is black on white, the scrollbar is a grey thumb, and photos are shown in their real colours. One CSS variable controls it (`--photo-filter`, applied to every `<img>` in `<main>`; add `data-keep-colour` to an image to exempt it). Set `--photo-filter: grayscale(1) contrast(1.06)` for black and white.

## Contact details (`lib/contact.ts`, `lib/site.ts`)

These were given by the site owner on 2026-12-18 and are used everywhere (header, footer, contact page, home contact block, floating buttons, structured data, the pricing guide):

| What | Value | Where |
| --- | --- | --- |
| Email (enquiries are addressed here) | `info@ecomtherapy.tech` | `SITE.email` in `lib/site.ts` |
| Website | `ecomtherapy.tech` (`https://ecomtherapy.tech`, no `www`) | `SITE.website`, `SITE.url` in `lib/site.ts` |
| WhatsApp | +91 94304 47195 | `CONTACT.whatsappNumber` (`919430447195`), `CONTACT.whatsappDisplay` |
| Calls (the only number) | +91 99349 45261 | `CONTACT.phones` |

- `CONTACT.whatsappNumber` is digits only with the country code and no plus sign, which is what `wa.me` expects.
- `CONTACT.phones` is a list; the first entry is behind the floating call button. Add a second entry and it appears on the Contact page, the home contact block and the footer.
- The call number is also printed in the company's own pricing guide (`public/ecom-therapy-pricing-guide.html`); change it there too if it ever changes.
- `GENERAL_WHATSAPP_MESSAGE` is used by the floating button on pages that are not a service page. `serviceWhatsAppMessage(title)` is used on a service page, by its enquiry buttons and by the floating button. `solutionWhatsAppMessage` does the same for a solution page.

## Prices (`lib/pricing-data.ts`)

- Every amount is in rupees and, by default, **includes 18% GST** (`PRICING_META.pricesIncludeGst`). The ex-GST split is shown under each package price. To quote ex-GST instead, set `pricesIncludeGst: false`; labels and the breakdown adapt.
- Each service has three packages (`packages[0]` is the "Starting at" price shown on cards, rows, the page title and the structured data), a "Not included" list, add-ons, and support options. A support option points at a Maintenance plan by id (`website-care`, `business-care`, `application-care`), so a maintenance price is typed once.
- Mark a package `scopeBased: true` to show "Starting from" instead of "Starting at" (larger scopes whose final price comes from a written scope).
- `PRICING_META.disclaimer` is shown wherever prices appear. `PRICING_META.reviewedOn` records when the prices were last compared with the market.
- The pricing guide at `public/ecom-therapy-pricing-guide.html` is a separate, hand-written document. If you change an entry price here, update the guide too; the test suite checks that each entry price still appears in it.
- How the numbers were chosen, and what to confirm before publishing, is in `docs/pricing-research.md`. The package contents, timelines, revision counts, bug-fix periods and response levels are **proposals** and should be confirmed by the company.

## Trust figures (`lib/stats.ts`)

The row under the homepage buttons is read from this file: **Years in Business, 200+ Projects Delivered, 50+ Happy Clients, 5+ Countries**. The numbers count up once when they scroll into view (React Bits Count Up) and show their final value immediately under reduced motion.

**The owner supplied these on 2026-12-18 and they are shown as given.** They are the company's own claims, not something the code can count, so confirm each is true before launch. Each entry has a `source` note saying so.

- **Years in Business is computed**, not typed: `FOUNDED_YEAR = 2022` and the figure is the current year minus 2022 (4+ in 2026, 5+ from January 2027, and so on). To change it, edit `FOUNDED_YEAR`.
- Change another number: edit `to` (and `suffix`). Add or remove an entry and the row follows (four across on a wide screen, two by two on a phone).
- A figure nobody has confirmed yet must set `illustrative: true`. Production builds drop illustrative entries, so a placeholder can never be published as a real company figure.

## Solutions and specialisms (`lib/solutions.ts`, `lib/specialisms.ts`)

`lib/solutions.ts` is the catalogue behind the /solutions pages: five groups (Digital Marketing, Data Engineering & Analytics, Business Messaging & Automation, Industry Software, IT Staff Augmentation), each with its facilities, the steps of how it works and, for staffing, its roles and skills. Add a group or a facility there and it appears on the /solutions index, on its own page (`/solutions/<slug>`, with each facility as an anchor, `#<id>`), in the homepage "Beyond custom software" cards, the footer, the sitemap and the contact form's service list. Icons are keys into `components/solutions/SolutionIcon.tsx`.

These offerings have **no prices**. Each page says they are quoted to your requirements and offers WhatsApp (with a message already written, `solutionWhatsAppMessage` in `lib/contact.ts`) and the enquiry form with the topic preselected. Prices for the nine services stay in `lib/pricing-data.ts`.

`lib/specialisms.ts` lists the named kinds of work inside each service (for example Shopify and WordPress under web development, Android, iOS and Flutter under mobile, AWS, Azure and Google Cloud under DevOps and cloud). They appear under "Specialisms" in the Key capabilities section of that service's page. A service with no entry shows no such block.

Both files were written at the owner's request to list these facilities. **Confirm that Ecom Therapy offers each item before launch, and delete any it does not.** The wording is original to this site.

## Photos (`scripts/images/sources.json`)

All photos are hosted locally in `public/images` as optimised WebP (at most 1440px wide) with a small blurred placeholder, and are lazy-loaded below the fold (the first image on a page is loaded eagerly). They come from Pexels and Unsplash under those sites' free licences; `docs/image-credits.md` lists every photo, photographer and source page.

1. Edit the entry in `scripts/images/sources.json` (`cdnUrl`, `alt`, credit fields), and delete its file in `scripts/images/raw/` so the original is fetched again.
2. Run `node scripts/build-images.mjs`. It rewrites `public/images/*`, `lib/image-manifest.ts` and `docs/image-credits.md`.
3. Use the image in code with `<SiteImage id="..." />` (`components/media/SiteImage.tsx`). The id is a key of the manifest, so TypeScript flags a mistyped one.

Image ids: `service-<slug>-1` and `-2` for each service (`-1` is the page hero, `-2` the overview), `solution-<slug>-1` and `-2` for each solution group (the same two roles), `industry-<name>`, `stage-<name>`, `about-team`, `about-workspace`, `about-review`, `contact-support`. A service never shares a photo with another service.

## Loader

A branded loader covers the very first load of a tab. It shows the logo and a thin progress bar, waits for the fonts and the first (above-the-fold) images, never shows for less than half a second or more than three seconds, and then fades. It does not appear again in the same browser tab (a `sessionStorage` flag), and is skipped for `prefers-reduced-motion` quickly. If scripts fail, a CSS fail-safe hides it after 4.5 seconds; with scripts disabled it is not shown at all. While it is up, the hero's CSS animations and GSAP timelines are paused, so the ambient hero motion begins when the page is revealed. (The hero subtitle's blur-in text effect starts on its own schedule, so on a first visit part of it plays behind the loader.) To remove it, delete `<SiteLoader />`, the boot `<script>` and the `<noscript>` line from `app/layout.tsx`.

Route changes inside the site use `app/loading.tsx`, a quiet skeleton with the same footprint as a page header.

## Floating WhatsApp and call buttons (`components/site/FloatingContact.tsx`)

Fixed to the bottom-right: a call button (`tel:` link) above a WhatsApp button. WhatsApp opens in a new tab with a message that names the service when you are on a service page. Tooltips appear on desktop only; both buttons have accessible names and visible keyboard focus. The footer adds bottom padding on phones so they never cover its links.

## The enquiry form (`components/contact/ContactSection.tsx`)

The form sends enquiries **by email to `SITE.email` (info@ecomtherapy.tech)**. It validates the fields (name, email, message are required; phone, company, service and budget are optional) and then opens the visitor's email app with a message already addressed to that address, with a subject ("Enquiry: <topic>") and a body listing every answer. There is no server behind the form, so nothing is delivered until the visitor presses send in their email app; for that reason the page never shows a "thank you" or "sent" message, and the note under the button says what will happen. WhatsApp is a separate, optional route (the buttons on the page, the floating button).

If you want enquiries to arrive without the visitor's email app (a direct delivery from the server), the form needs a small backend or a form service; that was not added because it needs an account and credentials. A service or solution page's "Request a quote" button links to `/contact?service=<slug>`, which preselects that topic.

## SEO

- Each service page has its own title ("<Service> in India, from ₹X") and description (from `lib/service-guide.ts` and the price file), a canonical URL, Open Graph data, and structured data (Service with an INR offer, FAQ, breadcrumbs).
- Each solution page has its own title ("<Group> in India"), description, canonical URL, Open Graph data and structured data (Service with an offer catalogue of its facilities, and breadcrumbs). There are no prices in it.
- `app/sitemap.ts` and `app/robots.ts` list every page. They use `SITE.url` in `lib/site.ts` (`https://ecomtherapy.tech`).

## Phones and the buttons' GPU contexts

Every button (and the round social tiles in the footer and on the Contact page) is the React Bits Specular Button, which draws its moving edge highlight on a small WebGL canvas. Browsers allow only a limited number of live WebGL contexts (about 16 on desktop, fewer on phones). A page with many buttons used to exceed it, and the browser then replaced the oldest canvases with a "sad face" placeholder, which showed as broken boxes in the footer on phones. The button now (see "LOCAL (4)" in `components/reactbits/SpecularButton.tsx`) holds a context only while it is within about 320px of the screen, hides its canvas if the browser takes the context away, and rebuilds it when it returns. At most 8 are live at once on any page. The look and motion are unchanged; if WebGL is unavailable the buttons simply show their plain white or black style.

## Motion

The existing animations (hero, services coverflow, technologies rows, buttons, reveals) were not changed, including when the site moved to the white-and-black theme: only colours (and the typeface) changed. The one addition from that change is a colour fade on button hover (the fill moves from black to `#333333` on the primary button, or from white to `#F5F5F5` on the secondary one, over the same 150 ms and easing the button press already uses; instant under reduced motion). New motion is limited to: the loader, a restrained count-up on the hero figures, a gentle tilt on each service page's hero photo, a soft glare on photo cards, a spotlight on pricing cards, and a staggered reveal on the plain-language headline. All of it respects the visitor's reduced-motion setting.

## Free React Bits components used

Spotlight Card (pricing packages, the homepage security panel and the solution facility cards), Tilted Card (service hero photo), Glare Hover (photo cards), Scroll Reveal (plain-language headline), Count Up (the hero figures), Animated Content (through the site's `Reveal`), plus the components already in use (Depth Carousel, Specular Button, Logo Loop, Split Text and others). React Bits has no free Preloader, so the loader is custom. Masonry was not used because the site has no real project gallery that needs it. No Pro component was used.
