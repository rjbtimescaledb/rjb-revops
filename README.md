# RJB RevOps — Strategic Account & Revenue Operating System

A living application for managing strategic accounts, pipeline generation, deals, forecasting, commissions, and personal development.

**Three-layer system:**
1. **Notion** — working source of truth (notes, decisions, deal updates)
2. **Claude** — intelligence layer (extraction, classification, recommendations)
3. **Web application** — control surface (dashboards, deal management, forecasting)

## Setup

### Prerequisites
- Node.js 18+
- Tiger Cloud PostgreSQL instance (dt4nq18tkw)
- Claude API key
- Notion API key (for later phases)

### Installation

```bash
# Clone and install
npm install

# Create .env.local from .env.example
cp .env.example .env.local

# Update with your actual credentials:
# - DATABASE_URL: PostgreSQL connection string
# - ANTHROPIC_API_KEY: Claude API key
# - NOTION_API_KEY: Notion integration token
```

### Database Setup

The PostgreSQL schema is already created in Tiger Cloud (dt4nq18tkw). It includes:

**20 Core Domains:**
- Users
- Accounts (strategic targets)
- Business Units (org structure)
- Products/Platforms
- Workloads (TimescaleDB opportunities)
- Account Hypotheses (first-class objects)
- Prospecting Spokes (targetable paths)
- Contacts (enriched with inferences)
- Deals (opportunity tracking)
- Deal Risks
- Activities (unified timeline)
- Source Documents (PDFs, CSVs, DOCX)
- Source Fragments (traceable chunks)
- Evidence Links (**CRITICAL** — links claims to sources)
- Change Log (audit trail)
- Notion Sync Configuration
- Forecast Scenarios (what-if planning)
- Compensation Plans
- Development Goals
- Sync Run Records

### Run Development Server

```bash
npm run dev
```

Open http://localhost:3000 to see the home dashboard.

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home dashboard
│   ├── globals.css        # Global styles
│   └── api/               # API routes (TODO)
├── db/
│   ├── index.ts           # Database connection
│   └── schema.ts          # Drizzle schema (all 20 domains)
└── services/              # Business logic layer
    ├── accounts.ts        # Account queries & mutations
    ├── contacts.ts        # Contact queries & mutations
    └── deals.ts           # Deal queries & mutations
```

## Core API Services

### Accounts Service (`src/services/accounts.ts`)
- `getAccounts(userId)` — All accounts for a user
- `getAccount(userId, accountId)` — Full account with relations
- `createAccount(userId, data)` — Create new account
- `updateAccount(userId, accountId, data)` — Update account
- `getAccountSummary(userId, accountId)` — Account with contact/deal/hypothesis counts
- `getStrategicAccounts(userId)` — Top 10 strategic accounts

### Contacts Service (`src/services/contacts.ts`)
- `getContacts(userId, accountId?)` — All contacts, optionally filtered by account
- `getContact(userId, contactId)` — Single contact
- `searchContacts(userId, query, accountId?)` — Full-text search
- `createContact(userId, accountId, data)` — Add contact to account
- `updateContact(userId, contactId, data)` — Update contact
- `getContactsByDecisionRole(userId, accountId, role)` — Champions, buyers, etc.
- `getPriorityContacts(userId, accountId)` — Top contacts by outreach priority

### Deals Service (`src/services/deals.ts`)
- `getDeals(userId, accountId?)` — All deals, optionally filtered by account
- `getDeal(userId, dealId)` — Single deal with risks
- `createDeal(userId, accountId, data)` — Create opportunity
- `updateDeal(userId, dealId, data)` — Update deal
- `getDealsByForecastCategory(userId, category)` — Filter by commit/likely/upside/pipeline
- `getTotalForecast(userId)` — Sum by forecast category
- `getStaleDeals(userId)` — Deals needing attention
- `addDealRisk(userId, dealId, data)` — Track deal risks
- `getDealRisks(userId, dealId)` — Risks for a deal

## Next Phases

### Phase 2B: API Routes (Soon)
- `GET /api/accounts` — List user's accounts
- `GET /api/accounts/:id` — Account detail
- `POST /api/accounts` — Create account
- `PATCH /api/accounts/:id` — Update account
- Similar routes for contacts, deals

### Phase 3: Web UI
- Dashboard (account health, next actions, forecast)
- Strategic accounts portfolio
- Account workspace (detailed view per account)
- Contact database (searchable, filterable)
- Deal pipeline & forecast scenarios
- Prospecting tracker

### Phase 4: Notion Integration
- Sync configuration UI
- Manual "Sync Notion" button
- Scheduled polling
- Property mapping engine
- Conflict resolution

### Phase 5: File Ingestion & Claude
- File upload workflow (PDFs, CSVs, DOCX)
- Document extraction
- Claude classification & enrichment
- Evidence linking (source fragment → claim)

### Phase 6: Forecasting & Commissions
- Forecast scenario builder
- Commission calculator (quota, accelerators, new-logo bonuses)
- Deal risk analysis
- What-if planning

## Database Credentials

**Tiger Cloud PostgreSQL (dt4nq18tkw)**
- Host: `dt4nq18tkw.n3fd3x7z3d.tsdb.cloud.timescale.com:30984`
- Database: `tsdb`
- User: `tsdbadmin`
- Password: [Set in .env.local]
- Connection: SSL required

## Key Design Principles

1. **Notion-first, not Notion-only** — Notion is the flexible workspace; app structures it
2. **Evidence before confidence** — Every claim links back to source documents
3. **Human control** — Claude recommends; user approves
4. **Change visibility** — Track what changed, when, why
5. **Action-oriented** — Every view answers "What should I do next?"

## Commands

```bash
npm run dev       # Start dev server
npm run build     # Build for production
npm run start     # Run production build
npm run lint      # Lint TypeScript
```

## Support

For questions or issues, reach out to the RevOps team.
