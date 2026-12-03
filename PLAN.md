# SignalGuard Technologies — Website Development Plan

> **Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · Vercel
> **Tagline:** *Intelligent Security. Reliable Systems.*
> **Main edge:** Substantial bundle discounts for businesses that take CCTV installation + POS setup together. We supply both.
> **Location:** Tamale, Northern Region, Ghana. Serves clients nationwide.

Keep this file in the project root and tick the boxes as you go.

---

## 1. What the site must do

0. **Sell the edge: Security + POS bundle discounts.** SignalGuard installs CCTV *and* supplies its own POS software, so businesses can get both from one provider at a substantial discount. No single-service installer or software vendor can match that. The home page, the bundle page and every CTA should push this message.
1. **Get calls and WhatsApp messages.** Most clients in Ghana will tap to call or chat before they fill in a form. Put the click-to-call and WhatsApp buttons on every screen.
2. **Show that the work is real.** Use photos of jobs you completed, list the areas you have worked in, and add testimonials. This builds trust in a business that is not registered yet.
3. **Explain each service clearly** so customers know what they get, without you needing to quote prices.
4. **Rank on Google for local searches** such as "CCTV installation Tamale", "DStv installer Tamale", "Starlink installation Northern Region".
5. **Load fast on mobile data.** Keep pages light and use optimised images.

---

## 2. Brand system (taken from the flyer)

### Colours
| Token | Hex (approx.) | Use |
|---|---|---|
| `navy-950` | `#06173A` | Footer, darkest sections |
| `navy-900` | `#0A2A5E` | Main dark background |
| `blue-700` | `#1450A3` | Section backgrounds, cards |
| `blue-500` | `#1E73D8` | Links, icons |
| `cyan-400` | `#3FB6F2` | Logo glow, highlights, focus rings |
| `orange-500` | `#F28C1E` | CTAs ("Contact Us"), checkmarks, "Technologies" wordmark |
| `orange-600` | `#D9730A` | CTA hover |
| `white` | `#FFFFFF` | Text on dark backgrounds |
| `slate-100` | `#EEF3FA` | Light sections |

> Use a colour picker on the original logo file to get the exact hex values, then update the tokens.

### Typography
- **Headings:** *Poppins* or *Montserrat* (600/700). Both are close to the rounded geometric look of the flyer.
- **Body:** *Inter* (400/500).
- Load fonts with `next/font/google` so there are no layout shifts and no extra network requests.

### Visual language
- Deep blue gradients with faint circuit or tech textures in the background.
- Diagonal and curved section dividers, echoing the white sweep on the flyer.
- Rounded image tiles (radius ~16px) with a thin white border.
- Orange appears only on actions and checkmarks. Keep it scarce so it stands out.
- Use the shield-and-orbit logo mark as the favicon and in the navbar.

### Assets to prepare
- [ ] Logo as **SVG** (full logo, mark only, white version). If you only have it as an image, get it traced or redrawn.
- [ ] Favicon set (`icon.png` 512×512, `apple-icon.png` 180×180).
- [ ] Open Graph image, 1200×630.
- [ ] **Real job photos**: 3–6 per service. Replace stock photos of foreign technicians with photos of your own installations.

---

## 2b. Trust & security-first design direction

**Goal:** within 5 seconds a visitor should feel *"These people take security seriously. I can trust them with my home, shop and data."*

### Design mood: "Calm control room"
Picture a modern security operations centre: dark, calm, precise, always watching, never noisy. Premium rather than flashy.

