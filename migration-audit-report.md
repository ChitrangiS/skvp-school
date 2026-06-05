# Migration Audit Report — Sri Kalinga Vidya Pitha (SKVP)

**Repository:** `ChitrangiS/skvp-school`
**Scope:** Migrate **content and assets only** from the legacy static site into the modern Next.js app (`school-website`).
**Status:** Analysis only — **no application code, assets, pages, components, routing, styling, or Supabase integrations were modified or moved.** No files were deleted.

---

## 0. Architecture Overview (why this matters for migration)

The two sites use fundamentally different content models:

| | Legacy site | New site (`school-website`) |
|---|---|---|
| Type | Static HTML/CSS/JS at repo root (`index.html`, `about.html`, …) | Next.js 14 App Router (`src/app/**`) |
| Content storage | **Hardcoded in HTML** | **Dynamic — Supabase tables** (`site_settings`, `notices`, `events`, `faculty`, `achievements`, `testimonials`, `toppers`, `gallery_*`, `plus_two_science`, …) |
| Images | Files in `images/` referenced by relative path | **Supabase Storage bucket `school-uploads`** (URLs stored in DB rows); `public/` holds only `robots.txt` |
| Editing | Edit HTML | Admin panel at `/admin/**` |

**Critical consequence:** The new app currently ships with **only generic placeholder seed data** (`school_name = 'School Name'`, `school_motto = 'Excellence in Education'`). There is **no SKVP-specific content anywhere in the codebase** (verified: zero matches for `kalinga|umerkote|skvp` in `src/` and `database/schema.sql`).

Therefore "migration" here means: **(a)** populating Supabase (via admin panel / seed SQL) with the legacy text content, **(b)** uploading legacy images to the `school-uploads` bucket and attaching their URLs to the right records, and **(c)** replacing placeholder SEO defaults with SKVP values. It does **not** mean copying HTML/CSS/JS into the app (explicitly out of scope).

Because most gaps are filled through **data entry and asset upload (not code edits)**, the overall migration risk is **Low–Medium**.

---

# Phase 1 — Asset Audit

### 1.1 Inventory (files physically present in `images/`)

27 files, ~39 MB total.

| File | Size | Category | Referenced by | Used? |
|---|---|---|---|---|
| `herobg.png` | 1.9 MB | Hero/Banner | `index.html` (hero) | ✅ |
| `frontimg.png` | 837 KB | Hero/Banner | — | ❌ unused |
| `about.png` | 987 KB | Campus/About | `index.html` (about) | ✅ |
| `study.jpg` | 134 KB | Campus (tile) | `index.html` | ✅ |
| `facility.JPG` | 5.0 MB | Campus (tile) | `index.html` | ✅ |
| `admin.png` | 829 KB | Campus (tile) | `index.html` | ✅ |
| `computer.png` | 1.8 MB | Campus (tile) | `index.html` | ✅ |
| `lab.jpg` | 98 KB | Campus | — | ❌ unused |
| `founder.png` | 627 KB | Faculty | `faculty.html` | ✅ |
| `principle.png` | 6.6 MB | Faculty | `faculty.html` | ✅ |
| `facgrp.png` | 6.5 MB | Faculty | `faculty.html` | ✅ |
| `ach1.jpg` | 166 KB | Achievements | `academics.html` | ✅ |
| `ach2.jpg` | 136 KB | Achievements | — | ❌ unused |
| `ach3.jpg` | 200 KB | Achievements | `academics.html` | ✅ |
| `ach4.png` | 404 KB | Achievements | `academics.html` | ✅ |
| `arch5.jpg` | 168 KB | Achievements | `academics.html` | ✅ |
| `event.JPG` | 2.2 MB | Events | `index.html`, `events.html` | ✅ |
| `event2.jpg` | 384 KB | Events | `events.html` | ✅ |
| `event3.png` | 743 KB | Events | — | ❌ unused |
| `event4.png` | 411 KB | Events | `events.html` | ✅ |
| `event5.png` | 485 KB | Events | `events.html` | ✅ |
| `event6.png` | 616 KB | Events | `events.html` | ✅ |
| `event8.png` | 621 KB | Events | `events.html` | ✅ |
| `IMG_1714.JPG` | 1.6 MB | Events | `events.html` | ✅ |
| `IMG_1737.JPG` | 2.0 MB | Events | `events.html` | ✅ |
| `IMG_1801.JPG` | 4.7 MB | Events | `events.html` (**referenced twice**) | ✅ |
| `IMG_1678.HEIC` | 2.5 MB | Events (?) | — | ❌ unused (`.HEIC` not web-renderable) |

