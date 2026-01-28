# STARTUP FACTORY - COMPLETE ARCHITECTURE DOCUMENTATION

## Table of Contents
1. [Overview](#overview)
2. [System Architecture](#system-architecture)
3. [Workflow States & Transitions](#workflow-states--transitions)
4. [Agent Specifications](#agent-specifications)
5. [Data Flow](#data-flow)
6. [Feedback Loops & Error Handling](#feedback-loops--error-handling)
7. [GitHub Integration](#github-integration)
8. [Deployment & Setup](#deployment--setup)
9. [Example Execution](#example-execution)

---

## Overview

The **Startup Factory** is an automated n8n workflow that takes a target website URL and generates a functionally comparable MVP with distinct branding. It orchestrates 10 specialized AI agents, each responsible for a specific phase of the development process.

### Key Principles

1. **n8n as Orchestrator**: n8n manages state, routing, and data flow—NOT the AI agents
2. **Stateless Agents**: Each agent is a pure function (JSON in → JSON out)
3. **Explicit Feedback Loops**: Retry logic lives in n8n, not in agent prompts
4. **Functional Comparability**: The output MUST replicate the original's business logic and user flows
5. **Distinct Branding**: The output MUST have different branding, colors, and copy

---

## System Architecture

### High-Level Flow

```
┌─────────────┐
│ User Input  │ (target_url + business_model_summary)
└──────┬──────┘
       │
       v
┌─────────────────────────────────────────────────────────┐
│                   INPUT COLLECTION                       │
│  • Validate input                                        │
│  • Initialize workflow state                             │
│  • Scrape target website (Firecrawl)                    │
└──────────────────┬──────────────────────────────────────┘
                   │
                   v
┌─────────────────────────────────────────────────────────┐
│              AGENT 0: INPUT NORMALIZER                   │
│  • Extract business model details                        │
│  • Identify target user segment                          │
│  • Define value proposition                              │
└──────────────────┬──────────────────────────────────────┘
                   │
                   v
┌─────────────────────────────────────────────────────────┐
│          AGENT 1: REVERSE ENGINEERING                    │
│  • Analyze pages & structure                             │
│  • Extract features & user flows                         │
│  • Define functional requirements                        │
└──────────────────┬──────────────────────────────────────┘
                   │
                   v
┌─────────────────────────────────────────────────────────┐
│           AGENT 2: SYSTEM ARCHITECT                      │
│  • Design technical architecture                         │
│  • Define API endpoints                                  │
│  • Create database schema                                │
└──────────────────┬──────────────────────────────────────┘
                   │
              ┌────┴────┐
              │ PARALLEL │
              v         v
     ┌────────────┐ ┌────────────┐
     │  AGENT 3   │ │  AGENT 4   │
     │  UI/UX     │ │  BRANDING  │
     └─────┬──────┘ └──────┬─────┘
           │                │
           └────────┬───────┘
                    v
       ┌────────────────────────┐
       │     PARALLEL IMPL      │
       v                        v
┌─────────────┐        ┌─────────────┐
│  AGENT 5    │        │  AGENT 6    │
│  BACKEND    │        │  FRONTEND   │
└──────┬──────┘        └──────┬──────┘
       │                      │
       └──────────┬───────────┘
                  v
     ┌────────────────────────┐
     │   GITHUB INTEGRATION   │
     │  • Create repository   │
     │  • Commit all files    │
     └───────────┬────────────┘
                 v
     ┌────────────────────────┐
     │  AGENT 7: INTEGRATION  │
     │  • Validate API compat │
     │  • Check data flows    │
     └───────────┬────────────┘
                 v
     ┌────────────────────────┐
     │    AGENT 8: QA/TEST    │
     │  • Static analysis     │
     │  • Build validation    │
     │  • Security checks     │
     └───────────┬────────────┘
                 v
     ┌────────────────────────┐
     │  AGENT 9: FINAL REVIEW │
     │  • Make go/no-go call  │
     │  • Risk assessment     │
     └───────────┬────────────┘
                 │
        ┌────────┴────────┐
        v                 v
┌──────────────┐  ┌──────────────┐
│ READY_TO_    │  │ NEEDS_HUMAN_ │
│ DEPLOY       │  │ REVIEW       │
└──────────────┘  └──────────────┘
```

---

## Workflow States & Transitions

### State Machine

The workflow progresses through these states:

```typescript
enum WorkflowState {
  INPUT_COLLECTED       → INPUT_NORMALIZED
  INPUT_NORMALIZED      → TARGET_ANALYZED
  TARGET_ANALYZED       → ARCHITECTURE_DEFINED
  ARCHITECTURE_DEFINED  → UI_UX_DESIGNED
  UI_UX_DESIGNED        → BRANDING_DEFINED
  BRANDING_DEFINED      → BACKEND_IMPLEMENTED
  BACKEND_IMPLEMENTED   → FRONTEND_IMPLEMENTED
  FRONTEND_IMPLEMENTED  → INTEGRATED
  INTEGRATED            → TESTED
  TESTED                → READY_TO_DEPLOY | NEEDS_HUMAN_REVIEW | FAILED
}
```

### State Persistence

Each node in the workflow carries the full `WorkflowState` object, which accumulates data:

```json
{
  "workflow_id": "wf_1234567890",
  "timestamp": "2026-01-28T12:00:00Z",
  "state": "TARGET_ANALYZED",
  "retry_counts": {
    "agent_0": 0,
    "agent_1": 1,
    ...
  },
  "normalized_input": { ... },
  "target_analysis": { ... },
  ...
}
```

---

## Agent Specifications

### Agent 0: Input Normalizer

**Purpose**: Transform raw user input + scraped content into structured data

**Input**:
- `target_url`: string
- `business_model_summary`: string
- `scraped_content`: ScrapedContent

**Output**:
```json
{
  "status": "ok",
  "normalized_input": {
    "target_url": "https://example.com",
    "business_model_summary": "...",
    "target_user_segment": "B2B sales teams",
    "core_value_proposition": "Identify website visitors",
    "key_differentiators": ["Real-time alerts", "CRM integration"],
    "industry": "B2B SaaS",
    "product_category": "Lead Intelligence",
    "primary_use_cases": ["Lead identification", "Sales prospecting"]
  },
  "confidence_score": 0.95,
  "issues": []
}
```

**Validation**: `status === 'ok'`

---

### Agent 1: Reverse Engineering

**Purpose**: Analyze target website to extract complete functional blueprint

**Input**:
- `normalized_input`: NormalizedInput
- `scraped_content`: ScrapedContent

**Output**:
```json
{
  "status": "ok",
  "analysis": {
    "pages": [
      {
        "type": "homepage",
        "purpose": "Convert visitors to trial signups",
        "key_sections": ["hero", "features", "testimonials", "pricing_cta"],
        "cta_actions": ["Start Free Trial", "Book Demo"]
      },
      {
        "type": "pricing",
        "purpose": "Display plans and drive conversions",
        "key_sections": ["pricing_tiers", "comparison_table", "faq"],
        "cta_actions": ["Choose Plan", "Contact Sales"]
      },
      {
        "type": "dashboard",
        "purpose": "Display identified leads and analytics",
        "key_sections": ["lead_table", "filters", "analytics_charts"],
        "cta_actions": ["Export Leads", "View Details"]
      }
    ],
    "main_features": [
      {
        "name": "Visitor Identification",
        "description": "Identify companies visiting your website",
        "priority": "critical",
        "user_value": "Discover hidden opportunities"
      },
      {
        "name": "Lead Enrichment",
        "description": "Enrich leads with company data",
        "priority": "high",
        "user_value": "Better targeting"
      }
    ],
    "user_flows": [
      {
        "flow_name": "Signup & Onboarding",
        "steps": [
          "Click 'Start Free Trial'",
          "Enter email, name, company",
          "Verify email",
          "Install tracking pixel",
          "View first leads"
        ],
        "entry_points": ["/", "/pricing"],
        "success_criteria": "User sees lead dashboard"
      }
    ],
    "data_models": [
      {
        "entity": "User",
        "attributes": ["id", "email", "name", "company", "plan", "created_at"],
        "relationships": ["has many Leads", "has one Subscription"]
      },
      {
        "entity": "Lead",
        "attributes": ["id", "company_name", "domain", "employees", "industry", "visits", "last_seen"],
        "relationships": ["belongs to User"]
      }
    ],
    "business_logic": {
      "rules": [
        "Free plan limited to 100 leads/month",
        "Leads older than 30 days archived",
        "Real-time alerts for high-value leads"
      ],
      "calculations": [
        "Lead score = visits * 10 + employees / 10",
        "Monthly usage = count(leads created this month)"
      ],
      "constraints": [
        "Max 3 users per account on basic plan",
        "API rate limit: 1000 req/hour"
      ]
    },
    "pricing_model": {
      "type": "subscription",
      "tiers": [
        {
          "name": "Starter",
          "price": 99,
          "currency": "EUR",
          "features": ["100 leads/month", "Email alerts", "Basic CRM export"],
          "limits": {"leads_per_month": 100, "users": 1}
        },
        {
          "name": "Professional",
          "price": 299,
          "currency": "EUR",
          "features": ["1000 leads/month", "Real-time alerts", "Full CRM integration", "API access"],
          "limits": {"leads_per_month": 1000, "users": 5}
        }
      ],
      "billing_cycle": "monthly"
    },
    "integrations_needed": ["Stripe", "SendGrid", "HubSpot", "Salesforce"],
    "technical_requirements": [
      "Real-time visitor tracking",
      "Company data enrichment API",
      "Webhook system for CRM integration",
      "Export to CSV/Excel"
    ],
    "functional_requirements": [
      "FR-001: User must be able to sign up with email",
      "FR-002: System must track website visitors via pixel",
      "FR-003: System must identify company from IP/domain",
      "FR-004: User must be able to filter leads by industry/size",
      "FR-005: User must be able to export leads to CSV",
      "FR-006: System must send email alerts for new leads",
      "FR-007: User must be able to upgrade/downgrade plan",
      "FR-008: System must enforce plan limits"
    ]
  },
  "issues": []
}
```

**Validation**: `status === 'ok' && analysis.functional_requirements.length > 0`

---

### Agent 2: System Architect

**Purpose**: Design complete technical architecture

**Input**:
- `target_analysis`: TargetAnalysis
- `normalized_input`: NormalizedInput

**Output**:
```json
{
  "status": "ok",
  "architecture": {
    "tech_stack": {
      "frontend": "Next.js 14 + React 18 + TypeScript + Tailwind",
      "backend": "Node.js + Express + TypeScript",
      "database": "PostgreSQL 15 + Prisma",
      "auth": "NextAuth.js",
      "payment": "Stripe",
      "email": "SendGrid"
    },
    "system_overview": "Monorepo with separate frontend/backend. Frontend deployed to Vercel, backend to Railway. PostgreSQL on Railway. Real-time tracking via lightweight JS pixel.",
    "backend_modules": [
      {
        "name": "auth",
        "purpose": "Authentication & authorization",
        "files": ["auth.controller.ts", "auth.service.ts", "auth.middleware.ts"]
      },
      {
        "name": "leads",
        "purpose": "Lead tracking and enrichment",
        "files": ["leads.controller.ts", "leads.service.ts", "enrichment.service.ts"]
      }
    ],
    "api_endpoints": [
      {
        "method": "POST",
        "path": "/api/auth/signup",
        "purpose": "Create new user account",
        "request_body": {
          "email": "string",
          "password": "string",
          "name": "string",
          "company": "string"
        },
        "response": {
          "user": { "id": "string", "email": "string" },
          "token": "string"
        },
        "auth_required": false
      },
      {
        "method": "GET",
        "path": "/api/leads",
        "purpose": "Get all leads for authenticated user",
        "request_body": null,
        "response": {
          "leads": [
            {
              "id": "string",
              "company_name": "string",
              "domain": "string",
              "visits": "number",
              "last_seen": "string"
            }
          ],
          "total": "number"
        },
        "auth_required": true
      }
    ],
    "database_schema": {
      "tables": [
        {
          "name": "users",
          "columns": [
            {"name": "id", "type": "uuid", "primary": true},
            {"name": "email", "type": "varchar(255)", "unique": true},
            {"name": "password_hash", "type": "varchar(255)"},
            {"name": "name", "type": "varchar(255)"},
            {"name": "company", "type": "varchar(255)"},
            {"name": "plan", "type": "varchar(50)", "default": "'starter'"},
            {"name": "tracking_pixel_id", "type": "uuid"},
            {"name": "created_at", "type": "timestamp"}
          ],
          "indexes": ["email", "tracking_pixel_id"],
          "relationships": ["has many leads", "has one subscription"]
        },
        {
          "name": "leads",
          "columns": [
            {"name": "id", "type": "uuid", "primary": true},
            {"name": "user_id", "type": "uuid"},
            {"name": "company_name", "type": "varchar(255)"},
            {"name": "domain", "type": "varchar(255)"},
            {"name": "industry", "type": "varchar(100)"},
            {"name": "employees", "type": "integer"},
            {"name": "visits", "type": "integer", "default": 1},
            {"name": "first_seen", "type": "timestamp"},
            {"name": "last_seen", "type": "timestamp"}
          ],
          "indexes": ["user_id", "domain", "last_seen"],
          "relationships": ["belongs to user"]
        }
      ]
    },
    "authentication_flow": {
      "signup": [
        "User submits email/password/name/company",
        "Backend validates input",
        "Backend hashes password with bcrypt",
        "Backend creates user record",
        "Backend generates tracking pixel ID",
        "Backend sends verification email via SendGrid",
        "Backend returns JWT token",
        "Frontend stores token in httpOnly cookie",
        "Frontend redirects to dashboard"
      ],
      "login": [
        "User submits email/password",
        "Backend validates credentials",
        "Backend generates JWT token",
        "Frontend stores token in httpOnly cookie",
        "Frontend redirects to dashboard"
      ],
      "session_management": "JWT tokens with 7-day expiry, refresh token rotation",
      "password_reset": [
        "User requests reset",
        "Backend generates reset token",
        "Backend sends reset email",
        "User clicks link, enters new password",
        "Backend validates token and updates password"
      ]
    },
    "external_services": [
      {
        "service": "Stripe",
        "purpose": "Payment processing",
        "endpoints_used": ["/v1/checkout/sessions", "/v1/subscriptions", "/v1/webhooks"]
      },
      {
        "service": "SendGrid",
        "purpose": "Transactional emails",
        "endpoints_used": ["/v3/mail/send"]
      },
      {
        "service": "Clearbit",
        "purpose": "Company data enrichment",
        "endpoints_used": ["/v2/companies/find"]
      }
    ],
    "environment_variables": [
      {"name": "DATABASE_URL", "description": "PostgreSQL connection string", "required": true},
      {"name": "JWT_SECRET", "description": "Secret for JWT signing", "required": true},
      {"name": "STRIPE_SECRET_KEY", "description": "Stripe API key", "required": true},
      {"name": "SENDGRID_API_KEY", "description": "SendGrid API key", "required": true},
      {"name": "CLEARBIT_API_KEY", "description": "Clearbit API key", "required": true},
      {"name": "FRONTEND_URL", "description": "Frontend URL for CORS", "required": true}
    ],
    "folder_structure": {
      "frontend": {
        "app": {
          "page.tsx": true,
          "layout.tsx": true,
          "pricing": {"page.tsx": true},
          "dashboard": {"page.tsx": true},
          "login": {"page.tsx": true},
          "signup": {"page.tsx": true}
        },
        "components": {
          "ui": {},
          "features": {},
          "layout": {}
        },
        "lib": {"api.ts": true, "utils.ts": true},
        "hooks": {},
        "types": {}
      },
      "backend": {
        "src": {
          "index.ts": true,
          "routes": {},
          "controllers": {},
          "services": {},
          "middleware": {},
          "utils": {},
          "types": {}
        },
        "prisma": {
          "schema.prisma": true,
          "seed.ts": true
        }
      }
    }
  },
  "validation": {
    "functional_requirements_coverage": [
      {"requirement": "FR-001", "covered": true, "implementation": "POST /api/auth/signup endpoint"},
      {"requirement": "FR-002", "covered": true, "implementation": "Tracking pixel served from /api/track/:userId"},
      {"requirement": "FR-003", "covered": true, "implementation": "Clearbit enrichment service + IP lookup"},
      {"requirement": "FR-004", "covered": true, "implementation": "GET /api/leads with query params ?industry=&min_employees="},
      {"requirement": "FR-005", "covered": true, "implementation": "GET /api/leads/export endpoint returns CSV"},
      {"requirement": "FR-006", "covered": true, "implementation": "SendGrid email service triggered on new lead"},
      {"requirement": "FR-007", "covered": true, "implementation": "POST /api/subscription/update with Stripe integration"},
      {"requirement": "FR-008", "covered": true, "implementation": "Middleware checks plan limits before lead creation"}
    ],
    "all_requirements_covered": true
  },
  "issues": []
}
```

**Validation**: `status === 'ok' && validation.all_requirements_covered === true`

---

### Agent 3: UI/UX Designer

**Purpose**: Design user experience that delivers the same value with fresh execution

**Input**:
- `target_analysis`: TargetAnalysis
- `architecture`: SystemArchitecture

**Output**: (See data-schemas.ts for complete structure)

**Key Responsibilities**:
- Define ALL routes and page layouts
- List ALL reusable components
- Design navigation (header/footer)
- Detail user flows with UI states
- Specify forms with validation
- Define data display (tables, cards, charts)
- Ensure responsive design

**Validation**: `status === 'ok' && validation.all_flows_covered === true`

---

### Agent 4: Branding Specialist

**Purpose**: Create distinct brand identity

**Input**:
- `normalized_input`: NormalizedInput
- `target_analysis`: TargetAnalysis

**Output**:
```json
{
  "status": "ok",
  "branding": {
    "brand_name_options": ["LeadPulse", "VisitorIQ", "ProspectRadar"],
    "selected_brand_name": "LeadPulse",
    "tagline": "Turn Anonymous Traffic Into Revenue",
    "color_palette": {
      "primary": "#2563eb",
      "secondary": "#7c3aed",
      "accent": "#f59e0b",
      "neutral_dark": "#1f2937",
      "neutral_light": "#f9fafb"
    },
    "typography": {
      "heading_font": "Inter",
      "body_font": "Inter",
      "font_pairing_rationale": "Inter is modern, readable, and works well for both headings and body text"
    },
    "tone_of_voice": {
      "description": "Professional yet approachable, data-driven but not overly technical",
      "adjectives": ["confident", "clear", "actionable"],
      "example_sentences": [
        "See exactly which companies are visiting your site—in real time.",
        "Stop guessing. Start converting."
      ]
    },
    "key_messaging": {
      "value_proposition_primary": "Identify your website visitors and turn them into customers",
      "value_propositions_secondary": [
        "Real-time company identification",
        "Actionable lead intelligence",
        "Seamless CRM integration"
      ],
      "differentiators": [
        "Most accurate company matching",
        "Fastest setup (under 5 minutes)"
      ]
    },
    "copy_snippets": {
      "homepage_hero_headline": "Know who's visiting. Close more deals.",
      "homepage_hero_subheadline": "LeadPulse identifies the companies browsing your website—even if they don't fill out a form.",
      "cta_primary": "Start Free Trial",
      "cta_secondary": "See How It Works",
      "feature_descriptions": {
        "visitor_identification": "Automatically identify companies visiting your site using advanced IP intelligence and firmographic data.",
        "lead_enrichment": "Get instant access to company details, employee count, industry, and key contacts.",
        "real_time_alerts": "Receive instant notifications when high-value prospects visit your site."
      },
      "pricing_page_intro": "Simple, transparent pricing that scales with your business. No hidden fees. Cancel anytime.",
      "footer_tagline": "LeadPulse • Turn traffic into revenue"
    },
    "logo_direction": {
      "concept": "Abstract pulse/wave symbol representing visitor activity",
      "style": "modern",
      "elements": ["geometric waveform", "gradient"],
      "description": "A stylized pulse waveform that suggests activity and momentum, rendered in a gradient from primary to accent color"
    }
  },
  "validation": {
    "is_distinct_from_original": true,
    "serves_same_market": true,
    "plagiarism_check": "passed"
  },
  "issues": []
}
```

**Critical**: Must be distinct from original but serve same market

---

### Agent 5: Backend Implementation

**Purpose**: Generate complete, runnable backend code

**Input**:
- `architecture`: SystemArchitecture
- `target_analysis`: TargetAnalysis

**Output**: Array of `CodeFile` objects with complete file contents

**Code Quality Requirements**:
- TypeScript strict mode
- Proper error handling
- Input validation (Zod)
- Security best practices
- RESTful conventions
- NO placeholders or TODOs

**Validation**: `status === 'ok' && validation.all_endpoints_implemented === true`

---

### Agent 6: Frontend Implementation

**Purpose**: Generate complete, runnable frontend code

**Input**:
- `ui_ux_design`: UIUXDesign
- `architecture`: SystemArchitecture
- `branding`: Branding

**Output**: Array of `CodeFile` objects with complete file contents

**Code Quality Requirements**:
- TypeScript strict mode
- Client/Server component separation
- Error boundaries
- Loading states
- Responsive design
- Accessibility (ARIA)
- SEO (metadata)
- Performance (lazy loading)
- Brand colors applied throughout
- Copy integrated from branding

**Validation**:
```
status === 'ok' &&
validation.all_pages_implemented === true &&
validation.branding_application.colors_applied === true
```

---

### Agent 7: Integration Validator

**Purpose**: Verify frontend ↔ backend compatibility

**Input**:
- `backend_code`: BackendCode
- `frontend_code`: FrontendCode
- `architecture`: SystemArchitecture

**Output**:
```json
{
  "status": "ok",
  "integration": {
    "api_contract_valid": true,
    "data_flow_valid": true,
    "configuration_valid": true,
    "type_safety_valid": true,
    "endpoint_coverage": {
      "total_frontend_calls": 15,
      "matched_backend_endpoints": 15,
      "unmatched": []
    },
    "user_flows_validated": [
      {"flow": "signup", "valid": true, "notes": "Complete end-to-end"},
      {"flow": "login", "valid": true, "notes": "JWT auth working"},
      {"flow": "view_leads", "valid": true, "notes": "API integration correct"}
    ],
    "environment_variables": {
      "frontend_needs": ["NEXT_PUBLIC_API_URL", "NEXTAUTH_SECRET"],
      "backend_needs": ["DATABASE_URL", "JWT_SECRET", "STRIPE_SECRET_KEY"],
      "conflicts": []
    }
  },
  "issues": []
}
```

**Validation**: `status === 'ok' && integration.api_contract_valid === true`

---

### Agent 8: QA & Test Engineer

**Purpose**: Validate MVP quality and define test plan

**Input**:
- `backend_code`: BackendCode
- `frontend_code`: FrontendCode
- `integration_report`: IntegrationReport

**Output**: (See data-schemas.ts)

**Checks**:
1. Static analysis (missing imports, syntax errors)
2. Build validation (can it compile?)
3. Runtime checks (valid config files)
4. Security audit (no secrets, proper validation)
5. Test plan definition

**Validation**: `status === 'ok' && ready_for_deployment === true`

---

### Agent 9: Final Reviewer

**Purpose**: Make final go/no-go decision

**Input**: Complete WorkflowState

**Output**:
```json
{
  "status": "ok",
  "final_review": {
    "decision": "READY_TO_DEPLOY",
    "completeness": {
      "score": 95,
      "functional_requirements_met": 8,
      "functional_requirements_total": 8,
      "missing_features": []
    },
    "quality": {
      "score": 90,
      "code_quality": "good",
      "security": "acceptable",
      "performance": "acceptable"
    },
    "comparability": {
      "functionally_comparable": true,
      "serves_same_market": true,
      "delivers_similar_value": true,
      "branding_distinct": true
    },
    "risks": [
      {
        "risk": "Payment integration not fully tested",
        "severity": "medium",
        "mitigation": "Test with Stripe test mode"
      }
    ],
    "human_review_needed": [
      "Test payment flow end-to-end",
      "Verify lead enrichment accuracy"
    ],
    "deployment_checklist": [
      "Set up production database",
      "Configure environment variables",
      "Set up Stripe webhooks",
      "Configure SendGrid",
      "Deploy backend to Railway",
      "Deploy frontend to Vercel",
      "Run database migrations",
      "Test critical user flows"
    ],
    "summary": "This MVP successfully replicates Leadinfo's core functionality with distinct LeadPulse branding. All critical user flows implemented. Ready for deployment after basic QA.",
    "repo_url": "https://github.com/user/leadpulse-mvp"
  },
  "issues": []
}
```

**Decision Logic**:
- `READY_TO_DEPLOY`: Ship it
- `NEEDS_HUMAN_REVIEW`: Good but needs validation
- `NEEDS_REVISION`: Not ready (triggers failure)

---

## Data Flow

### Inter-Node Communication

Data flows through n8n nodes via the `WorkflowState` object:

```
Input → Agent 0 → Router → Switch
                              ↓ (success)
                            Agent 1 → Router → Switch
                                                 ↓ (success)
                                               Agent 2 → ...
```

Each Router node:
1. Receives agent output
2. Checks `status` field
3. Increments retry counter if needed
4. Updates workflow state
5. Passes to Switch node

Each Switch node:
1. Routes based on conditions:
   - Success → Next agent
   - Retry → Back to same agent
   - Failed → Output: Failed node

---

## Feedback Loops & Error Handling

### Retry Mechanism

```javascript
// Router Node Logic (example from Agent 1)
const agentOutput = JSON.parse($input.first().json.message.content);
const workflowState = $input.first().json;

if (agentOutput.status !== 'ok') {
  // Check if max retries exceeded
  if (workflowState.retry_counts.agent_1 >= workflowState.max_retries) {
    return {
      json: {
        ...workflowState,
        state: 'FAILED',
        failure_reason: 'Agent 1 failed after max retries',
        agent_1_issues: agentOutput.issues
      }
    };
  }

  // Increment retry counter
  workflowState.retry_counts.agent_1++;
  return {
    json: {
      ...workflowState,
      agent_1_retry: true,
      agent_1_issues: agentOutput.issues
    }
  };
}

// Success path
return {
  json: {
    ...workflowState,
    state: 'TARGET_ANALYZED',
    target_analysis: agentOutput.analysis
  }
};
```

### Max Retries

- Default: 3 retries per agent
- Configurable via `max_retries` in initial state
- After max retries: workflow enters `FAILED` state

### Error States

When an agent fails after max retries:
- Workflow state set to `FAILED`
- `failure_reason` populated
- Agent-specific issues logged
- Switch routes to "Output: Failed" node

---

## GitHub Integration

### Repository Creation

**Node**: `GitHub: Create Repository`

```javascript
{
  "resource": "repository",
  "operation": "create",
  "owner": "{{ $env.GITHUB_OWNER }}",
  "repository": "{{ $json.branding.selected_brand_name.toLowerCase().replace(/\\s+/g, '-') }}-mvp",
  "description": "{{ 'Automated MVP: ' + $json.branding.tagline }}",
  "private": false,
  "autoInit": true
}
```

### File Commits

**Process**:
1. `Prepare Files for GitHub` node: Combines backend + frontend + root files
2. `Split: Process Files in Batches` node: Iterates through files
3. `GitHub: Write File` node: Commits each file

**Loop**:
```
Split → Write File → Split (next batch)
```

When all files committed → Proceed to Agent 7

### Commit Strategy

- **One commit per file** (cleaner history)
- Alternative: Batch commits for performance (requires GitHub API raw commits)

---

## Deployment & Setup

### Prerequisites

1. **n8n Instance**: Cloud or self-hosted
2. **API Keys**:
   - OpenAI API key (for GPT-4)
   - Firecrawl API key
   - GitHub OAuth token
3. **Environment Variables**:
   ```bash
   OPENAI_API_KEY=sk-...
   FIRECRAWL_API_KEY=fc-...
   GITHUB_OWNER=your-github-username
   GITHUB_TOKEN=ghp_...
   ```

### Installation

1. Import workflow JSON into n8n:
   ```bash
   n8n import:workflow --input=startup-factory-main.json
   ```

2. Configure credentials:
   - Add OpenAI credential
   - Add Firecrawl credential
   - Add GitHub OAuth2 credential

3. Test with sample input:
   ```json
   {
     "target_url": "https://www.leadinfo.com",
     "business_model_summary": "B2B SaaS that identifies website visitors and enriches lead data for sales teams"
   }
   ```

### Execution

**Manual Trigger**: Click "Execute Workflow" in n8n UI

**Webhook Trigger**: Add webhook node at start for external triggering

**Expected Duration**: 15-30 minutes (depends on code generation time)

---

## Example Execution

### Input

```json
{
  "target_url": "https://www.leadinfo.com/nl/tarieven/",
  "business_model_summary": "B2B lead intelligence platform that identifies website visitors and provides company data"
}
```

### Execution Flow

```
[00:00] Workflow Start
[00:01] Input Validator: ✓ Valid input
[00:05] Firecrawl: ✓ Scraped 5 pages
[00:10] Agent 0: ✓ Input normalized
        - Target segment: B2B sales teams
        - Value prop: Visitor identification
[00:25] Agent 1: ✓ Analysis complete
        - 5 page types identified
        - 12 features extracted
        - 8 functional requirements defined
[00:40] Agent 2: ✓ Architecture defined
        - Next.js + Express + PostgreSQL
        - 15 API endpoints
        - 4 database tables
[00:55] Agent 3: ✓ UI/UX designed
        - 8 routes defined
        - 24 components specified
[01:05] Agent 4: ✓ Branding created
        - Brand: "LeadPulse"
        - Tagline: "Turn Anonymous Traffic Into Revenue"
        - Color palette: Blue/Purple/Amber
[03:00] Agent 5: ✓ Backend implemented
        - 45 files generated
        - All endpoints implemented
[05:00] Agent 6: ✓ Frontend implemented
        - 38 files generated
        - Branding applied
[05:30] GitHub: ✓ Repository created
        - Name: leadpulse-mvp
        - URL: github.com/user/leadpulse-mvp
[08:00] GitHub: ✓ 83 files committed
[08:15] Agent 7: ✓ Integration validated
        - API contract: valid
        - All flows: working
[08:30] Agent 8: ✓ QA passed
        - Build: valid
        - Security: acceptable
[08:45] Agent 9: ✓ Final review
        - Decision: READY_TO_DEPLOY
        - Completeness: 95%
        - Quality: 90%
[09:00] ✅ SUCCESS
```

### Output

```
✅ MVP READY TO DEPLOY

**Brand**: LeadPulse
**Tagline**: Turn Anonymous Traffic Into Revenue
**Repository**: https://github.com/user/leadpulse-mvp

**Completeness**: 95%
**Quality**: 90%

**Summary**: This MVP successfully replicates Leadinfo's core functionality with distinct LeadPulse branding. All critical user flows implemented. Ready for deployment after basic QA.

**Next Steps**:
- Set up production database
- Configure environment variables
- Set up Stripe webhooks
- Configure SendGrid
- Deploy backend to Railway
- Deploy frontend to Vercel
- Run database migrations
- Test critical user flows
```

---

## Enforcing "Functionally Comparable, Different Branding"

### Mechanisms

1. **Agent 1 Validation**: Extracts comprehensive functional requirements
2. **Agent 2 Validation**: Ensures all requirements covered in architecture
3. **Agent 4 Validation**: Checks branding is distinct via validation flags
4. **Agent 7 Validation**: Confirms all user flows work end-to-end
5. **Agent 9 Validation**: Final check on comparability AND distinctness

### Validation Chain

```
Agent 1: Functional requirements →
Agent 2: Architecture covers all requirements →
Agent 4: Branding is distinct →
Agent 6: Frontend implements branding →
Agent 9: Final confirmation
```

If ANY validation fails → Retry or fail workflow

---

## Performance Optimizations

### Parallel Agent Execution (Future Enhancement)

Agents 3 & 4 could run in parallel:
```
Agent 2 → Split
          ├→ Agent 3 (UI/UX)
          └→ Agent 4 (Branding)
          → Merge → Agent 5
```

Agents 5 & 6 could run in parallel:
```
Agent 4 → Split
          ├→ Agent 5 (Backend)
          └→ Agent 6 (Frontend)
          → GitHub Integration
```

### Token Optimization

- Use `temperature: 0.2` for technical agents (2, 5, 6)
- Use `temperature: 0.7` for creative agents (4)
- Set `maxTokens` appropriately per agent

### Caching

- Cache Firecrawl results (15-minute TTL)
- Cache Agent 1 analysis for similar sites

---

## Monitoring & Observability

### Workflow Metrics

Track in n8n:
- Total execution time
- Time per agent
- Retry counts
- Failure rate
- Success rate

### Agent Performance

Monitor:
- Which agents retry most often
- Which agents take longest
- Common failure patterns

### Quality Metrics

Track output quality:
- Completeness scores
- Quality scores
- Human review rate

---

## Troubleshooting

### Common Issues

**Issue**: Agent timeout
**Solution**: Increase `maxTokens` or split into sub-agents

**Issue**: GitHub rate limit
**Solution**: Use batch commit API or reduce file count

**Issue**: Infinite retry loop
**Solution**: Check max_retries is set correctly

**Issue**: Branding too similar
**Solution**: Strengthen Agent 4 validation rules

**Issue**: Code doesn't compile
**Solution**: Enhance Agent 5/6 prompts with stricter requirements

---

## Future Enhancements

1. **Parallel Agent Execution**: Speed up workflow
2. **Incremental Code Generation**: Generate code module by module
3. **Automated Testing**: Run actual tests in CI
4. **Deployment Automation**: Auto-deploy to Vercel/Railway
5. **A/B Testing**: Generate multiple branding options
6. **Multi-Model Support**: Use Claude for some agents
7. **Human-in-the-Loop**: Manual approval gates
8. **Cost Tracking**: Monitor API costs per workflow run

---

## Conclusion

This n8n workflow provides a **production-ready, scalable system** for automatically generating functionally comparable MVPs. By treating n8n as the orchestrator and AI agents as stateless workers, it achieves:

- ✅ Explicit state management
- ✅ Robust error handling
- ✅ Clear feedback loops
- ✅ Enforced quality gates
- ✅ Functionally comparable output
- ✅ Distinct branding

**The workflow is ready to be imported into n8n and executed.**