| Element | Direction |
|---|---|
| **Base** | Deep navy-to-near-black (`#050E22` → `#0A2A5E`) for the hero, bundle band and footer. Alternate with clean light sections (`#F5F8FC`) so pages don't feel heavy. |
| **Accent glow** | Cyan (`#3FB6F2`) for "live/secure" signals: status dots, scan lines, focus rings, thin borders. |
| **Action colour** | Orange only on buttons and offers, so every CTA stands out clearly. |
| **Surfaces** | "Glass" panels (`backdrop-blur`, 1px border `white/10`, soft inner glow) that look like monitoring dashboards. |
| **Texture** | Very faint grid / circuit pattern + subtle radial glow behind the shield logo. Never busy. |
| **Typography** | Strong, tight headings (Montserrat/Poppins 700), generous spacing, short sentences. A monospace accent (JetBrains Mono) for small labels like `● SYSTEM SECURE`, `24/7 MONITORING`, `CAM 04 · LIVE`. |
| **Imagery** | Your real installs, colour-graded cool/blue for consistency. Close-ups of clean cable work, mounted cameras, neat racks, POS at a counter. No cheesy stock "hacker in a hoodie". |
| **Icons** | Thin-line icons (lucide): `ShieldCheck`, `Cctv`, `Lock`, `Radar`, `Wifi`, `Satellite`, `ScanFace`, `Server`. |
| **Motion** | Slow and purposeful: shield draws itself on load, a camera "scan line" sweeps the hero image once, counters tick up, cards fade in. Respect `prefers-reduced-motion`. |

### Signature hero (home page)
- Full-height dark hero. Left: headline, sub-line, 2 CTAs. Right: a **"live monitoring" panel mock-up**: a 2×2 grid of your real install photos styled as camera feeds (`CAM 01 · Shop Front · ● REC`, timestamp ticking), plus a small POS sales widget, so the CCTV + POS bundle is visible at a glance.
- Small status pill above the headline: `● Systems secured across Northern Ghana`.
- Headline example: *"Security You Can See. Systems You Can Trust."*

### Trust signals to include (honest ones only)
- **"Our Security Promise"** section (short and concrete):
  1. We change every default password and hand the credentials to you only.
  2. Your camera layout, recordings and network details stay confidential. We never share them.
  3. Remote viewing is set up securely (strong passwords, updated firmware, no open ports left exposed).
  4. Our technicians are identifiable and work by appointment.
  5. Your POS data is backed up and belongs to you.
  6. 30 days free support after installation; POS subscribers get ongoing support while subscribed; other support on request (wording in `content/policies.ts`).
- **Installation standards:** neat cabling, labelled cables, weatherproofing, a handover walkthrough, a written warranty period.
- **Brands we install** (Hikvision, Dahua, etc.): only brands you actually use.
- **Real numbers** once you have them ("40+ installations", "15 businesses on SignalGuard POS"). Until then, leave counters out rather than inventing them.
- **Real testimonials** with name, business and town (with permission). Photos of the client at their premises help even more.
- **Clear contact presence:** two phone numbers, WhatsApp, email, business hours, "Based in Tamale" with a map.
- Once you register the business, show the **registration number** in the footer. It adds a lot of credibility.

> ⚠️ Never use fake reviews, fake client logos, fake certifications or invented stats. One discovered fake destroys trust for a security company faster than any other kind of business.

### The website itself must be secure (people will notice)
A security company with an insecure site loses credibility immediately.
- [ ] HTTPS everywhere (automatic on Vercel) + custom domain.
- [ ] Security headers in `next.config.ts`: `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Frame-Options: DENY`.
- [ ] Aim for an **A grade on securityheaders.com** and Mozilla Observatory, and mention it on the About page ("Our own website is held to the same standard").
- [ ] Contact form: server-side zod validation, honeypot, rate limiting, Cloudflare Turnstile (free, privacy-friendly CAPTCHA), no secrets in client code.
- [ ] Minimal third-party scripts (each one is a risk and slows the site down).
- [ ] Privacy policy that follows Ghana's **Data Protection Act, 2012 (Act 843)**: what you collect, why, how long you keep it, and how to ask for deletion.
- [ ] Small "🔒 Your details are sent securely and never shared" note under every form.
- [ ] `security.txt` at `/.well-known/security.txt` with a contact email. It's a small detail that security-minded visitors notice.
- [ ] Dependencies kept up to date (enable Dependabot on GitHub).

### Copy tone
Confident, calm, specific. Talk about outcomes and protection, not jargon.
- ✅ "Know who comes in, what goes out, and every cedi you sell, even when you're away."
- ✅ "Watch your shop live from your phone, securely."
- ❌ "We are the best and most cheapest security company in Ghana!!!"

### Pages that carry extra trust weight
- **Home:** hero monitoring panel → Security Promise → bundle → services → proof (projects + testimonials).
- **About:** your story, values, installation standards, coverage area, the promise again in more detail.
- **`/security-promise`** (optional standalone page that the footer and forms link to).

