# Change 180 - Phased Implementation Timeline

> Based on the Website Improvement Plan, cross-referenced with a full codebase audit.
> Items already completed are marked with ✅. Remaining work is marked with ⬜.
>
> **Last re-checked against the code: 2 Dec 2026.** Rows corrected on that date are marked *(updated Dec 2026)*.

---

## Phase 1: Critical Fixes (Week 1-2) ✅ COMPLETE

Quick wins that fix broken functionality and core SEO issues.

| # | Task | Status | Notes |
|---|------|--------|-------|
| 1.1 | Add missing `quiz.cta.*` and `quiz.progress.*` translation keys | ✅ DONE | EN & ES |
| 1.2 | Add `<link rel="canonical">` tag to index.html | ✅ DONE | Points to change180.org |
| 1.3 | Delete leftover PNG source files (4 files, ~5.3 MB) | ✅ DONE | Repo cleaned |
| 1.4 | Verify all headings render correctly (no raw i18n keys) | ✅ DONE | All keys present |
| 1.5 | Compress images to WebP | ✅ DONE | Already using WebP |
| 1.6 | Add alt text to all images | ✅ DONE | Localized EN/ES |
| 1.7 | Optimize render-blocking scripts | ✅ DONE | Fonts async, scripts deferred |
| 1.8 | Fix sitemap.xml (was one URL on change180.com) | ✅ DONE | Now generated at build time from `src/lib/seo.ts` + blog posts, on change180.org *(updated Dec 2026)* |
| 1.9 | Per-page title, description and canonical URL | ✅ DONE | `usePageMeta` hook; previously every page reused the homepage canonical *(updated Dec 2026)* |
| 1.10 | Absolute og:image / twitter:image URLs | ✅ DONE | Blog posts share their own cover image *(updated Dec 2026)* |

---

## Phase 2: SEO & Accessibility (Week 2-4) — 7 of 8 DONE

Structural improvements for search visibility and inclusivity.

| # | Task | Status | Notes |
|---|------|--------|-------|
| 2.1 | Add JSON-LD structured data (Organization, LocalBusiness, Person) | ✅ DONE | Includes address, geo, areaServed |
| 2.2 | Add Service schema for coaching services | ✅ DONE | 8 services: Life, Accountability, Habit, Goal Setting, Personal Development, Performance, Decision, Family |
| 2.3 | Audit and fix WCAG contrast ratios | ✅ DONE | Primary darkened from 48% to 43% lightness |
| 2.4 | Add star ratings to Testimonials component | ✅ DONE | 5 filled stars per testimonial |
| 2.5 | Add `AggregateRating` / `Review` schema for testimonials | ⬜ TODO | Needs real reviews with structured data |
| 2.6 | Create dedicated pages | ✅ DONE | About, Services, Packages, Testimonials, FAQ, Contact, Blog, Resources, Quiz all have their own routes *(updated Dec 2026)* |
| 2.7 | Navigation with proper routing | ✅ DONE | Section scrolling + page routes |
| 2.8 | Implement prefers-reduced-motion | ✅ DONE | `MotionProvider` follows the OS setting; footer "Reduce motion" switch overrides it (saved). Stops CSS + framer-motion animations, skips the homepage intro video *(updated Dec 2026)* |

---

## Phase 3: Content & Conversion (Week 4-8) — 3 of 5 DONE

Content strategy and lead generation improvements.

| # | Task | Status | Notes |
|---|------|--------|-------|
| 3.1 | Establish consistent blog publishing schedule (2-4 posts/month) | ⬜ TODO | Ongoing, needs content creation |
| 3.2 | Newsletter signup | ✅ DONE | Now uses EmailJS (`VITE_EMAILJS_NEWSLETTER_TEMPLATE_ID`), not Mailchimp *(updated Dec 2026)* |
| 3.3 | Deploy downloadable lead magnets with email gate | ✅ DONE | The Faith & Reflection Journal and the Life Balance Assessment ask for a name and email once (saved in `download_leads` and emailed to Myra). The packages flyer stays open for sharing. Paid downloads go through Stripe *(updated Dec 2026)* |
| 3.4 | Increase EN/ES toggle visibility | ✅ DONE | Globe icon, pill button, glow-pulse animation |
| 3.5 | Add pricing info to coaching packages | ✅ DONE | Real prices shown ($75–$900) *(updated Dec 2026)* |
| 3.6 | Blog and Resources pages | ✅ DONE | Both exist with content |
| 3.7 | Pricing packages displayed | ✅ DONE | 5 packages with details |