### 1.2 Category summary

- **Logo:** None. Legacy uses a **text logo** only. New app supports `site_settings.school_logo_url` → a real logo should be sourced/created (gap, not a move).
- **Hero/Banner:** `herobg.png` (used), `frontimg.png` (unused candidate).
- **Faculty:** `founder.png`, `principle.png`, `facgrp.png`.
- **Gallery:** **No gallery image files exist.** Legacy `gallery.html` is a localStorage demo seeded with `via.placeholder.com` URLs (`gallery-scripts.js`) — i.e. **no real gallery content to migrate**.
- **Events:** `event.JPG`, `event2/4/5/6/8`, `IMG_1714/1737/1801`.
- **Campus/Facilities:** `about.png`, `study.jpg`, `facility.JPG`, `admin.png`, `computer.png`, `lab.jpg`.
- **Achievements:** `ach1`, `ach3`, `ach4`, `arch5` (used); `ach2` (unused).

### 1.3 Duplicates

- **No byte-identical duplicate files** (verified via `md5sum`).
- **One duplicate *reference*:** `events.html` displays `IMG_1801.JPG` twice (Event 7 and Event 9). Only one copy should be migrated.

### 1.4 Unused assets (present on disk, referenced nowhere)

`frontimg.png`, `lab.jpg`, `ach2.jpg`, `event3.png`, `IMG_1678.HEIC` (5 files). Per the no-delete rule, these are **flagged, not removed** — review before deciding whether to migrate.

### 1.5 Broken / missing references (referenced in HTML but **not on disk**)

| Referenced path | Referenced by | Issue |
|---|---|---|
| `images/facility1.jpg` … `facility6.jpg` (6 files) | `about.html` (Facilities gallery) | **Files do not exist** — broken images on the legacy About page |
| `assets/og-image.jpg` | `index.html` OG/Twitter tags | OG image file does not exist (and `og:url`/`og:image` contain a `https://https://` typo) |
| `facilities.html` | `index.html` quick-nav tile | Target page does not exist (broken link) |

### 1.6 Asset migration table (Source → Suggested destination → Used)

> Destination is the **Supabase Storage bucket `school-uploads`** (logical folders shown). Images are **not** copied into `public/`.

| Source path | Suggested destination | Currently used (legacy) |
|---|---|---|
| `images/herobg.png` | `school-uploads/site/hero.png` → `site_settings.school_hero_image_url` | Yes |
| `images/about.png` | `school-uploads/site/about.png` (About section) | Yes |
| `images/founder.png` | `school-uploads/faculty/founder.png` → `faculty` row | Yes |
| `images/principle.png` | `school-uploads/site/principal.png` → `site_settings.principal_photo_url` | Yes |
| `images/facgrp.png` | `school-uploads/faculty/faculty-group.png` | Yes |
| `images/ach1.jpg` | `school-uploads/achievements/ach1.jpg` → `achievements` row | Yes |
| `images/ach3.jpg` | `school-uploads/achievements/ach3.jpg` | Yes |
| `images/ach4.png` | `school-uploads/achievements/ach4.png` | Yes |
| `images/arch5.jpg` | `school-uploads/achievements/arch5.jpg` | Yes |
| `images/event.JPG` | `school-uploads/events/event.jpg` → `events` / gallery | Yes |
| `images/event2.jpg` | `school-uploads/events/event2.jpg` | Yes |
| `images/event4.png` | `school-uploads/events/event4.png` | Yes |
| `images/event5.png` | `school-uploads/events/event5.png` | Yes |
| `images/event6.png` | `school-uploads/events/event6.png` | Yes |
| `images/event8.png` | `school-uploads/events/event8.png` | Yes |
| `images/IMG_1714.JPG` | `school-uploads/events/img-1714.jpg` | Yes |
| `images/IMG_1737.JPG` | `school-uploads/events/img-1737.jpg` | Yes |
| `images/IMG_1801.JPG` | `school-uploads/events/img-1801.jpg` (migrate once) | Yes (×2) |
| `images/study.jpg` | `school-uploads/gallery/study.jpg` (campus) | Yes |
| `images/facility.JPG` | `school-uploads/gallery/facility.jpg` (campus) | Yes |
| `images/admin.png` | `school-uploads/gallery/admin-block.png` | Yes |
| `images/computer.png` | `school-uploads/gallery/computer-lab.png` | Yes |
| `images/lab.jpg` | `school-uploads/gallery/lab.jpg` | No (unused — review) |
| `images/frontimg.png` | `school-uploads/gallery/frontimg.png` | No (unused — review) |
| `images/ach2.jpg` | `school-uploads/achievements/ach2.jpg` | No (unused — review) |
| `images/event3.png` | `school-uploads/events/event3.png` | No (unused — review) |
| `images/IMG_1678.HEIC` | — (convert to JPG/WebP first, or skip) | No (unused, non-web format) |

