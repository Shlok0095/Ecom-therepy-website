# Pricing research (internal)

**Not for publication.** This file records how the starting prices in `lib/pricing-data.ts` were set. The website never
quotes or compares competitors; it only shows Ecom Therapy's own starting prices.

- **Researched:** 6 December 2026 (also stored as `PRICING_META.reviewedOn`). Market prices drift, so re-check at least once a year.
- **Currency:** Indian rupees. Prices on the site are **GST-inclusive** (18%), because the company's own pricing guide
  (`public/ecom-therapy-pricing-guide.html`) quotes them that way. The site also shows the ex-GST split under each package price.
- **Where to change a price:** `lib/pricing-data.ts` only. Every page, the page titles and descriptions, the FAQ answers and the
  structured data read from it.

## How reliable the evidence is

Nearly every market source is an agency or vendor blog, and they often contradict each other (for example one source prices
a "full SaaS v1" at ₹2–2.5 lakh while another prices a basic SaaS MVP at ₹5–15 lakh). Market figures are mostly ex-GST or
do not say. Treat the bands below as a sense of scale, not as a benchmark. DevOps has the thinnest evidence. USD-only pages were not converted.

## Market bands found (INR) and where the site's packages sit

"Entry" is the cheapest credible tier found, "typical" the middle of the market, "advanced" larger or more complex scope.
Our package prices are GST-inclusive; market figures are as the source states them (mostly ex-GST), so our figures look
about 15% cheaper than an ex-GST competitor at the same number.

| Service | Entry band | Typical band | Advanced band | Our packages (GST incl.) | Assessment |
| --- | --- | --- | --- | --- | --- |
| Web development | ₹15–30k boutique, ₹40k–1L agency | ₹40k–1.5L | ₹1.5–4L e-commerce, ₹2.5–10L+ custom | 24,999 / 59,999 / 1,49,999 (from) | Entry in line with boutique pricing, below agencies; fine because scope is bounded to 5 pages. Mid and top inside the bands. |
| Web applications | ₹50k–1.5L (one module) | ₹2–12L | ₹15–40L | 74,999 / 2,49,999 / 5,99,999 | Entry is at the bottom of the band (backed by the two cheapest sources), so the entry package is a one-module tool, not "SaaS". The SaaS tier sits at the low end of the B2B SaaS range (₹6–12L). |
| Custom software | ₹40k–1.5L | ₹3–15L (basic CRM ₹3–8L, small ERP ₹5–20L) | ₹15L–1Cr+ | 1,49,999 / 3,99,999 / 9,99,999 (from) | Entry suits automation or one internal tool, not a bespoke ERP. The top tier is below the researched advanced band, which is why it is labelled "starting from" and scope-based. |
| DevOps & cloud | CI/CD ₹1–5L; small single-server packages unverified | Kubernetes ₹2–10L; migration ₹3–15L | Managed monthly ₹75k–3L | 34,999 / 1,24,999 / 3,49,999 | Entry is low against verified data, so the scope is limited to one app on one server (no Kubernetes or Terraform). Mid and top inside the bands. |
| AI & ML | ₹35k–1.5L (FAQ bot, simple automation) | ₹2.5–8L (LLM/RAG assistant) | ₹8–60L+ (RAG at scale, vision, AI-native apps) | 49,999 / 2,99,999 / 7,99,999 | Entry only credible for one narrow task, so it is described that way (not RAG, ML or vision). Top tier is at the bottom of the advanced band and is scope-based. |
| Mobile apps | ₹1.5–5L | ₹3.5–15L | ₹10–50L+ | 1,79,999 / 4,99,999 / 11,99,999 | Entry is the low end of the credible boutique range and only sound if tightly bounded (about 6 screens, one codebase). |
| UI/UX design | ₹15–80k | ₹70k–2.5L | ₹3–10L | 21,999 / 69,999 / 1,99,999 | Entry is freelancer-level and in line when limited to a landing page or about 5 screens. |
| QA & security | Manual penetration test ₹25–60k (small web app); scanner-only ₹15–30k is "not a real VAPT" | ₹40k–1.5L per web app | ₹1.5–4L (web + API + cloud); ₹4–12L large SaaS | 19,999 / 54,999 / 1,49,999 | The entry package is explicitly a functional test plus an automated scan and says it is not a manual penetration test. Manual testing starts at the middle package. |
| Maintenance (per month) | ₹2–5k | ₹5–15k | ₹15–50k (apps), ₹50k–1.2L (enterprise) | 4,999 / 9,999 / 19,999 | In line with published reference plans (₹5k / 10k / 20k for 2 / 6 / 15 change hours). Strongest anchor. |