---

## Phase 4: Growth & Engagement (Week 8-16) — 3 of 7 DONE

Long-term engagement, analytics, and multimedia.

| # | Task | Status | Notes |
|---|------|--------|-------|
| 4.1 | Build email drip sequences for quiz completions and resource downloads | ⬜ TODO | Needs an email marketing tool. Quiz names, emails and recommendations are now saved in the `quiz_leads` table and emailed to Myra, so a drip can start from there *(updated Dec 2026)* |
| 4.2 | Collect and add more client testimonials (with permission) | ⬜ TODO | Ongoing, needs client content |
| 4.3 | Produce professional video content (intro/success stories) | ⬜ TODO | Needs video production |
| 4.4 | Set up GA4 custom events and conversion tracking | ✅ DONE | Events: quiz_start, quiz_complete, generate_lead (quiz / contact / newsletter), sign_up, resource_download, begin_checkout, booking_cta_clicked. List in `src/lib/analytics.ts`. Still to do in GA4 itself: mark generate_lead, sign_up, begin_checkout as key events *(updated Dec 2026)* |
| 4.5 | Implement A/B testing on CTAs and hero section | ⬜ TODO | Needs analytics baseline first |
| 4.6 | Consider separate Services and Testimonials pages for deeper SEO | ✅ DONE | See 2.6 *(updated Dec 2026)* |
| 4.7 | Redesign logo image to match brand guidelines | ✅ DONE | Violet brand system and new logo in `public/images/` (see `docs/brand/`) *(updated Dec 2026)* |

---

## Additional Completed Work (Beyond Original Plan)

| Task | Status | Notes |
|------|--------|-------|
| Uppercase brand "Change180" across all components and i18n | ✅ DONE | Fixed renderTextWithBrand() in 4 components + i18n files |
| Nav breakpoint for tablets (xl / 1280px) | ✅ DONE | Hamburger menu below 1280px |
| GBP keyword integration (meta, JSON-LD, services, FAQ) | ✅ DONE | 7 service labels, keyword-enriched content, 4 new FAQ entries |
| Brownsville, TX local SEO | ✅ DONE | Meta tags, JSON-LD address/geo/areaServed, contact location, about, footer, FAQ |
| Replace coaching session images (3 photos) | ✅ DONE | PNG to WebP conversion |
| Coaching images cleanup (delete source PNGs) | ✅ DONE | ~5.3 MB saved |

---

## Summary

| Phase | Status | Done | Remaining |
|-------|--------|------|-----------|
| **Phase 1** - Critical Fixes | ✅ COMPLETE | 10/10 | 0 |
| **Phase 2** - SEO & Accessibility | 🟡 | 7/8 | 1 (review schema) |
| **Phase 3** - Content & Conversion | 🟡 | 6/7 | 1 (blog schedule) |
| **Phase 4** - Growth & Engagement | 🟡 | 3/7 | 4 |
| **Additional Work** | ✅ COMPLETE | 6/6 | 0 |
| **Total** | | **32 of 38** (~84%) | **6 remaining** |

### Next Code Tasks Ready to Implement


### Remaining Items That Need Content/External Tools

- **2.5**: AggregateRating schema (needs real structured reviews)
- **3.1**: Blog publishing schedule (needs content creation; 3 posts so far)
- **4.1**: Email drip sequences (needs an email marketing tool)
- **4.2**: More testimonials (needs client content)
- **4.3**: Video content (needs production)
- **4.5**: A/B testing (needs a few weeks of data from 4.4)