> **Note:** Large source images (`principle.png` 6.6 MB, `facgrp.png` 6.5 MB, `facility.JPG` 5.0 MB, `IMG_1801.JPG` 4.7 MB) should be compressed/resized before upload. Next.js `next/image` will optimize delivery, and `next.config.js` already whitelists `*.supabase.co` as a remote image host.

---

# Phase 2 — Content Gap Analysis (page-by-page, old → new)

Legend: **Old-only** = exists in legacy, missing/placeholder in new app's seed data.

### Navigation map

| Legacy nav | New app nav (`Header.tsx`) | Status |
|---|---|---|
| Home | Home (`/`) | Present |
| About Us | About (`/about`) | Present |
| **Academics** | — (no `/academics`; only `/plus-two-science`) | **Missing as a dedicated page** |
| Faculty | About ▸ Faculty (`/faculty`) | Present (moved under dropdown) |
| Events | Events (`/events`) | Present |
| Gallery | Gallery (`/gallery`) | Present |
| Admissions | Admissions (`/admissions`) | Present |
| Contact | Contact (`/contact`) | Present |
| — | +2 Science, Results, Notices, Downloads, Achievements | **New additions** (no legacy source) |

**Navigation gap:** the legacy **Academics** page has no equivalent route. Its content (curriculum, streams, examination, languages) is currently homeless in the new IA. (Legacy also had a broken `facilities.html` link — no action needed beyond noting it.)

---

### Home (`index.html` → `src/app/page.tsx` + `src/components/home/*`)

| Legacy content | New target | Gap |
|---|---|---|
| Title "Best Private School in Undivided Koraput", Odia-medium tagline | `HeroSection` (`site_settings.school_name`, `school_motto`, hero image) | **Old-only** — new shows placeholder "School Name" |
| Hero image `herobg.png` | `site_settings.school_hero_image_url` | **Old-only** (image not uploaded) |
| CTA buttons "Admission Open" / "Learn More" | `HeroSection` / `CTASection` | Present (generic), wire to `/admissions`, `/about` |
| Quick-nav tiles (Academics/Facilities/Admission/Events/Contact) | No direct equivalent (nav handles this) | Minor — optional |
| About blurb + 10 "highlights" bullets | `site_settings.school_about` + About page | **Old-only** |
| Testimonials (Mrs. Sharma, Mr. Verma, Ms. Gupta) | `TestimonialsSection` ← `testimonials` table | **Old-only** (section hidden when empty) |
| Notice ticker (3 announcements) | `NoticeBoard` ← `notices` table + `AnnouncementBar` (`announcement_text`) | **Old-only** |
| Counters | `CountersSection` (`counter_*` defaults 2500/120/25/98) | Present but **placeholder numbers** — confirm real values |

### About (`about.html` → `src/app/about/page.tsx`)

| Legacy content | New target | Gap |
|---|---|---|
| Founded 2013; full institutional description | `site_settings.school_about` | **Old-only** |
| "Our Vision" paragraph | About page (vision card text) | **Old-only** (new card has no body text wired) |
| "Our Mission" — 10 bullet points | About page (mission card) | **Old-only** |
| "Facilities" paragraph + 6-image gallery | About page / gallery | **Old-only** (and the 6 `facility#.jpg` source images are **missing** — see 1.5) |
| Principal's message block | About page ← `site_settings.principal_name/message/photo_url` | **Old-only** (no principal message exists in legacy text → needs to be authored, photo `principle.png` available) |

