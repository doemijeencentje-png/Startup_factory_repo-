# Quick Start: Recreating Leadinfo

This guide walks you through running the Startup Factory workflow to recreate a Leadinfo-style lead intelligence platform.

---

## 🎯 Goal

Generate a functionally comparable MVP to **Leadinfo** (B2B lead intelligence platform) with:
- ✅ Same core features (visitor identification, lead enrichment, alerts)
- ✅ Same user flows (signup, dashboard, lead viewing, export)
- ✅ Same business model (subscription SaaS with tiered pricing)
- ❌ Different branding (new name, colors, copy)

---

## 📋 Input Specification

```json
{
  "target_url": "https://www.leadinfo.com/nl/tarieven/",
  "business_model_summary": "B2B SaaS platform that identifies which companies visit your website, enriches their data, and provides sales intelligence to convert anonymous traffic into qualified leads"
}
```

### Why This Input?

- **Target URL**: Leadinfo's pricing page (contains rich feature information)
- **Business Model**: Clear description helps Agent 0 understand the product category

---

## 🚀 Execution Steps

### Step 1: Prepare Your Environment

Ensure you have:
- [ ] n8n instance (cloud or self-hosted)
- [ ] OpenAI API key with GPT-4 access
- [ ] Firecrawl API key
- [ ] GitHub OAuth token
- [ ] ~$0.60 in OpenAI credits

### Step 2: Import & Configure Workflow

```bash
# Import workflow
cd startup-factory-workflow
n8n import:workflow --input=workflows/startup-factory-main.json

# Or manually: n8n UI → Workflows → Import → Upload JSON
```

Configure credentials in n8n:
1. **OpenAI**: Add API key
2. **Firecrawl**: Add API key
3. **GitHub**: Add OAuth token

### Step 3: Execute Workflow

1. Open workflow in n8n
2. Click "Execute Workflow"
3. Provide input JSON (above)
4. Monitor execution (~20-25 minutes)

### Step 4: Monitor Progress

Watch the workflow progress through stages:

```
✓ Input validated
✓ Leadinfo website scraped (5 pages)
✓ Agent 0: Input normalized
  → Target segment: B2B sales teams, marketing teams
  → Value prop: Convert anonymous traffic into identified leads

✓ Agent 1: Reverse engineering complete
  → 6 page types identified (homepage, pricing, features, dashboard, leads, settings)
  → 14 features extracted
  → 10 functional requirements defined

✓ Agent 2: Architecture designed
  → Tech stack: Next.js + Express + PostgreSQL
  → 18 API endpoints
  → 5 database tables (users, leads, subscriptions, visits, alerts)

✓ Agent 3: UI/UX designed
  → 9 routes defined
  → 28 components specified
  → All user flows covered

✓ Agent 4: Branding created
  → Brand name: "LeadPulse" (or similar)
  → Tagline: "Turn Anonymous Traffic Into Revenue"
  → Color palette: Modern blue/purple/amber

✓ Agent 5: Backend implemented
  → 52 files generated
  → All endpoints implemented
  → Prisma schema defined

✓ Agent 6: Frontend implemented
  → 41 files generated
  → Branding applied throughout
  → All pages implemented

✓ GitHub: Repository created
  → Name: leadpulse-mvp
  → 93 files committed

✓ Agent 7: Integration validated
  → API contract: valid
  → All flows: working end-to-end

✓ Agent 8: QA passed
  → Build: valid
  → Security: acceptable
  → No critical issues

✓ Agent 9: Final review
  → Decision: READY_TO_DEPLOY
  → Completeness: 95%
  → Quality: 92%

🎉 SUCCESS - MVP ready!
```

---

## 📦 Expected Output

### Generated Repository Structure