---

## 3. Sitemap

```
/                      Home
/services              All services overview
/services/[slug]       One page per service (5 pages, statically generated)
/software              Catalogue of software products we sell / license
/software/[slug]       One page per software product (features, plans, demo link)
/business-bundle       CCTV + POS bundle offer for businesses (our main edge)
/projects              Portfolio / gallery of completed jobs
/about                 Story, mission, why choose us, coverage area
/contact               Form + phones + WhatsApp + email + map
/request-quote         Detailed quote form (or a modal from any CTA)
/faq                   Optional (can live on service pages instead)
/security-promise      Our security & confidentiality commitments (optional standalone)
/privacy               Privacy policy (needed once you collect form data)
```

### Service slugs
| Slug | Title |
|---|---|
| `cctv-installation` | CCTV Camera Installation |
| `satellite-tv` | TV Satellite Installation & Troubleshooting (Multi TV, DStv, GoTV, etc.) |
| `intercom-installation` | Intercom Installation |
| `starlink-networking` | Starlink & Network Installations |
| `software-management-systems` | Software & Management Systems (links to `/software`) |

> **Note:** These five services follow the project's official list. The current flyer shows "TV Cabling" and "Telephony" instead of "Intercom", and misspells "Satelite". Update it on the next print run so the flyer matches the website.

### Software slugs (`/software/[slug]`)
| Slug | Product | Status |
|---|---|---|
| `signalguard-pos` | **SignalGuard POS**: offline-first, multi-till point of sale for shops, supermarkets, pharmacies, liquor stores (retail & wholesale) | Live — link the Vercel demo |
| `custom-management-systems` | Custom management systems built to order (inventory, school, hospitality, etc.) | Built on request |
| *add more as they are ready* | e.g. inventory system, school management, hotel/guest-house system | Mark as "Coming soon" until they have a demo |

> Only list a product as available once it has a working demo. Unfinished products should be labelled "Coming soon" or collected under "Custom systems".

---

## 4. Page-by-page content

### Home `/`
1. **Navbar** (sticky): logo · Services ▾ · Software · **Business Bundle** (highlighted with a small "Save" badge) · Projects · About · Contact · **[Call Now]** button (orange). On mobile the Sheet menu lists the bundle first, under the call/WhatsApp buttons.
2. **Hero:** dark "control room" hero (see 2b) with headline + tagline + 2 CTAs (**Get the Business Bundle** / **Chat on WhatsApp**) + the live-monitoring panel (camera feeds + POS widget).
   - Example headline: *"Security You Can See. Systems You Can Trust."* or *"Protect Your Business and Run It Smarter: CCTV + POS from One Trusted Team."*
   - Sub-line: *"Businesses that install CCTV and our POS together save big on both."*
3. **Trust strip:** "Based in Tamale · Serving all of Ghana · Quick response within Tamale · Clean, professional installs"
3b. **Our Security Promise:** 6 short commitments on glass cards with shield icons (see 2b).
4. **Business Bundle highlight** (orange-accented band): CCTV icon + POS icon → "Bundle discount" badge, 3 benefits (one installer, one support line, lower total cost) → **[See the Bundle]**.
5. **Services grid:** 5 cards (icon, title, one line of description, "Learn more →").
6. **Software showcase:** SignalGuard POS card (screenshot, 3 key features, **[Try Demo]** + **[View all software]**).
7. **Why choose SignalGuard:** 4 points. Lead with "Hardware *and* software from one provider, with bundle discounts", then 30 days free support, nationwide coverage, quality installs.
8. **How it works:** 1. Paid site survey → 2. Proposed plan & your input → 3. Installation → 4. Handover & 30-day support. (Satellite TV and software: Contact us → Quote → Installation/Setup & 30-day support, no paid survey.)
9. **Recent projects:** 3–6 photos with the location and job type.
10. **Testimonials:** 3 quotes (collect these from real clients with their permission).
11. **CTA band:** "Opening a shop or upgrading one? Get CCTV + POS together and save." + phones.
12. **Footer:** logo, short blurb, quick links, services, software, contact, socials, © year.

