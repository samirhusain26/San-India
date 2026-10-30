# San India

[San India](https://san-india.com) is a custom single-page website for an overnight bookkeeping and back-office outsourcing company based in Ujjain, India, serving U.S. businesses.

The core idea is simple: U.S. clients send bookkeeping or back-office work at the end of their business day, San India's India-based team works while the client sleeps, and completed work is ready by the next U.S. morning.

## Business Idea

San India sells time zone advantage plus finance operations support. The positioning is not generic outsourcing and not digital marketing. It is an overnight back-office team for U.S. businesses that need reliable bookkeeping, payroll, reporting, admin, and support work without hiring full-time in-house staff.

Primary message:

> Send work by 5 PM U.S. time. Wake up to completed books and back-office tasks by 9 AM.

Primary audiences:

- U.S. small businesses that need bookkeeping and admin help but cannot justify a full-time finance hire.
- U.S. CPA firms that need white-label bookkeeping capacity.
- E-commerce, services, healthcare, hospitality, real estate, construction, and startup teams with recurring back-office volume.

## Actual Services

The site should always represent these service lines:

1. Bookkeeping and accounting
2. Payroll processing
3. HR and admin support
4. Financial reporting and forecasting
5. Customer support and data entry

The business should not be presented as an SEO, PPC, content marketing, or web design agency. Those topics only appear in old WordPress theme content and should be treated as legacy cleanup context.

## Website Content

The current website is a custom, high-performance single-page application in [index.html](/Users/samirhusain/Personal/code_projects/San-India/index.html).

Current sections:

- `#home` - Hero and overnight bookkeeping value proposition
- `#about` - Company overview and leadership
- `#why-trust-us` - Trust signals and experience claims
- `#services` - Five core back-office service categories
- `#industries` - Target industries and use cases
- `#cpa-firms` - CPA firm / white-label partner positioning
- `#security` - Data security and confidentiality messaging
- `#how-it-works` - Four-step overnight delivery model
- `#pricing` - Transaction-volume service tiers and recommendation slider
- `#faq` - Buyer objections and operational questions
- `#contact` - Contact details and scheduling CTA

The homepage experience emphasizes:

- Overnight turnaround from U.S. evening to U.S. morning
- India-U.S. time zone arbitrage
- Transaction-volume service tiers: Basic, Standard, and Premium
- A full analyst team in Ujjain rather than a single contractor
- Trust, security, and repeatable process for financial operations

## Key People

- Sanjay Sharma - owner / primary business contact
- Aijaz - back-office and delivery operations contact

Known emails:

- `sanjay@san-india.com`
- `aijaz@san-india.com`

## Tech Stack

- HTML5
- Vanilla CSS
- Vanilla JavaScript
- Vite for local development and production builds
- DotLottie / Lottie animation assets

There is no framework application structure. Most site code lives directly in [index.html](/Users/samirhusain/Personal/code_projects/San-India/index.html), including styles, markup, and JavaScript.

## Project Structure

```text
.
├── docs/
│   └── san-india-business-structure.md
├── public/
│   ├── Interview.lottie
│   ├── Isometric working day scene.lottie
│   ├── Office illustration.lottie
│   ├── web design Lottie animation.lottie
│   └── work from home.lottie
├── index.html
├── package.json
├── vite.config.js
├── AGENTS.md
├── CLAUDE.md
└── README.md
```

## Local Development

Install dependencies:

```bash
npm install
```

Run the local dev server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Documentation

[docs/san-india-business-structure.md](/Users/samirhusain/Personal/code_projects/San-India/docs/san-india-business-structure.md) is the business source of truth. It contains the business model, services, target customers, messaging, website content map, legacy WordPress audit, and marketing roadmap.

The legacy WordPress site audit is still useful historical context because the original site had large amounts of Onum theme placeholder content. The current custom SPA is intended to replace that confused template content with focused San India bookkeeping and back-office positioning.

## Content Rules

- Keep the site focused on overnight bookkeeping and back-office outsourcing.
- Do not add fake testimonials, fake team members, generic SEO agency pages, or placeholder portfolio content.
- Treat security, confidentiality, and trust as first-class content because prospects are evaluating a financial operations partner.
- Use the business structure document before making strategic content changes.
- Edit [index.html](/Users/samirhusain/Personal/code_projects/San-India/index.html) directly for website layout, content, styling, and behavior changes.