```
leadpulse-mvp/
├── frontend/
│   ├── app/
│   │   ├── page.tsx                 # Homepage
│   │   ├── layout.tsx               # Root layout
│   │   ├── pricing/
│   │   │   └── page.tsx             # Pricing page
│   │   ├── dashboard/
│   │   │   ├── page.tsx             # Dashboard
│   │   │   └── leads/
│   │   │       └── [id]/page.tsx    # Lead detail
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   └── settings/page.tsx
│   ├── components/
│   │   ├── ui/                      # shadcn components
│   │   ├── features/
│   │   │   ├── LeadTable.tsx
│   │   │   ├── LeadFilters.tsx
│   │   │   ├── PricingCard.tsx
│   │   │   └── TrackingPixel.tsx
│   │   └── layout/
│   │       ├── Header.tsx
│   │       ├── Footer.tsx
│   │       └── DashboardLayout.tsx
│   ├── lib/
│   │   ├── api.ts                   # API client
│   │   └── utils.ts
│   ├── hooks/
│   │   ├── useLeads.ts
│   │   └── useAuth.ts
│   ├── types/
│   │   └── index.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   └── next.config.js
│
├── backend/
│   ├── src/
│   │   ├── index.ts                 # Express server
│   │   ├── routes/
│   │   │   ├── auth.routes.ts
│   │   │   ├── leads.routes.ts
│   │   │   ├── subscription.routes.ts
│   │   │   └── tracking.routes.ts
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts
│   │   │   ├── leads.controller.ts
│   │   │   └── tracking.controller.ts
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   ├── leads.service.ts
│   │   │   ├── enrichment.service.ts  # Company data enrichment
│   │   │   ├── email.service.ts       # SendGrid
│   │   │   └── stripe.service.ts
│   │   ├── middleware/
│   │   │   ├── auth.middleware.ts
│   │   │   ├── rateLimit.middleware.ts
│   │   │   └── planLimit.middleware.ts
│   │   ├── utils/
│   │   │   ├── validation.ts
│   │   │   └── errors.ts
│   │   └── types/
│   │       └── index.ts
│   ├── prisma/
│   │   ├── schema.prisma            # Database schema
│   │   └── seed.ts                  # Seed data
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
├── README.md
└── .gitignore
```

### Database Schema (Prisma)

```prisma
model User {
  id                String         @id @default(uuid())
  email             String         @unique
  passwordHash      String
  name              String
  company           String
  plan              String         @default("starter")
  trackingPixelId   String         @unique @default(uuid())
  createdAt         DateTime       @default(now())

  leads             Lead[]
  subscription      Subscription?
  visits            Visit[]
  alerts            Alert[]
}

model Lead {
  id                String         @id @default(uuid())
  userId            String
  companyName       String
  domain            String
  industry          String?
  employees         Int?
  revenue           String?
  location          String?
  visits            Int            @default(1)
  leadScore         Int            @default(0)
  firstSeen         DateTime       @default(now())
  lastSeen          DateTime       @default(now())

  user              User           @relation(fields: [userId], references: [id])
  visits            Visit[]
}

model Visit {
  id                String         @id @default(uuid())
  userId            String
  leadId            String?
  ipAddress         String
  userAgent         String?
  referrer          String?
  pageUrl           String
  timestamp         DateTime       @default(now())

  user              User           @relation(fields: [userId], references: [id])
  lead              Lead?          @relation(fields: [leadId], references: [id])
}

model Subscription {
  id                String         @id @default(uuid())
  userId            String         @unique
  stripeCustomerId  String
  stripeSubId       String?
  plan              String
  status            String
  currentPeriodEnd  DateTime?

  user              User           @relation(fields: [userId], references: [id])
}

model Alert {
  id                String         @id @default(uuid())
  userId            String
  type              String
  message           String
  read              Boolean        @default(false)
  createdAt         DateTime       @default(now())

  user              User           @relation(fields: [userId], references: [id])
}
```

### Key Features Implemented

#### 1. Visitor Tracking
- Tracking pixel (`/api/track/:pixelId`)
- IP → Company identification
- Visit logging

#### 2. Lead Management
- Lead dashboard with table
- Filters (industry, employee count, date range)
- Lead scoring algorithm
- Export to CSV

#### 3. Lead Enrichment
- Company data from Clearbit/similar API
- Employee count, industry, revenue
- Logo and social links

#### 4. Alerts & Notifications
- Real-time alerts for high-value leads
- Email notifications via SendGrid
- In-app notification center

#### 5. Subscription Management
- Stripe integration
- Plan limits enforcement
- Upgrade/downgrade flows