### Service page `/services/[slug]`
- Hero with the service name and a short pitch
- "What we do": bullet list
- "Ideal for": homes, shops, offices, schools, churches/mosques, hotels
- Packages or options (e.g. 4-camera kit, 8-camera kit). **Prices are optional.** "Request a quote" works fine.
- Process steps (`service.process` picks the survey or no-survey steps)
- Gallery (filtered to this service)
- FAQs for this service (also good for SEO)
- Quote CTA with the service already selected in the form

### Software catalogue `/software`
- Intro: "Software built in Ghana, for Ghanaian businesses: works offline, supports retail & wholesale, with 30 days free support."
- Product cards from `content/software.ts`: logo/screenshot, name, who it's for, 3–4 key features, status badge (*Available* / *Coming soon* / *Custom*), **[Learn more]** + **[Try Demo]** where a demo exists.
- "Need something custom?" band → quote form with `service=software-management-systems`.
- Bundle reminder: "Buying POS for your shop? Add CCTV and get a bundle discount."

### Software product page `/software/[slug]`
- Hero: name, one-line pitch, screenshot/mockup, **[Try Live Demo]** + **[Request Setup]**
- Who it's for (shops, supermarkets, pharmacies, liquor/drinks stores, restaurants)
- Key features (for SignalGuard POS: works offline, multiple tills, retail & wholesale pricing, stock management, sales reports, cloud sync)
- Screenshot gallery
- Plans: Monthly / Yearly subscription (show prices or "Contact for pricing")
- What's included in setup: installation, data import, staff training, 30 days free support
- **Bundle box:** "Add CCTV installation and save X%"
- FAQs + CTA

### Business Bundle `/business-bundle`
This is the most important sales page.
- Headline: *"CCTV + POS for Your Business. One Team, One Price, Big Savings."*
- Why it matters: protects stock and cash, tracks every sale, cuts theft and losses
- Bundle tiers (adjust to your real offers), for example:
  | Tier | CCTV | POS | Bundle benefit |
  |---|---|---|---|
  | Starter Shop | 4 cameras + DVR | SignalGuard POS, 1 till | X% off |
  | Growing Business | 8 cameras + NVR | POS, 2–3 tills | Y% off |
  | Multi-branch / Wholesale | Custom | POS multi-shop + wholesale | Ask for bundle pricing |
- What's included: paid survey (fee deducted from the installation), installation, POS setup, staff training, 30 days free support (`includes` and `bundleFaqs` in `content/bundles.ts`)
- Optional add-ons: Starlink / network setup, intercom
- Testimonials from businesses (once you have them)
- Quote form preset to `?bundle=starter` etc. + WhatsApp CTA with a prefilled message: *"Hello SignalGuard, I'm interested in the CCTV + POS business bundle."*

> Decide the real discount figures (X%, Y%) before launch. Keep them in `content/bundles.ts` so you can change them without touching components. If you prefer not to publish numbers, use "Save up to X%" or "Ask for bundle pricing".

### Projects `/projects`
- Filterable grid by service. Each item: image, title, location (town), short description.
- Start with a simple data file. Move to a CMS later if it grows.

### About `/about`
- Story: why you started SignalGuard and what you stand for
- Mission and values
- Coverage map or list (Tamale, Savelugu, Bolgatanga, Yendi, and nationwide on request)
- Team (optional, you can add this later)

### Contact `/contact`
- Phones as `tel:` links: **+233 55 045 0337**, **+233 55 085 7175**
- WhatsApp: `https://wa.me/233550450337?text=Hello%20SignalGuard%2C%20I%27d%20like%20a%20quote%20for...`
- Email: `signalguardtechnologies@gmail.com`
- Socials: Facebook & Instagram `@signalguardtechnologies`
- Form: name, phone, email (optional), service (select), location/town, message
- Embedded Google Map of Tamale (lazy-loaded)

---

## 5. Tech stack & decisions

