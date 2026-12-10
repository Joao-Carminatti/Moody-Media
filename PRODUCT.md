# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Brazilian businesses, mainly in the South (PR, SC, RS) and Southeast (SP, RJ, MG, ES), looking for paid traffic, social media and website services with measurable results. The person deciding is typically a business owner or marketing decision-maker who wants more contacts and sales and wants to see where each one came from. No specific company size or industry has been chosen yet (open decision).

## Product Purpose

Moody Media is a fully remote digital marketing agency. The site exists to explain its three services (Social Media, Tráfego Pago, Websites), build trust in a new agency, and turn visitors into leads, chiefly through a free diagnosis call ("diagnóstico gratuito") booked via the contact form or WhatsApp. Success means qualified leads reaching the partners.

## Positioning

Moody connects paid traffic, social media and the client's website under one strategy, with measurement set up from day one and every decision based on real data. Supporting facts from the site: tracking is built end to end (GTM, GA4, conversions) in the client's own accounts, and clients deal directly with the two partners.

## Operating Context

- Visitors arrive from ads, social profiles or referrals, often on phones, and convert via WhatsApp (`wa.me` link) or the lead form at `/contato`, which posts to `/api/lead` and on to a webhook (n8n/CRM).
- Monthly rhythm with clients: planning, execution, a monthly report in plain language, adjustments.
- All site copy is in Brazilian Portuguese.

## Capabilities and Constraints

- Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS 4, Motion. Deployed on Vercel.
- Content lives in data files: `src/config/site.ts` (brand, contacts, partners), `src/data/services.ts` (service pages, process, FAQ), `src/data/content.ts` (stats, cases, testimonials, principles).
- Pages: home, `/servicos/[slug]`, `/portfolio` and `/portfolio/[slug]`, `/sobre`, `/contato`, privacy and terms.
- Never promise guaranteed results; the site states this explicitly for paid traffic.
- Some commercial decisions are still marked `[DEFINIR]` in `services.ts`; CNPJ, real email and social links are not filled in yet.

## Brand Commitments

- The name "Moody Media" is final.
- The visual look (colors, logo, fonts) is provisional and may change; see `BRANDING.md`.
- Visual standard: the owners chose the clean, modern agency standard (canon) over unconventional directions, with Linear and Vercel as the craft bar (decided 2026-12-09).
- Voice: direct, plain, method- and data-driven, transparent; no hype or "viral" promises.

## Evidence on Hand

- Two real partners with bios in `src/config/site.ts`: João Gabriel Braz Carminatti (development, integrations, automation) and João Filipe de Lima Matos (6 years in paid traffic; Meta, Google, LinkedIn).
- One real case, still in development: Cleiton Molon, real estate consultant in Florianópolis (`public/portfolio/cleiton-molon.png`).
- Three demonstration cases marked `demo: true`; they must stay labeled as demonstrations.
- No stats, testimonials or verified results yet. Empty lists hide their sections; never fabricate numbers, clients or quotes.

## Product Principles

1. Method over luck: every claim points to a process that is planned, measured and adjusted.
2. Measurable by default: show how results will be tracked, never promise outcomes.
3. One strategy, three channels: social, ads and site are presented as parts of one plan.
4. Honest about being new: real evidence only, demos clearly labeled.
5. Short path to a conversation with the partners.