#### 6. User Flows
- ✅ Signup → Email verification → Pixel setup → View dashboard
- ✅ Login → Dashboard
- ✅ View leads → Filter → Export
- ✅ View lead detail → Contact info
- ✅ Upgrade plan → Stripe checkout → Success

---

## 🧪 Testing the Generated MVP

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/leadpulse-mvp.git
cd leadpulse-mvp
```

### Step 2: Set Up Backend

```bash
cd backend

# Install dependencies
npm install

# Copy environment template
cp .env.example .env

# Edit .env with your credentials
nano .env
```

Required `.env` variables:
```bash
DATABASE_URL=postgresql://user:password@localhost:5432/leadpulse
JWT_SECRET=your-secret-key
STRIPE_SECRET_KEY=sk_test_...
SENDGRID_API_KEY=SG....
CLEARBIT_API_KEY=sk_...
FRONTEND_URL=http://localhost:3000
PORT=4000
```

```bash
# Run database migrations
npx prisma migrate dev

# Seed database with test data
npx prisma db seed

# Start backend
npm run dev
```

Backend should start on `http://localhost:4000`

### Step 3: Set Up Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Copy environment template
cp .env.example .env.local

# Edit .env.local
nano .env.local
```

Required `.env.local` variables:
```bash
NEXT_PUBLIC_API_URL=http://localhost:4000
NEXTAUTH_SECRET=your-nextauth-secret
NEXTAUTH_URL=http://localhost:3000
```

```bash
# Start frontend
npm run dev
```

Frontend should start on `http://localhost:3000`

### Step 4: Test User Flows

1. **Signup Flow**
   - Navigate to `http://localhost:3000`
   - Click "Start Free Trial"
   - Fill signup form:
     - Email: test@example.com
     - Password: password123
     - Name: Test User
     - Company: Test Corp
   - Check email for verification link
   - Click verification link
   - Should redirect to dashboard

2. **Dashboard**
   - Should see empty state: "No leads yet"
   - Should see tracking pixel installation instructions
   - Copy pixel code

3. **Tracking Pixel**
   - Create a test HTML page
   - Add tracking pixel
   - Visit the page
   - Check dashboard for new visit

4. **Lead Enrichment** (requires Clearbit key)
   - Visit page with identifiable company IP
   - Wait 10 seconds
   - Check dashboard for enriched lead

5. **Lead Export**
   - Click "Export to CSV"
   - Should download leads.csv

6. **Upgrade Flow**
   - Click "Upgrade Plan"
   - Select "Professional" plan
   - Should redirect to Stripe checkout
   - Complete test payment (use 4242 4242 4242 4242)
   - Should redirect back to dashboard
   - Should see "Professional" plan badge

### Step 5: Run Tests

```bash
# Backend tests
cd backend
npm run test

# Frontend tests
cd ../frontend
npm run test

# Linting
npm run lint

# Type checking
npm run type-check

# Build check
npm run build
```

---

## 🎨 Branding Comparison

### Original (Leadinfo)
- **Name**: Leadinfo
- **Tagline**: "Know who visits your website"
- **Colors**: Blue/Orange
- **Tone**: Professional, direct

### Generated (LeadPulse)
- **Name**: LeadPulse
- **Tagline**: "Turn Anonymous Traffic Into Revenue"
- **Colors**: Blue/Purple/Amber
- **Tone**: Confident, action-oriented

### Copy Comparison

| Element | Leadinfo | LeadPulse (Generated) |
|---------|----------|------------------------|
| Hero | "Know who visits your website" | "Know who's visiting. Close more deals." |
| CTA | "Start Free Trial" | "Start Free Trial" (similar but context differs) |
| Feature 1 | "Identify companies" | "Automatically identify companies visiting your site" |
| Pricing Intro | "Choose the plan that fits" | "Simple, transparent pricing that scales with your business" |

✅ **Functionally identical, verbally distinct**

---

## 📊 Functional Comparison