| Concern | Choice | Why |
|---|---|---|
| Framework | Next.js latest, App Router, TypeScript | You already know it; static generation makes pages fast |
| Styling | Tailwind CSS | Brand tokens in one place, quick to build with |
| UI primitives | shadcn/ui (Button, Sheet for mobile menu, Accordion for FAQ, Select, Dialog) | Accessible, and you own the code |
| Icons | lucide-react | Light and consistent |
| Animation | Framer Motion (`motion`), used sparingly | Subtle reveal-on-scroll effects |
| Forms | react-hook-form + zod | Validation that runs on both client and server |
| Email delivery | **Resend** via a Server Action (or Formspree/Web3Forms if you want no backend) | Sends form submissions to the Gmail inbox |
| Content | TypeScript data files in `/content` at first; add a CMS (Sanity) later if needed | No setup cost to start |
| Images | `next/image`, WebP/AVIF, width ≤ 1600px | Fast loading on mobile data |
| Analytics | Vercel Analytics or Plausible | Lightweight |
| Hosting | Vercel | Free tier, deploys from GitHub on every push |
| Domain | `signalguard.com.gh` or `signalguardtech.com` (check availability) | Looks professional; `.com.gh` signals a local business |

---

## 6. Folder structure

The app lives directly in the project root (decided 2026-12-01), not in a `signalguard-web/` subfolder.

```
(project root)/
├─ app/
│  ├─ layout.tsx               # fonts, metadata, Navbar, Footer, FloatingWhatsApp
│  ├─ page.tsx                 # Home
│  ├─ globals.css              # Tailwind + brand tokens
│  ├─ services/
│  │  ├─ page.tsx
│  │  └─ [slug]/page.tsx       # generateStaticParams + generateMetadata
│  ├─ software/
│  │  ├─ page.tsx
│  │  └─ [slug]/page.tsx       # generateStaticParams + generateMetadata
│  ├─ business-bundle/page.tsx
│  ├─ projects/page.tsx
│  ├─ about/page.tsx
│  ├─ contact/page.tsx
│  ├─ request-quote/page.tsx
│  ├─ privacy/page.tsx
│  ├─ actions/send-enquiry.ts  # Server Action (Resend)
│  ├─ sitemap.ts
│  ├─ robots.ts
│  ├─ opengraph-image.png
│  ├─ icon.png
│  └─ not-found.tsx
├─ components/
│  ├─ layout/   Navbar.tsx, MobileMenu.tsx, Footer.tsx, FloatingWhatsApp.tsx
│  ├─ trust/    MonitoringPanel.tsx, CameraFeedTile.tsx, StatusPill.tsx,
│  │            SecurityPromise.tsx, BrandsStrip.tsx, InstallStandards.tsx,
│  │            GlassCard.tsx, GridBackground.tsx
│  ├─ sections/ Hero.tsx, TrustStrip.tsx, BundleHighlight.tsx, ServicesGrid.tsx,
│  │            SoftwareShowcase.tsx, WhyUs.tsx, Process.tsx, ProjectsPreview.tsx,
│  │            Testimonials.tsx, CtaBand.tsx
│  ├─ software/ SoftwareCard.tsx, PlanTable.tsx, ScreenshotGallery.tsx
│  ├─ bundle/   BundleTiers.tsx, BundleBox.tsx
│  ├─ forms/    EnquiryForm.tsx
│  ├─ seo/      LocalBusinessJsonLd.tsx
│  └─ ui/       (shadcn components)
├─ content/
│  ├─ site.ts          # name, tagline, phones, email, socials, address
│  ├─ services.ts      # array of Service objects (5)
│  ├─ software.ts      # array of SoftwareProduct objects
│  ├─ bundles.ts       # bundle tiers + discount values
│  ├─ projects.ts
│  ├─ testimonials.ts
│  ├─ faqs.ts
│  └─ promise.ts       # Security Promise items
├─ lib/
│  ├─ whatsapp.ts      # buildWhatsAppLink(message)
│  ├─ validators.ts    # zod schemas
│  └─ utils.ts
├─ public/
│  ├─ logo/ logo.svg, logo-mark.svg, logo-white.svg
│  └─ images/ services/, projects/, hero/
├─ .env.local          # RESEND_API_KEY, CONTACT_TO_EMAIL (never commit)
└─ PLAN.md
```