### Admissions (`admissions.html` → `src/app/admissions/page.tsx`)

| Legacy content | New target | Gap |
|---|---|---|
| Admission process (2 steps), 2025-26 important dates | Admissions page intro / `site_settings.popup_*` | **Old-only** (new page is primarily a `submitAdmission` form) |
| "Contact Admission Office" popup form | New `submitAdmission` form (Supabase) | **Improved** — new is better; content text still missing |

### Faculty (`faculty.html` → `src/app/faculty/page.tsx` + `faculty` table)

| Legacy content | New target | Gap |
|---|---|---|
| Founder: **Adv. Satya brata Samal** (+ bio) + `founder.png` | `faculty` row (or About leadership) | **Old-only** |
| Principal: **Mr Tapas Ranjan Pattnaik** (+ bio) + `principle.png` | `site_settings.principal_*` and/or `faculty` row | **Old-only** |
| Faculty group photo `facgrp.png` + blurb | `faculty` page / gallery | **Old-only** |
| (Legacy has no individual teacher list) | `faculty` table supports per-teacher rows | New capability, optional to populate |

### Gallery (`gallery.html` → `src/app/gallery/page.tsx` + `gallery_albums/photos`)

| Legacy content | New target | Gap |
|---|---|---|
| localStorage demo with `via.placeholder.com` images | `gallery_albums` + `gallery_photos` (Supabase) | **No real legacy gallery content to migrate.** Recommend building albums from Events/Campus/Achievements images instead |

### Events (`events.html` → `src/app/events/page.tsx` + `events` table)

| Legacy content | New target | Gap |
|---|---|---|
| Intro listing event types (Annual Function, Sports Day, "My Parents My Pride", Science Exhibition, Literature Competitions) | `events` table rows | **Old-only** |
| 10 event photos (8 unique files; `IMG_1801` twice) | `events` images / gallery album | **Old-only** (images not uploaded) |

### Contact (`contact.html` → `src/app/contact/page.tsx` + `contact_messages`)

| Legacy content | New target | Gap |
|---|---|---|
| Address: SKVP, Umerkote, Nabarangpur, Odisha, PIN 764073 | `site_settings.school_address` | **Old-only** |
| Phones: +91-9937935952, +91-8018716262, +91-9937308119 | `site_settings.school_phone` | **Old-only** |
| Email: info@skhssdnk.edu | `site_settings.school_email` | **Old-only** |
| Office hours: Everyday 8 AM – 8 PM | `site_settings` (no dedicated field) | **Old-only** (needs a field or append to address) |
| Instagram: @skvp.ukt, @sri_kalinga_vidyapitha_umerkot | `site_settings.school_instagram` | **Old-only** (one field; second handle needs a home) |
| Contact form | `submitContactMessage` (Supabase) | **Improved** — new is better |

### Academics (`academics.html` → **no new page**)

| Legacy content | New target | Gap |
|---|---|---|
| Curriculum overview (NCERT + CHSE), Science stream, Arts/Upasastri stream, Penguin Play School, languages Odia/English/Hindi | **None** | **Old-only — no destination page exists** |
| Examination & assessment policy | None | **Old-only** |
| Achievements text + 4 images (`ach1/ach3/arch5/ach4`) | `/achievements` page ← `achievements` table | **Old-only** (achievements page exists; content/images not populated) |

---

### 2.1 Images present in old but missing in new

**All used legacy images are missing from the new site** (the new site has no real images yet — only placeholder DB defaults and `public/robots.txt`). See the Phase 1 table for the full per-image source→destination mapping. Highest priority: hero (`herobg.png`), principal (`principle.png`), founder (`founder.png`), faculty group (`facgrp.png`), achievements (`ach1/ach3/ach4/arch5`), events (8 files).

### 2.2 Navigation items missing in new

- **Academics** — no equivalent route/page (its content is currently un-homed).

### 2.3 SEO metadata missing in new