| Feature | Leadinfo | LeadPulse (Generated) | Status |
|---------|----------|------------------------|--------|
| Visitor identification | ✅ | ✅ | Implemented |
| Company enrichment | ✅ | ✅ | Implemented |
| Real-time alerts | ✅ | ✅ | Implemented |
| Lead scoring | ✅ | ✅ | Implemented |
| Export to CSV | ✅ | ✅ | Implemented |
| CRM integration | ✅ | 🚧 | Webhook ready |
| Email notifications | ✅ | ✅ | Implemented |
| Tiered pricing | ✅ | ✅ | Implemented |
| Tracking pixel | ✅ | ✅ | Implemented |
| Dashboard analytics | ✅ | ✅ | Implemented |

✅ **95% feature parity achieved**

---

## 🚀 Deployment

### Deploy Backend (Railway)

```bash
cd backend

# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Create project
railway init

# Add PostgreSQL
railway add

# Deploy
railway up

# Set environment variables in Railway dashboard
```

### Deploy Frontend (Vercel)

```bash
cd frontend

# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel --prod

# Set environment variables in Vercel dashboard
```

### Configure Environment Variables

**Railway (Backend)**:
```
DATABASE_URL=[automatically set by Railway]
JWT_SECRET=[generate secure key]
STRIPE_SECRET_KEY=[your Stripe key]
SENDGRID_API_KEY=[your SendGrid key]
CLEARBIT_API_KEY=[your Clearbit key]
FRONTEND_URL=https://leadpulse.vercel.app
```

**Vercel (Frontend)**:
```
NEXT_PUBLIC_API_URL=https://leadpulse-backend.railway.app
NEXTAUTH_SECRET=[generate secure key]
NEXTAUTH_URL=https://leadpulse.vercel.app
```

### Post-Deployment Checklist

- [ ] Database migrations run
- [ ] CORS configured correctly
- [ ] Stripe webhooks configured
- [ ] SendGrid sender verified
- [ ] SSL certificates active
- [ ] Custom domain configured (optional)
- [ ] Analytics integrated (optional)
- [ ] Error monitoring setup (Sentry, optional)

---

## 💰 Estimated Costs

### Development (One-Time)
- OpenAI API: ~$0.60
- Firecrawl API: ~$0.10
- **Total**: ~$0.70

### Hosting (Monthly)
- Railway (Backend + DB): $5-20
- Vercel (Frontend): $0-20
- Clearbit (Enrichment): $99+
- SendGrid (Email): $0-15
- Stripe (Payment): 2.9% + $0.30 per transaction
- **Total**: ~$100-150/month

---

## 🛠️ Customization Ideas

1. **Add LinkedIn Integration**
   - Modify Agent 1 to include LinkedIn enrichment in requirements
   - Agent 5 will implement LinkedIn API integration

2. **Add Slack Notifications**
   - Add to `integrations_needed` in architecture
   - Implement Slack webhook in backend

3. **Add Mobile App**
   - Change tech stack to include React Native
   - Agents 3 & 6 will generate mobile code

4. **Add AI Lead Scoring**
   - Enhance business logic in Agent 1
   - Implement ML model in Agent 5

---

## 🐛 Known Limitations

1. **No Visual Design**: Generated UI is functional but basic
   - Solution: Hire designer to refine
2. **Basic Enrichment**: Uses simple APIs
   - Solution: Integrate more data sources
3. **No Advanced Analytics**: Basic metrics only
   - Solution: Add analytics package
4. **Testing Coverage**: Minimal tests generated
   - Solution: Write comprehensive test suite

---

## 🎯 Success Criteria

After running the workflow, you should have:

✅ GitHub repository with 90+ files
✅ Runnable frontend (Next.js)
✅ Runnable backend (Express)
✅ Complete database schema
✅ All core features implemented
✅ Distinct branding
✅ Professional documentation
✅ Ready for deployment

---

## 📞 Getting Help

If you encounter issues:

1. Check execution logs in n8n
2. Review agent outputs for errors
3. Verify all API keys are valid
4. Check GitHub issue tracker
5. Post in discussions with:
   - Input JSON
   - Error message
   - Workflow execution log

---

## 🎉 Next Steps

After successful execution:

1. ✅ Clone the generated repository
2. ✅ Test locally
3. ✅ Refine branding and copy
4. ✅ Add custom features
5. ✅ Write comprehensive tests
6. ✅ Deploy to production
7. ✅ Launch! 🚀

---

**You now have a functionally comparable MVP to Leadinfo, ready to customize and deploy!**