### Core data types
```ts
// content/services.ts
export type Service = {
  slug: string;
  title: string;
  short: string;          // card description
  icon: string;           // lucide icon name
  heroImage: string;
  features: string[];
  idealFor: string[];
  packages?: { name: string; includes: string[]; priceFrom?: string }[];
  faqs: { q: string; a: string }[];
  seo: { title: string; description: string; keywords: string[] };
};

// content/software.ts
export type SoftwareProduct = {
  slug: string;
  name: string;                 // "SignalGuard POS"
  tagline: string;
  status: "available" | "coming-soon" | "custom";
  audience: string[];           // ["Supermarkets", "Pharmacies", ...]
  features: string[];
  screenshots: string[];
  demoUrl?: string;             // Vercel demo link
  plans?: { name: "Monthly" | "Yearly"; price?: string; includes: string[] }[];
  bundleEligible: boolean;      // shows the "Add CCTV and save" box
  faqs: { q: string; a: string }[];
  seo: { title: string; description: string; keywords: string[] };
};

// content/bundles.ts
export type Bundle = {
  slug: string;                 // "starter-shop"
  name: string;
  cctv: string;                 // "4 cameras + DVR"
  pos: string;                  // "SignalGuard POS, 1 till"
  discountLabel: string;        // "Save 15%" or "Ask for bundle price"
  includes: string[];
  highlighted?: boolean;
};

// content/site.ts
export const site = {
  name: "SignalGuard Technologies",
  tagline: "Intelligent Security. Reliable Systems.",
  phones: ["+233550450337", "+233550857175"],
  whatsapp: "233550450337",
  email: "signalguardtechnologies@gmail.com",
  socials: {
    facebook: "https://facebook.com/signalguardtechnologies",
    instagram: "https://instagram.com/signalguardtechnologies",
  },
  location: "Tamale, Northern Region, Ghana",
  url: "https://signalguard.com.gh", // update once the domain is live
};
```

---

## 7. SEO checklist (local search matters most)

- [ ] Unique `title` and `description` for every page via the `metadata` export / `generateMetadata`.
- [ ] Title pattern: `CCTV Installation in Tamale | SignalGuard Technologies`.
- [ ] `LocalBusiness` JSON-LD in the root layout (name, phones, email, areaServed, sameAs socials, logo).
- [ ] `FAQPage` JSON-LD on service pages.
- [ ] `app/sitemap.ts` and `app/robots.ts`.
- [ ] Open Graph and Twitter images so links shared on WhatsApp and Facebook show a preview card.
- [ ] Alt text on every image that describes the job ("8-camera CCTV install at a shop in Tamale").
- [ ] **Google Business Profile**: create it, verify it, and link it to the site. This is the biggest win for local searches.
- [ ] Submit the sitemap to Google Search Console.
- [ ] Mention town names naturally in the content (Tamale, Savelugu, Bolgatanga, Yendi, Tolon…).
- [ ] `SoftwareApplication` JSON-LD on each software product page (name, category "BusinessApplication", offers).
- [ ] Target bundle and POS searches: "POS system Tamale", "POS software Ghana", "CCTV and POS for shops Ghana", "supermarket POS Ghana".

---

## 8. Performance & accessibility targets

- Lighthouse score ≥ 90 for Performance, Accessibility, Best Practices and SEO on mobile.
- Hero image: `priority`, sized properly, under ~200 KB.
- Use static rendering for everything except the form action.
- Colour contrast: white on navy passes. **Orange buttons use dark navy text** (about 7:1). White on `#D9730A` is only about 3:1, which fails WCAG AA for normal text, so don't use it.
- Every interactive element must work with the keyboard and show a visible focus ring (cyan).
- Tap targets at least 44px. Test on a cheap Android phone over 3G throttling.

---

## 9. Build phases

### Phase 0: Setup (½ day)
- [x] `npx create-next-app@latest` (Next.js 16.4, scaffolded into the project root)
- [x] `npx shadcn@latest init` → add `button sheet accordion select input textarea dialog`
- [x] `npm i lucide-react motion react-hook-form zod @hookform/resolvers resend`
- [x] Add the brand tokens to `globals.css` and set up fonts in `layout.tsx` (Montserrat, Inter, JetBrains Mono)
- [x] Add security headers in `next.config.ts` from day one (header-based CSP, because nonces would force dynamic rendering)
- [x] `git init` (local only)
- [ ] Create a GitHub repo, connect it to Vercel and get a first deploy working (**owner action**, needs your accounts)

