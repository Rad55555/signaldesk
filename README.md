# SignalDesk

SignalDesk is a SaaS marketing website and product showcase currently under development. It presents a modern interface for a proposed business platform focused on lead management, customer conversations, and AI-assisted workflow automation.

The current implementation is primarily a frontend portfolio demonstration. The dashboard metrics and AI conversation examples are static mockups; they do not represent live business data or a real AI service yet.

## Project Overview

**Business objective:** Present a polished, credible product experience for businesses looking to centralize customer engagement, streamline response workflows, and scale operations with automation.

SignalDesk is intended to position the proposed platform as an approachable AI teammate rather than a replacement for human customer teams. This repository currently focuses on communicating that vision through responsive marketing pages and interface previews.

## Implemented Features

- Responsive SignalDesk landing page with navigation and hero messaging
- Mock business dashboard preview with static navigation tabs and representative metric cards.
- Dedicated AI Agent landing page at `/ai-agent`
- "How It Works" section describing the proposed agent workflow
- "Agent Benefits" section with key value statements and a static mock conversation preview
- Reusable presentation components for the navbar, hero, dashboard, and AI Agent sections
- Tailwind CSS styling with responsive layouts and iconography
- Semantic page structure, section labels, and keyboard-visible focus styles
- `CTASection` reusable component implementation

> `CTASection` is currently created as a reusable component but is not yet integrated into an application page.

## Technology Stack

- Next.js 16.5.1 using the App Router
- React 19.3.1
- TypeScript 5
- Tailwind CSS 4.3.3
- ESLint 10
- npm
- Geist font integration

## Project Architecture

The application uses Next.js App Router conventions, TypeScript, reusable React components, and co-located static data for interface previews.

```text
src/
├── app/
│   ├── layout.tsx          # Root layout, metadata, fonts, and global styles
│   ├── page.tsx            # SignalDesk landing page
│   ├── ai-agent/
│   │   └── page.tsx        # AI Agent marketing page
│   └── globals.css         # Global Tailwind styles
└── components/
    ├── HeroSection.tsx
    ├── Navbar.tsx
    ├── CTASection.tsx      # Reusable, but not yet integrated
    ├── ai-agent/
    │   ├── HowItWorks.tsx
    │   └── AgentBenefits.tsx
    └── dashboard/
        ├── DashboardPreview.tsx
        ├── DashboardTabs.tsx
        ├── MetricCard.tsx
        └── dashboardData.ts
```

## Local Installation and Development

### Prerequisites

- Node.js 20 or later
- npm

### Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in a browser.

To create and start a production build:

```bash
npm run build
npm run start
```

## Available npm Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Create an optimized production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the project |

## Code Quality and Accessibility Practices

- Components are separated by responsibility and reuse shared props and static data
- TypeScript provides compile-time type checking and strongly typed component interfaces.
- Semantic elements are used for sections, navigation, headings, lists, and articles
- Decorative SVG icons are hidden from assistive technology with `aria-hidden="true"`
- Interactive controls include visible keyboard focus styles
- Responsive layouts are designed across mobile and desktop breakpoints
- ESLint and production build checks have been successfully completed

This project includes accessibility-conscious implementation patterns, but it does not claim full accessibility compliance. Automated test coverage is not yet included.

## AI-Assisted Development Workflow

Development uses GitHub Copilot and ChatGPT as supporting engineering tools for:

- Structuring implementation prompts and acceptance criteria
- Drafting React, TypeScript, and Tailwind code
- Reviewing component structure and existing implementations
- Troubleshooting build and lint issues
- Generating documentation and refinements
- Identifying edge cases before implementation

Generated suggestions are reviewed, tested, and approved by a human before being incorporated. GitHub Copilot and ChatGPT assist the development process; they do not replace engineering judgment or final verification.

## Planned Roadmap

The following capabilities are planned and are not yet implemented:

- Lead capture forms with validation and submission feedback
- Next.js API routes for application and form endpoints
- PostgreSQL persistence for leads and customer information
- Authentication and role-based access control
- Admin dashboard backed by real application data
- Real AI integration for conversation understanding and response generation
- Live lead, campaign, analytics, and inbox functionality
- SEO metadata, structured data, and route-level search optimization
- Production-grade responsive navigation and page integration
- Integration and expansion of reusable components such as `CTASection`
- Playwright end-to-end testing
- GitHub Actions for lint, build, and test automation
- Vercel production deployment and environment configuration

## Project Status

SignalDesk is an evolving frontend portfolio project demonstrating SaaS marketing design, component-based development, and planned product workflows. The current dashboard and conversation preview are intentionally mocked and should not be presented as live data or live AI functionality.
