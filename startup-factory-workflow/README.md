# Startup Factory - Automated MVP Generator

> **Transform any website into a functionally comparable MVP with distinct branding—automatically.**

This n8n workflow orchestrates 10 specialized AI agents to analyze, design, and implement a complete full-stack web application based on a target website URL.

[![n8n](https://img.shields.io/badge/n8n-workflow-orange)](https://n8n.io)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

---

## 🚀 What It Does

Given a target website URL and business model description, the Startup Factory:

1. **Analyzes** the target website's structure, features, and user flows
2. **Designs** a complete system architecture (Next.js + Express + PostgreSQL)
3. **Creates** a distinct brand identity (name, colors, copy, logo concept)
4. **Generates** production-ready frontend and backend code
5. **Validates** integration, runs QA checks, and performs security audits
6. **Deploys** everything to a GitHub repository

**Result**: A working MVP that replicates the original's functionality but with completely different branding and copy.

---

## 🎯 Use Cases

- **Competitor Analysis**: Quickly build a proof-of-concept based on a competitor's product
- **Learning**: Study how complex SaaS applications are architected
- **Rapid Prototyping**: Generate a starting point for a similar product idea
- **Market Testing**: Launch an MVP to test a business model without months of development

---

## 📋 Prerequisites

### Required Services

1. **n8n** (v1.0+ recommended)
   - Cloud: [n8n.cloud](https://n8n.cloud)
   - Self-hosted: [docs.n8n.io](https://docs.n8n.io)

2. **OpenAI API** (GPT-4 or GPT-4o)
   - Get key: [platform.openai.com](https://platform.openai.com)

3. **Firecrawl API** (for web scraping)
   - Get key: [firecrawl.dev](https://firecrawl.dev)

4. **GitHub** (for repository creation)
   - OAuth App or Personal Access Token

### Optional Services

- **Apify** (alternative to Firecrawl)
- **Anthropic API** (if using Claude models)

---

## 🛠️ Installation

### Step 1: Clone This Repository

```bash
git clone https://github.com/yourusername/startup-factory-workflow.git
cd startup-factory-workflow
```

### Step 2: Import Workflow into n8n

**Option A: n8n Cloud**
1. Log in to [n8n.cloud](https://n8n.cloud)
2. Go to Workflows → Import
3. Upload `workflows/startup-factory-main.json`

**Option B: Self-Hosted n8n**
```bash
# Using n8n CLI
n8n import:workflow --input=workflows/startup-factory-main.json

# Or copy to n8n workflows directory
cp workflows/startup-factory-main.json ~/.n8n/workflows/
```

### Step 3: Configure Credentials

In n8n, add the following credentials:

#### OpenAI
- **Type**: OpenAI Account
- **API Key**: `sk-...`

#### Firecrawl
- **Type**: HTTP Request (with header auth)
- **Header Name**: `Authorization`
- **Header Value**: `Bearer YOUR_FIRECRAWL_API_KEY`

#### GitHub
- **Type**: GitHub OAuth2
- **Access Token**: `ghp_...`
- **Scopes**: `repo`, `user`

### Step 4: Set Environment Variables

In n8n settings, set:

```bash
OPENAI_API_KEY=sk-...
FIRECRAWL_API_KEY=fc-...
GITHUB_OWNER=your-github-username
GITHUB_TOKEN=ghp_...
```

---

## 🎬 Quick Start

### Example Input

```json
{
  "target_url": "https://www.leadinfo.com",
  "business_model_summary": "B2B SaaS that identifies website visitors and enriches lead data for sales teams"
}
```

### Execute Workflow

1. Open the workflow in n8n
2. Click "Execute Workflow"
3. Provide the input JSON
4. Wait 15-30 minutes

### Expected Output

```
✅ MVP READY TO DEPLOY

Brand: LeadPulse
Tagline: Turn Anonymous Traffic Into Revenue
Repository: https://github.com/yourusername/leadpulse-mvp

Completeness: 95%
Quality: 90%

Summary: This MVP successfully replicates the core functionality with distinct branding.

Next Steps:
- Set up production database
- Configure environment variables
- Deploy backend to Railway
- Deploy frontend to Vercel
```

---

## 📐 Architecture

### Workflow Stages

```
INPUT COLLECTION
   ↓
INPUT NORMALIZATION (Agent 0)
   ↓
REVERSE ENGINEERING (Agent 1)
   ↓
SYSTEM ARCHITECTURE (Agent 2)
   ↓
UI/UX DESIGN (Agent 3)
   ↓
BRANDING (Agent 4)
   ↓
BACKEND IMPLEMENTATION (Agent 5)
   ↓
FRONTEND IMPLEMENTATION (Agent 6)
   ↓
GITHUB INTEGRATION
   ↓
INTEGRATION VALIDATION (Agent 7)
   ↓
QA & TESTING (Agent 8)
   ↓
FINAL REVIEW (Agent 9)
   ↓
READY_TO_DEPLOY ✅
```

### Tech Stack (Generated Projects)

**Frontend**:
- Next.js 14 (App Router)
- React 18
- TypeScript
- Tailwind CSS
- shadcn/ui components

**Backend**:
- Node.js
- Express.js
- TypeScript
- Prisma ORM

**Database**:
- PostgreSQL 15

**Integrations**:
- NextAuth.js (authentication)
- Stripe (payments)
- SendGrid (email)

---

## 📊 Workflow Details

### 10 Specialized Agents

| Agent | Purpose | Model | Temp | Max Tokens |
|-------|---------|-------|------|------------|
| **0** | Input Normalizer | GPT-4o | 0.3 | 2000 |
| **1** | Reverse Engineering | GPT-4o | 0.2 | 4000 |
| **2** | System Architect | GPT-4o | 0.2 | 4000 |
| **3** | UI/UX Designer | GPT-4o | 0.3 | 4000 |
| **4** | Branding Specialist | GPT-4o | 0.7 | 3000 |
| **5** | Backend Engineer | GPT-4o | 0.2 | 8000 |
| **6** | Frontend Engineer | GPT-4o | 0.2 | 8000 |
| **7** | Integration Validator | GPT-4o | 0.2 | 3000 |
| **8** | QA Engineer | GPT-4o | 0.2 | 3000 |
| **9** | Final Reviewer | GPT-4o | 0.3 | 3000 |

### Data Schemas

See [`schemas/data-schemas.ts`](schemas/data-schemas.ts) for complete TypeScript interfaces.

### Retry Logic

- **Max Retries**: 3 per agent
- **Retry Conditions**: Agent returns `status: "needs_revision"`
- **Failure**: After max retries, workflow enters `FAILED` state

---

## 🔒 Security & Ethics

### What This Workflow Does

✅ Analyzes public website structure
✅ Creates functionally similar products
✅ Generates distinct branding and copy
✅ Implements security best practices

### What This Workflow Does NOT Do

❌ Copy code verbatim
❌ Steal proprietary algorithms
❌ Copy branding or trademarks
❌ Plagiarize content

### Legal Considerations

- **Inspiration vs. Copying**: This tool creates inspired-by products, not clones
- **Trademark**: Generated brand names must be checked for trademark conflicts
- **Copyright**: Generated code is original, but business logic may be similar
- **Terms of Service**: Scraping may violate some websites' ToS—use responsibly

**Recommendation**: Use this tool for learning, prototyping, and inspiration—not to directly compete with copied products.

---

## 🧪 Testing & Quality Assurance

### Built-in QA Checks

1. **Static Analysis**: Code syntax and import validation
2. **Build Validation**: Frontend and backend must compile
3. **Integration Tests**: API contract validation
4. **Security Audit**: No hardcoded secrets, proper validation
5. **Functional Coverage**: All user flows implemented

### Manual Testing Recommended

After workflow completes:
- [ ] Clone repository
- [ ] Install dependencies
- [ ] Set up database
- [ ] Run backend: `cd backend && npm run dev`
- [ ] Run frontend: `cd frontend && npm run dev`
- [ ] Test signup flow
- [ ] Test core features
- [ ] Test payment flow (if applicable)

---

## 📈 Performance & Cost

### Execution Time

| Phase | Duration |
|-------|----------|
| Analysis (Agents 0-2) | 2-5 min |
| Design (Agents 3-4) | 2-3 min |
| Implementation (Agents 5-6) | 10-15 min |
| Validation (Agents 7-9) | 2-5 min |
| **Total** | **15-30 min** |

### OpenAI API Costs (Approximate)

Assuming GPT-4o pricing:
- **Input**: ~15,000 tokens × $5/1M = $0.075
- **Output**: ~35,000 tokens × $15/1M = $0.525
- **Total per run**: ~**$0.60**

### Optimization Tips

- Use GPT-4o-mini for cheaper execution ($0.15/run)
- Use caching for repeated analyses
- Run agents in parallel where possible

---

## 🐛 Troubleshooting

### Common Issues

**Problem**: "Workflow stuck at Agent X"
**Solution**: Check OpenAI API rate limits; increase timeout in node settings

**Problem**: "GitHub repository creation failed"
**Solution**: Verify GitHub token has `repo` scope; check for naming conflicts

**Problem**: "Agent keeps retrying"
**Solution**: Review agent output in execution log; adjust prompt if needed

**Problem**: "Generated code doesn't compile"
**Solution**: Run Agent 5/6 again; check for missing dependencies

**Problem**: "Branding too similar to original"
**Solution**: Strengthen validation in Agent 4; increase temperature

---

## 🔧 Customization

### Changing the Tech Stack

Edit Agent 2's prompt to specify different technologies:

```markdown
## FIXED TECH STACK

**Frontend**: SvelteKit + TypeScript + Tailwind  # Changed from Next.js
**Backend**: FastAPI + Python                    # Changed from Node/Express
**Database**: MongoDB                            # Changed from PostgreSQL
```

### Adding More Agents

Insert new agents between existing stages:

```
Agent 6 (Frontend) → NEW: Agent 6.5 (Asset Generator) → Agent 7 (Integration)
```

### Parallel Execution

Modify connections to run agents in parallel:

```
Agent 2 → Split
          ├→ Agent 3 (UI/UX)
          └→ Agent 4 (Branding)
          → Merge → Agent 5
```

---

## 📚 Documentation

- **[Architecture](docs/ARCHITECTURE.md)**: Complete technical architecture
- **[Data Schemas](schemas/data-schemas.ts)**: TypeScript interfaces
- **[Agent Prompts](workflows/startup-factory-main.json)**: Full prompts embedded in workflow

---

## 🤝 Contributing

Contributions welcome! Areas for improvement:

- [ ] Add Anthropic Claude model support
- [ ] Implement parallel agent execution
- [ ] Add automated deployment
- [ ] Create UI for workflow configuration
- [ ] Add more tech stack options
- [ ] Improve error handling
- [ ] Add cost tracking

**Process**:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

## 📜 License

MIT License - See [LICENSE](LICENSE) file

---

## 🙏 Acknowledgments

- **n8n** for the workflow automation platform
- **OpenAI** for GPT-4 models
- **Firecrawl** for web scraping infrastructure
- **Vercel** for Next.js and deployment platform

---

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/startup-factory-workflow/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/startup-factory-workflow/discussions)
- **Email**: support@example.com

---

## 🗺️ Roadmap

### v1.1 (Planned)
- [ ] Multi-model support (Claude, Gemini)
- [ ] Parallel agent execution
- [ ] Real-time progress updates via webhook

### v1.2 (Planned)
- [ ] Automated CI/CD integration
- [ ] Visual workflow builder UI
- [ ] Cost optimization features

### v2.0 (Future)
- [ ] Multi-page application support
- [ ] Mobile app generation
- [ ] E2E test generation

---

## ⚠️ Disclaimer

This tool is for educational and prototyping purposes. Always respect:
- Intellectual property rights
- Terms of service
- Trademark laws
- Copyright laws

Use responsibly. The authors are not responsible for misuse.

---

**Built with ❤️ using n8n and AI**

🌟 If you find this useful, please star the repository!