### Phase 1: Foundation (1–2 days)
- [x] `content/site.ts`, `content/services.ts` (all 5 services), `content/software.ts`, `content/bundles.ts`, `content/promise.ts`, plus typed empty `projects.ts` / `testimonials.ts` (shared types in `content/types.ts`)
- [x] Navbar (sticky, glass on scroll, Services + Software dropdowns, Business Bundle link, tel link, orange "Get a Quote"), MobileMenu (Sheet), Footer, FloatingWhatsApp
- [x] `lib/whatsapp.ts` helper (`buildWhatsAppLink`, `telHref`)
- [ ] Base section and container components (moved to Phase 2, where the first real sections need them). Button variants: shadcn default = orange with navy text, `outline` works on dark
- [x] Trust kit: GlassCard, GridBackground, StatusPill, CameraFeedTile, MonitoringPanel. Preview at `/dev/kit` (noindex; **leave it out of `sitemap.ts`** in Phase 6)
- [x] Checked: build + lint clean; 360px with no horizontal scroll; mobile menu traps focus, Escape returns focus, links close it; tap targets ≥44px; desktop dropdowns work by keyboard (Enter/Tab/Escape); cyan focus ring visible; reduced motion stops the scan line and REC blink
- Temporary: text wordmark in `components/brand/Logo.tsx` until the SVG logo arrives. Business hours placeholder in `site.ts`. POS `demoUrl` unset (the demo button stays hidden)

### Phase 2: Home page (2 days)
- [x] Shared `Container` + `Section` (light / white / dark / glass) + `SectionHeader` (moved from Phase 1)
- [x] Hero (with MonitoringPanel) → TrustStrip → SecurityPromise → BundleHighlight → ServicesGrid → SoftwareShowcase → WhyUs → Process → ProjectsPreview → Testimonials → CtaBand. Copy in `content/home.ts`, "Recent work" photos in `content/gallery.ts`
- [x] Testimonials renders nothing while empty. ProjectsPreview shows the approved gallery until consented projects exist
- [x] Reveal-on-scroll (`components/motion/Reveal.tsx`): CSS + IntersectionObserver, never hides content without JS, off under `prefers-reduced-motion`
- [x] Home metadata (title, description, canonical, Open Graph) + `LocalBusiness` JSON-LD in the root layout
- [x] Performance: only the first hero image is eager/high priority, the mobile menu is code-split, and the mono font isn't preloaded. CLS ≈ 0
- [x] Checked at 360 / 768 / 1280: no horizontal scroll, panel below CTAs on mobile, all focus visible, no console errors. Screenshots in `assets/screenshots/phase-2/`
- [ ] **Re-run Lighthouse Performance after the first Vercel deploy** (PageSpeed Insights). Local Lighthouse 13.6 can't trace Chrome/Edge 158 (NO_NAVSTART)

### Phase 3: Services (1–2 days)
- [x] `/services` overview
- [x] `/services/[slug]` with `generateStaticParams` and `generateMetadata`
- [x] FAQ accordion + FAQ JSON-LD (native `<details>`, plus BreadcrumbList JSON-LD)
- [x] Branded 404 page, true 404 status for unknown service slugs (rewrite in `next.config.ts`)
- [x] `app/sitemap.ts` and `app/robots.ts` for built routes (add each new page to the sitemap as it ships)

### Phase 3b: Software & Business Bundle (1–2 days)
- [x] `/software` catalogue with status badges and demo links
- [x] `/software/[slug]` with plans, screenshots, bundle box, `SoftwareApplication` (HTML/CSS sample screen until real screenshots and the demo URL arrive) JSON-LD
- [x] `/business-bundle` page with tier cards, inclusions and a prefilled WhatsApp CTA
- [x] "Add CCTV and save" box reused on the POS page and the CCTV service page

### Phase 4: Contact & quote (1 day)
- [ ] EnquiryForm (react-hook-form + zod), pre-filled via `?service=slug` or `?bundle=slug`, with "Business bundle (CCTV + POS)" as a choice in the service select
- [ ] Server Action that sends the email via Resend. Add a honeypot field, simple rate limiting and **Cloudflare Turnstile** against spam (moved here from Phase 6 so the form is never live unprotected)
- [ ] Success state that also offers "Prefer WhatsApp? Chat now"

### Phase 5: Projects & About (1 day)
- [ ] Projects grid with service filter
- [ ] About page and coverage area

