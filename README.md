# QunexTech

Install the project dependencies with `npm ci`, then run `npm run dev` and open [localhost:3000](http://localhost:3000). Run `npm run lint` to check the source and `npm run build` to verify the production build.

Site content lives in `data/template.json`. The named exports in `types/template.type.ts` select variants from `common` and `categories.QunexTech.sections`. Edit `common.UI` for headings and labels, `common.Forms` for form copy, and the section variants for page content. Phrases such as `"{count} articles"` contain placeholders that the site fills in at runtime.

Route entry points live in `app`, reusable UI in `components/common`, and page sections in `components/sections`. Content entries with a new `slug` become detail pages at build time.

DM Sans is bundled in `app/fonts` and served through `next/font/local`.

Contact and quote forms open a pre-filled email using the selected footer variant’s `contact.email`. Job applications use its `contact.careersEmail`.

The homepage is at `/`. The original-style URLs `/index.html`, `/index-02.html` and `/index-03.html` redirect to `/`.

## Deployment

Set `NEXT_PUBLIC_SITE_URL` to the public origin for canonical URLs and the sitemap.

## Photography

The site’s content photography is stored as local WebP files in `public/images/photos`. The source photographs are available under the [Pexels License](https://www.pexels.com/license/).

- [engineering-team.webp](https://www.pexels.com/photo/7988742/)
- [software-developer.webp](https://www.pexels.com/photo/36706460/)
- [source-code.webp](https://www.pexels.com/photo/41389956/)
- [team-workshop.webp](https://www.pexels.com/photo/3184357/)
- [server-room.webp](https://www.pexels.com/photo/5480781/)
- [data-center-technician.webp](https://www.pexels.com/photo/37605911/)
- [network-hardware.webp](https://www.pexels.com/photo/6466141/)
- [analytics-team.webp](https://www.pexels.com/photo/39219944/)
- [document-review.webp](https://www.pexels.com/photo/7688110/)
- [reviewing-metrics.webp](https://www.pexels.com/photo/7693686/)
- [mobile-app-testing.webp](https://www.pexels.com/photo/20044366/)
- [tablet-dashboard.webp](https://www.pexels.com/photo/5475763/)
- [mobile-shopping.webp](https://www.pexels.com/photo/7661072/)
- [interface-wireframes.webp](https://www.pexels.com/photo/196646/)
- [design-workspace.webp](https://www.pexels.com/photo/6615292/)
- [consulting-session.webp](https://www.pexels.com/photo/12899115/)
- [reporting-dashboard.webp](https://www.pexels.com/photo/7651734/)
- [roadmap-planning.webp](https://www.pexels.com/photo/7698715/)
- [order-fulfillment.webp](https://www.pexels.com/photo/7857553/)
- [digital-healthcare.webp](https://www.pexels.com/photo/4989174/)
- [financial-analysis.webp](https://www.pexels.com/photo/8062355/)
- [digital-classroom.webp](https://www.pexels.com/photo/5306436/)
- [warehouse-operations.webp](https://www.pexels.com/photo/4487383/)
- [field-inventory.webp](https://www.pexels.com/photo/4484047/)

Team cards show representative stock portraits.

- [Professional Portrait of Businessman in Office Setting](https://www.pexels.com/photo/37894130/)
- [Studio Portrait of a Confident South Asian Man](https://www.pexels.com/photo/31623365/)
- [Portrait of a Woman Sitting in an Office](https://www.pexels.com/photo/portrait-of-a-woman-sitting-in-an-office-8067864/)
- [A Woman in an Office](https://www.pexels.com/photo/7793689/)
- [Portrait of a Woman Wearing an Office Smart Casual Attire](https://www.pexels.com/photo/7163350/)