| SEO element | Legacy (`index.html`) | New app | Gap |
|---|---|---|---|
| `<title>` | "Sri Kalinga Vidya Pitha, Umerkote \| Best School in Umerkote" | "School Name - Excellence in Education" (`layout.tsx`) | **Placeholder — not SKVP** |
| meta description | SKVP/Umerkote specific | Generic placeholder | **Placeholder** |
| meta keywords | SKVP, Umerkote, school admissions… | "school, education, CBSE, CHSE…" | **Placeholder** |
| Open Graph | title/desc/type/url/image (url has `https://https://` typo; image missing) | title/desc/type only | **Partial** — no `og:url`, no `og:image` |
| Twitter card | summary_large_image + title/desc/image | none | **Missing** |
| Geo tags (`geo.region`, `geo.position`, `ICBM`) | present (IN-OR, 21.5769,83.6015) | none | **Missing** |
| Canonical URL | `https://skvp-school.vercel.app/` | none | **Missing** |
| `meta author` | "Sri Kalinga Vidyapitha" | none | **Missing** |
| Per-page metadata | per-page `<title>` only | only root `layout.tsx` (all pages `'use client'`, no `generateMetadata`) | **Missing per-page SEO** |
| Sitemap | static `sitemap.xml` | dynamic `src/app/sitemap.ts` ✅ but `baseUrl` = placeholder `https://yourschool.com` | **Wrong domain** |
| robots | `robots` meta + Google verification file `google8df7aa340a721d41.html` | `public/robots.txt` ✅ but `Sitemap:` URL = `https://yourschool.com/...` | **Wrong domain; verification file not carried over** |

---

# Phase 3 — Safe Migration Plan

> **No code is modified in this report.** Each row gives the recommended implementation and risk. Most items are **data entry / asset upload via the Admin panel or a seed SQL script**, which is inherently low-risk and reversible. Work incrementally and commit after each step.

### 3.1 Site identity & global settings — **Risk: Low**

| Item | Source | Target | Recommended implementation |
|---|---|---|---|
| School name, motto, about, address, phone, email, Instagram | `index.html`, `about.html`, `contact.html`, footer | `site_settings` row (`id 00000000-…-0001`) | Admin ▸ Settings (`/admin/settings`) **or** an idempotent `UPDATE site_settings` seed script. Office hours + 2nd Instagram handle: append to address/about (no schema change) or request a new field. |
| Counters (students/teachers/years/results) | — (legacy had none) | `site_settings.counter_*` | Confirm real numbers with school; current defaults are placeholders. |
| Announcement bar + notices | Home ticker | `site_settings.announcement_text` + `notices` table | Admin ▸ Notices (`/admin/notices`). |

### 3.2 Page content — **Risk: Low–Medium**

| Item | Source | Target component/page | Implementation | Risk |
|---|---|---|---|---|
| About: description, Vision, Mission (10 bullets), Facilities | `about.html` | `/about` ← `site_settings.school_about` (+ author Vision/Mission text) | Enter via Admin ▸ Settings; Mission bullets may need a list field or markdown in `school_about` | Medium (mission bullets have no dedicated field) |
| Principal message + photo | `faculty.html` (photo), author message | `site_settings.principal_*` | Admin ▸ Settings; upload `principle.png` | Low |
| Founder + faculty group | `faculty.html` | `faculty` table / `/faculty` | Admin ▸ Faculty (`/admin/faculty`); upload `founder.png`, `facgrp.png` | Low |
| Events list + photos | `events.html` | `events` table / `/events` | Admin ▸ Events (`/admin/events`); upload 8 unique event images | Low |
| Testimonials (3) | `index.html` | `testimonials` table | Admin ▸ Testimonials (`/admin/testimonials`) | Low |
| Achievements text + 4 images | `academics.html` | `achievements` table / `/achievements` | Admin ▸ Achievements (`/admin/achievements`); upload `ach1/ach3/ach4/arch5` | Low |
| Admissions process + dates | `admissions.html` | `/admissions` intro + `site_settings.popup_*` | Admin ▸ Settings / Admissions | Low |

### 3.3 Academics page (navigation + content gap) — **Risk: Medium–High**