### Phase 6: SEO, polish, launch (1 day)
- [ ] JSON-LD, sitemap, robots, OG image, favicon
- [ ] `security.txt`, A grade on securityheaders.com (Turnstile is done in Phase 4)
- [ ] Privacy policy (Act 843) + optional `/security-promise` page
- [ ] 404 page, privacy page
- [ ] Lighthouse pass and fixes on a real phone
- [ ] Connect the custom domain on Vercel
- [ ] Google Business Profile + Search Console
- [ ] Put the website URL (or a QR code) on the flyer and social bios

### Phase 7: Later (after launch)
- [ ] CMS (Sanity) so you can add projects without touching code
- [ ] Blog / tips ("How many CCTV cameras does a shop need?") for SEO
- [ ] Online booking for site surveys
- [ ] Customer support ticket form for existing clients
- [ ] Price calculator for CCTV kits and bundles
- [ ] Referral / partner page for people who sell or install SignalGuard POS for commission
- [ ] Client login area for POS subscription renewals

**Estimated total:** about 10–12 focused working days for v1.

---

## 10. Content to gather before or during the build

- [ ] Bundle discount figures and tiers (or the decision to say "Ask for bundle pricing")
- [ ] SignalGuard POS screenshots (recoloured to the brand), demo URL, monthly/yearly prices
- [ ] List of any other software products and their status
- [ ] 3–6 real photos per service, plus 1–2 photos of you or the team at work
- [ ] **Written OK from each client whose camera footage appears on the site.** Our own Security Promise says recordings stay confidential, so publishing a client's camera view without consent breaks it. Blur faces and number plates, and never show screens with warnings (e.g. "factory mode is on") or unfinished config.
- Photos waiting on this live in `assets/needs-review/` (outside `public/`, so they are not served).
- [ ] 3+ client testimonials (name, town, one or two sentences, with permission)
- [ ] Brands you install (Hikvision, Dahua, etc.), if you want to show them
- [ ] Coverage area and typical response time
- [x] Business hours
- [ ] Packages or starting prices for each service (optional)
- [ ] Decide on the domain name and buy it

---

## 11. Environment variables

```bash
# .env.local  (add to Vercel → Project → Settings → Environment Variables too)
RESEND_API_KEY=re_xxxxxxxx
CONTACT_TO_EMAIL=signalguardtechnologies@gmail.com
CONTACT_FROM_EMAIL=website@yourdomain.com   # must be a domain verified in Resend
NEXT_PUBLIC_SITE_URL=https://signalguard.com.gh
```

> Until the domain is verified in Resend, you can send from `onboarding@resend.dev` to your own email for testing.

---

## 12. Kickoff prompt for an AI coding assistant in VS Code

Paste this into Claude Code / Copilot Chat once Phase 0 is done:

```
You are helping me build the SignalGuard Technologies website. Read PLAN.md in the
project root. It is the source of truth for the sitemap, brand tokens, folder structure
and phases. Follow section 2b ("Trust & security-first design direction") for every
visual decision: dark calm "control room" aesthetic, glass panels, cyan status accents,
orange only for CTAs, real photos, subtle motion. Work one phase at a time. Use Next.js App Router with TypeScript,
Tailwind and shadcn/ui. Keep all business data in /content. Do not hard-code phone
numbers or the email in components; import them from content/site.ts. Every page
must be mobile-first, statically rendered where possible, and accessible.
Start with Phase 1 and stop after it for my review.
```

---

## 13. Definition of done (v1)

- [ ] All pages in the sitemap are live on the custom domain
- [ ] Bundle offer is visible from the home page, the POS page and the CCTV page
- [ ] SignalGuard POS demo link works
- [ ] Security Promise visible on the home page; A grade on securityheaders.com
- [ ] No placeholder/stock trust claims left: every review, number and brand is real
- [ ] 5-second test: show the home page to 3 people. Do they say it looks trustworthy and professional?
- [ ] Call, WhatsApp and email buttons work on a real phone
- [ ] Contact form delivers to the Gmail inbox and is protected from spam
- [ ] Lighthouse ≥ 90 on mobile for all 4 categories
- [ ] Indexed in Google Search Console; Google Business Profile linked
- [ ] Shared link previews look right on WhatsApp and Facebook