Add-on prices were set from the add-on ranges the sources gave (for example payment gateway ₹10–40k for websites, ₹45–80k for
mobile; extra integrations ₹8–30k each; admin panel ₹20–60k for websites; copywriting ₹2–10k per page; extra change hours ₹800–2,500).
The data file is the record of what was chosen.

## How the packages were built

1. **Package 1** of each service is the company's own published GST-inclusive starting price. Its scope is written to match
   what that price can credibly deliver, so "Starting at" stays honest. A test checks that the pricing guide HTML still contains each of these numbers.
2. **Package 2** (shown as featured) sits in the researched typical band (UI/UX is a rupee under its band's lower edge).
3. **Package 3** is marked `scopeBased`: it reads "Starting from" and the final figure comes from a written scope. It sits at or
   near the bottom of the advanced band for most services, and below it for custom software (see the table).
4. Support options on a service page point at the Maintenance plans by id, so a maintenance price is typed once.

## GST

- The official GST Council sectoral FAQ for IT/ITeS states that "the rate of GST on IT services is 18%"; development and
  customisation count as a service; exports are zero-rated; registration is required above ₹20 lakh turnover (₹10 lakh in special-category states).
  Source G1 below.
- SAC codes (998314 IT design and development, 998313 consulting and support, 998315 hosting) come only from a secondary site
  (G2). No official CBIC listing was found, so **the company's accountant should confirm them** before they appear on invoices. The website does not show SAC codes.
- No rate change was found after the 56th GST Council meeting (3 September 2025), but no notification was seen either. Re-check before relying on 18%.
- Quoting practice varies: B2B project, security and DevOps quotes are usually "plus GST"; some maintenance plans are inclusive; most
  cost guides are silent. The site shows inclusive prices (matching the company's guide) with the ex-GST split beneath. To switch to ex-GST quoting, set `pricesIncludeGst: false`
  in `PRICING_META`; labels and the breakdown adapt.

## Scope and payment norms seen in the market

- Common payment terms: 50% advance and 50% before launch, or 30–50% non-refundable advance with interim milestones for larger projects and the balance before handover.
- The client usually pays for hosting, domain and SSL renewals, premium plugins and content, and revisions are capped. The packages' "Not included" lists follow this.
- The site does not state payment terms; those belong in the written quotation.

## Things the company should confirm before publishing

These are proposals written into the data file, not facts from the company:

- What each package includes: page counts, screen counts, number of revision rounds, bug-fix windows (30 / 60 days), response times, hours in each maintenance plan, and indicative timelines.
- That the entry price really covers the bounded scope described (particularly web apps, DevOps, AI, mobile and QA/security, which the research found low unless bounded).
- The add-on prices and the "per" units.
- GST treatment (inclusive vs "plus GST") and the SAC codes above.
- Whether the company wants a higher third tier for custom software, AI and mobile; the researched advanced bands are well above the "starting from" figures.

## Sources (accessed 6 December 2026)

Websites: W1 https://www.hostinger.com/in/tutorials/website-cost · W2 https://www.godaddy.com/resources/in/skills/cost-to-build-a-website-in-india · W3 https://www.himalayanitsolutions.com/blog/website-design-cost-india-2026.php · W4 https://www.foduu.com/blog/how-much-does-website-development-cost-in-india · W5 https://dev.to/buildbyravirai/website-development-cost-in-india-2026-real-prices-from-a-dev-agency-kb1 · W6 https://dev.to/secuodsoft/website-development-cost-in-india-2026-complete-pricing-guide-1ld4 · W7 https://www.fuzen.io/posts/website-development-cost-in-india · W8 https://dev.to/crestvox/how-much-does-a-wordpress-website-cost-in-india-in-2026-4b7o

Web apps and SaaS: A1 https://codingclave.com/blog/mvp-development-cost-india-2026 · A2 https://edesy.in/services/custom-saas-development/cost-guide · A3 https://sigosoft.com/blog/saas-development-cost-2026/

Custom software: C1 https://cloudhousetechnologies.com/blog/custom-crm-development-cost-india-2026 · C2 https://dev.to/buildbyravirai/custom-crm-development-in-india-2026-why-a-40k-15l-build-beats-salesforce-hubspot-for-most-57a4 · C3 https://dev.to/secuodsoft/erp-software-development-cost-in-india-2026-did · C4 https://www.digittrix.com/blogs/how-much-does-custom-erp-crm-development-cost · C5 https://edesy.in/blog/hire-n8n-developer-india-cost-timeline-2026.md

DevOps and cloud: D1 https://appicsoftwares.com/blog/devops-services-cost/ · D2 https://zenocloud.io/blog/devops-as-a-service-india/ · D3 https://www.opsiocloud.com/in/devops-service · D4 https://www.perfectiongeeks.com/pricing/devops-implementation-cost · D5 https://innovativeais.com/best-devops-company-delhi/ (page returned 410; figures seen only in search snippets, treated as unverified) · D6 https://opsiocloud.com/in/blogs/cloud-services-sme-india-cost-guide/

AI and ML: I1 https://codingclave.com/blog/ai-chatbot-development-cost-india-2026 · I2 https://decipherconsultancy.in/blog/how-much-does-an-ai-chatbot-cost-in-india-2026/ · I3 https://decipherconsultancy.in/predictive-ml-cost-in-india-guide.html · I4 https://dev.to/secuodsoft/ai-integration-services-in-india-2026-complete-guide-cost-breakdown-1p53 · I5 https://ecorpit.com/ai-app-development-cost-india-2026/

Mobile apps: M1 https://dev.to/buildbyravirai/mobile-app-development-cost-in-india-2026-real-inr-pricing-by-app-type-stack-and-complexity-1b53 · M2 https://dev.to/emperorakashi20/app-development-cost-in-india-2026-complete-pricing-breakdown-4ikd · M3 https://dev.to/emperorakashi20/flutter-app-development-cost-in-india-2026-real-inr-pricing-hidden-costs-what-actually-drives-4b9h · M4 https://dev.to/apponward_technology/mobile-app-development-cost-in-india-2026-pricing-models-tech-stack-roi-1e2 · M5 https://solguruz.com/blog/app-development-cost-in-india/ · M6 https://www.zartek.in/app-development-cost-in-india-2026/

UI/UX: U1 https://www.nexoraglobaltech.in/blog/ui-ux-design-cost-india · U2 https://www.digiflute.com/ui-ux-design-cost-for-startups-in-india-in-2026-an-honest-pricing-breakdown/ · U3 https://www.raafiinfotech.com/blog/ui-ux-design-services-india-complete-guide-2026 · U4 https://zethic.com/ui-ux-design-cost-in-india/

QA and security: Q1 https://www.wattlecorp.com/vapt-cost-in-india/ · Q2 https://www.tcsa.in/resources/vapt-cost-india-2026 · Q3 https://cybersigmacs.com/blog/vapt-cost-india/ · Q4 https://cybersecify.com/blog/vapt-for-saas-startups-india/ · Q5 https://codingclave.com/guides/hire-qa-tester-india-2026

Maintenance: T1 https://codingclave.com/services/website-maintenance · T2 https://dev.to/buildbyravirai/website-maintenance-amc-cost-in-india-2026-what-you-actually-pay-for-1o56 · T3 https://www.aaravinfotech.com/blog/website-maintenance-cost-in-india-2026-what-you-should-actually-be-paying

Hourly cross-checks: H1 https://www.secondtalent.com/developer-rate-card/india/ · H2 https://acquaintsoft.com/blog/software-development-rates-india

GST: G1 https://gstcouncil.gov.in/sites/default/files/2024-02/sectoral-faq-it-ite.pdf · G2 https://www.indiafilings.com/learn/sac-code-for-website-software-development/ · G3 https://kpmg.com/in/en/blogs/2025/09/reforms-relief-and-resolutions-key-takeaway-from-the-56th-gst-council.html

Payment and scope terms: P1 https://himalayanitsolutions.com/terms-and-conditions.php · P2 https://prateeksha.com/terms-and-conditions · P3 https://www.onlinelegalindia.com/services/it-digital-services/terms-and-conditions/ · P4 https://blog.codercops.com/blog/agency-client-payment-terms-2026

Hourly rate cross-check summary: pay-based developer rates run about ₹350–700/hour (junior) to ₹1,400–2,800 (senior); agency blended rates ₹2,375–5,700;
DevOps ₹800–1,500 (entry) to ₹3,500–7,000 (senior). ₹21,000 therefore buys only about 10–20 freelance hours, which is why every entry package has a tightly bounded scope.