| Item | Source | Target | Recommended implementation | Risk |
|---|---|---|---|---|
| Curriculum, streams, exam policy, languages | `academics.html` | **No page exists** | **Decision required** (do *not* implement yet): (a) add a new `/academics` route + nav entry, or (b) fold curriculum into `/plus-two-science` + `/about`, or (c) add a small `academics` content block to `site_settings`. Option (a) is the cleanest 1:1 mapping but is **new code** (adds a route, nav item, possibly a table) — flagged High because it touches routing/IA, which the brief says not to modify yet. | High |

### 3.4 Assets → Supabase Storage — **Risk: Low**

| Item | Source | Target | Implementation | Risk |
|---|---|---|---|---|
| Upload all *used* images | `images/*` | `school-uploads` bucket (folders per Phase 1.4 table) | Admin uploaders (each admin page has `FileUpload`), or Supabase dashboard/CLI; then paste URLs into records | Low |
| Compress large images first | `principle.png`, `facgrp.png`, `facility.JPG`, `IMG_1801.JPG` | same | Resize/compress before upload (target < 500 KB) | Low |
| Convert `IMG_1678.HEIC` | `images/IMG_1678.HEIC` | optional | Convert to JPG/WebP if needed, else skip (unused) | Low |
| Logo | none (text only) | `site_settings.school_logo_url` | Source/design a logo; not a move | Low |
| Missing `facility1–6.jpg` | referenced but absent | About facilities | Obtain real facility photos from school (originals not in repo) | Medium (assets don't exist) |

### 3.5 SEO — **Risk: Low–Medium**

| Item | Source | Target | Implementation | Risk |
|---|---|---|---|---|
| Title/description/keywords | `index.html` head | `src/app/layout.tsx` `metadata` | Replace placeholders with SKVP values | Low |
| Open Graph + Twitter + canonical + geo + author | `index.html` head | `layout.tsx` `metadata` (`openGraph`, `twitter`, `alternates.canonical`, `other`) | Add fields; create a real OG image (legacy `assets/og-image.jpg` never existed); fix legacy `https://https://` typo | Low |
| Per-page metadata | legacy per-page titles | each route | Add `generateMetadata`/`metadata` per page (note: client pages need a server wrapper or `metadata` export) | Medium (touches each page file) |
| Sitemap domain | — | `src/app/sitemap.ts` | Set `NEXT_PUBLIC_SITE_URL` env to real domain (replaces `yourschool.com`) | Low |
| robots sitemap URL | `robots` meta | `public/robots.txt` | Update `Sitemap:` line to real domain | Low |
| Google site verification | `google8df7aa340a721d41.html` | new app | Re-add verification (file in `public/` or `metadata.verification.google`) | Low |

### 3.6 Suggested incremental sequence (commit after each)

1. Settings & identity (3.1) — unblocks Header/Footer/Hero placeholders.
2. SEO globals (3.5: title/desc/keywords/OG/canonical/sitemap/robots).
3. Upload assets to `school-uploads` (3.4).
4. People content: principal, founder, faculty (3.2).
5. Events + testimonials + notices (3.2/3.1).
6. Achievements (3.2).
7. About long-form (vision/mission/facilities) (3.2).
8. **Decide & implement Academics** (3.3) — separate PR, needs sign-off (routing/IA change).
9. Per-page metadata pass (3.5).

---

## Appendix A — Files reviewed

**Legacy:** `index.html`, `about.html`, `academics.html`, `admissions.html`, `faculty.html`, `events.html`, `gallery.html`, `contact.html`, `scripts.js`, `gallery-scripts.js`, `styles.css`, `sitemap.xml`, `images/` (27 files).

**New app:** `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/sitemap.ts`, `src/app/{about,admissions,faculty,gallery,events,achievements,contact,plus-two-science,results,notices,downloads}/page.tsx`, `src/components/layout/{Header,Footer}.tsx`, `src/components/home/*`, `src/lib/api.ts`, `database/schema.sql`, `public/robots.txt`, `next.config.js`, `package.json`.

## Appendix B — Verification commands used

- Image references: `grep -rhoiE "images/[^\"']+\.(png|jpe?g|heic|webp|gif|svg)"` across `*.html/js/css`.
- Duplicate detection: `md5sum images/*` (no byte-identical dupes).
- SKVP content in new app: `grep -rniE "kalinga|umerkote|skvp" src/ database/` → **0 matches** (confirms no hardcoded SKVP content; all dynamic/placeholder).
