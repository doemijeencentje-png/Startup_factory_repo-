# Environment Setup Guide

Complete guide to setting up all required services and credentials for the Startup Factory workflow.

---

## 🎯 Overview

You'll need accounts and API keys for:
1. **n8n** - Workflow orchestration platform
2. **OpenAI** - AI model provider (GPT-4)
3. **Firecrawl** - Web scraping service
4. **GitHub** - Repository hosting

**Total setup time**: ~30 minutes
**Estimated monthly cost**: $20-100 (depending on usage)

---

## 1️⃣ n8n Setup

### Option A: n8n Cloud (Recommended for Beginners)

1. Visit [n8n.cloud](https://n8n.cloud)
2. Click "Start Free"
3. Create account (email + password or GitHub SSO)
4. Choose a plan:
   - **Starter**: Free (5 workflows, 2,500 executions/month)
   - **Pro**: $20/month (unlimited workflows, 10,000 executions/month)
5. Complete onboarding

### Option B: Self-Hosted n8n

**Prerequisites**: Docker or Node.js

**Docker (Recommended)**:
```bash
# Pull n8n image
docker pull n8nio/n8n

# Run n8n
docker run -it --rm \
  --name n8n \
  -p 5678:5678 \
  -v ~/.n8n:/home/node/.n8n \
  n8nio/n8n
```

Access at `http://localhost:5678`

**npm**:
```bash
# Install globally
npm install n8n -g

# Run n8n
n8n start
```

**Environment Variables** (self-hosted):
```bash
export N8N_BASIC_AUTH_ACTIVE=true
export N8N_BASIC_AUTH_USER=admin
export N8N_BASIC_AUTH_PASSWORD=your-secure-password
export N8N_HOST=0.0.0.0
export N8N_PORT=5678
export N8N_PROTOCOL=https
export WEBHOOK_URL=https://your-domain.com/
```

---

## 2️⃣ OpenAI API Setup

### Create OpenAI Account

1. Visit [platform.openai.com](https://platform.openai.com)
2. Click "Sign Up"
3. Verify email
4. Add payment method (Settings → Billing)

### Generate API Key

1. Navigate to [API Keys](https://platform.openai.com/api-keys)
2. Click "+ Create new secret key"
3. Name: `Startup Factory n8n`
4. Permissions: `All` (default)
5. Click "Create secret key"
6. **Copy the key immediately** (starts with `sk-proj-...`)
7. Store securely (you won't see it again)

### Set Usage Limits (Recommended)

1. Go to [Usage limits](https://platform.openai.com/account/limits)
2. Set soft limit: $10/month
3. Set hard limit: $20/month
4. Add email notification

### Pricing

**GPT-4o** (recommended):
- Input: $5 per 1M tokens
- Output: $15 per 1M tokens
- **Per workflow run**: ~$0.60

**GPT-4o-mini** (cheaper alternative):
- Input: $0.15 per 1M tokens
- Output: $0.60 per 1M tokens
- **Per workflow run**: ~$0.10

### Test Your Key

```bash
curl https://api.openai.com/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "Say hello"}],
    "max_tokens": 10
  }'
```

Expected response:
```json
{
  "id": "chatcmpl-...",
  "object": "chat.completion",
  "choices": [{"message": {"content": "Hello! How can I..."}}]
}
```

---

## 3️⃣ Firecrawl API Setup

### Create Firecrawl Account

1. Visit [firecrawl.dev](https://firecrawl.dev)
2. Click "Get Started"
3. Sign up with email or GitHub
4. Verify email

### Get API Key

1. Navigate to [Dashboard](https://firecrawl.dev/app)
2. Go to "API Keys"
3. Copy your API key (starts with `fc-...`)

### Alternative: Apify

If Firecrawl doesn't work for your region:

1. Visit [apify.com](https://apify.com)
2. Sign up
3. Get API token from [Settings](https://console.apify.com/account/integrations)
4. Use Apify Website Content Crawler actor

**Update workflow**: Replace Firecrawl HTTP Request node with Apify node

### Pricing

**Firecrawl**:
- Free: 500 credits
- Starter: $20/month (3,000 credits)
- 1 credit = 1 page scrape

**Apify**:
- Free: $5 credit
- Personal: $49/month

### Test Your Key

```bash
curl -X POST https://api.firecrawl.dev/v1/scrape \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer YOUR_FIRECRAWL_KEY' \
  -d '{
    "url": "https://example.com",
    "formats": ["markdown"]
  }'
```

---

## 4️⃣ GitHub Setup

### Create Personal Access Token

1. Go to [GitHub Settings](https://github.com/settings/tokens)
2. Click "Generate new token" → "Generate new token (classic)"
3. Name: `n8n Startup Factory`
4. Expiration: 90 days (or longer)
5. Select scopes:
   - ✅ `repo` (Full control of private repositories)
   - ✅ `user:email` (Access user email)
6. Click "Generate token"
7. **Copy token immediately** (starts with `ghp_...`)

### Alternative: GitHub OAuth App

For production use, create OAuth app:

1. Go to [Developer Settings](https://github.com/settings/developers)
2. Click "New OAuth App"
3. Application name: `Startup Factory`
4. Homepage URL: `https://your-n8n-instance.com`
5. Authorization callback URL: `https://your-n8n-instance.com/rest/oauth2-credential/callback`
6. Click "Register application"
7. Copy Client ID
8. Click "Generate new client secret"
9. Copy Client Secret

### Test Your Token

```bash
curl -H "Authorization: token YOUR_GITHUB_TOKEN" \
  https://api.github.com/user
```

Expected response:
```json
{
  "login": "yourusername",
  "id": 12345,
  "name": "Your Name"
}
```

---

## 5️⃣ Configure n8n Credentials

### Add OpenAI Credential

1. In n8n, go to **Credentials** (left sidebar)
2. Click **"+ Add Credential"**
3. Search for **"OpenAI"**
4. Select **"OpenAI Account"**
5. Fill in:
   - **API Key**: `sk-proj-...` (from step 2)
6. Click **"Save"**
7. Name it: `OpenAI - Startup Factory`

### Add Firecrawl Credential

Since Firecrawl doesn't have native n8n credential:

1. Go to **Credentials**
2. Click **"+ Add Credential"**
3. Search for **"HTTP Request"** → **"Header Auth"**
4. Fill in:
   - **Name**: `Authorization`
   - **Value**: `Bearer YOUR_FIRECRAWL_KEY`
5. Click **"Save"**
6. Name it: `Firecrawl API`

### Add GitHub Credential

**Option A: Personal Access Token**

1. Go to **Credentials**
2. Click **"+ Add Credential"**
3. Search for **"GitHub"**
4. Select **"GitHub OAuth2 API"**
5. Fill in:
   - **Access Token**: `ghp_...` (from step 4)
6. Click **"Save"**
7. Name it: `GitHub - Startup Factory`

**Option B: OAuth2 (Production)**

1. Go to **Credentials**
2. Click **"+ Add Credential"**
3. Select **"GitHub OAuth2 API"**
4. Choose **"OAuth2"**
5. Fill in:
   - **Client ID**: (from GitHub OAuth app)
   - **Client Secret**: (from GitHub OAuth app)
6. Click **"Connect my account"**
7. Authorize on GitHub
8. Click **"Save"**

---

## 6️⃣ Set Environment Variables

### n8n Cloud

1. Go to **Settings** → **Environment Variables**
2. Add:
   ```
   GITHUB_OWNER = your-github-username
   ```

### Self-Hosted n8n

Create `.env` file:

```bash
# n8n Configuration
N8N_ENCRYPTION_KEY=generate-random-32-char-string

# API Keys (optional, can use credentials instead)
OPENAI_API_KEY=sk-proj-...
FIRECRAWL_API_KEY=fc-...
GITHUB_TOKEN=ghp_...

# Workflow Variables
GITHUB_OWNER=your-github-username
```

Generate encryption key:
```bash
openssl rand -hex 16
```

---

## 7️⃣ Import Workflow

### Method 1: UI Import

1. In n8n, click **Workflows** (left sidebar)
2. Click **"Import from File"** (top right)
3. Select `workflows/startup-factory-main.json`
4. Click **"Import"**

### Method 2: CLI Import

```bash
n8n import:workflow --input=workflows/startup-factory-main.json
```

### Method 3: Copy-Paste

1. Click **Workflows** → **"+ Add Workflow"**
2. Click **Settings** (gear icon) → **"Import from JSON"**
3. Paste contents of `startup-factory-main.json`
4. Click **"Import"**

---

## 8️⃣ Configure Workflow Nodes

After importing, connect credentials to nodes:

### OpenAI Nodes (Agents 0-9)

For each agent node:
1. Click on node (e.g., "AGENT 0: Input Normalizer")
2. In **Credential to connect with**: Select `OpenAI - Startup Factory`
3. Verify **Model** is set to `gpt-4o`
4. Click **Save**

### Firecrawl Node

1. Click **"Firecrawl: Scrape Target Website"** node
2. In **Credential for 'Header Auth'**: Select `Firecrawl API`
3. Click **Save**

### GitHub Nodes

For both GitHub nodes:
1. Click node
2. In **Credential to connect with**: Select `GitHub - Startup Factory`
3. Click **Save**

---

## 9️⃣ Test Setup

### Test 1: Verify Credentials

1. Click on any OpenAI agent node
2. Click **"Execute Node"**
3. Provide test input
4. Should see successful execution

### Test 2: Run Workflow with Simple Input

```json
{
  "target_url": "https://example.com",
  "business_model_summary": "A simple test website"
}
```

1. Click **"Execute Workflow"**
2. Should progress through first few agents
3. May fail at implementation (expected for simple site)

### Test 3: Check GitHub Integration

1. Run workflow to completion
2. Check GitHub account for new repository
3. Verify files were committed

---

## 🔧 Troubleshooting

### Issue: "OpenAI API key is invalid"

**Solution**:
1. Verify key starts with `sk-proj-` or `sk-`
2. Check key hasn't expired
3. Regenerate key if needed
4. Update credential in n8n

### Issue: "Firecrawl request failed"

**Solution**:
1. Check Firecrawl credits remaining
2. Verify API key is correct
3. Try alternative URL
4. Switch to Apify if Firecrawl unavailable

### Issue: "GitHub authentication failed"

**Solution**:
1. Verify token has `repo` scope
2. Check token hasn't expired
3. Regenerate token if needed
4. Update credential in n8n

### Issue: "Rate limit exceeded"

**Solution**:
1. Wait for rate limit reset
2. Check API usage dashboard
3. Upgrade plan if needed
4. Add delay nodes between API calls

### Issue: "Workflow execution timeout"

**Solution**:
1. In n8n Cloud: Upgrade plan
2. In self-hosted: Increase timeout:
   ```bash
   export EXECUTIONS_TIMEOUT=3600
   export EXECUTIONS_TIMEOUT_MAX=7200
   ```

---

## 💰 Cost Summary

### One-Time Setup
- **All services**: $0 (free tiers)

### Per Workflow Execution
- **OpenAI API**: $0.60 (GPT-4o) or $0.10 (GPT-4o-mini)
- **Firecrawl**: $0.02-0.10 (depending on pages scraped)
- **Total**: ~$0.70 per run

### Monthly (Active Use, ~10 runs/month)
- **n8n Cloud**: $0-20
- **OpenAI API**: $6-10
- **Firecrawl**: $5-20
- **GitHub**: $0 (public repos)
- **Total**: ~$11-50/month

### Monthly (Production Use, ~100 runs/month)
- **n8n Cloud**: $20-50
- **OpenAI API**: $60-100
- **Firecrawl**: $20-50
- **GitHub**: $0-4
- **Total**: ~$100-200/month

---

## 🔒 Security Best Practices

### 1. Secure Your API Keys

- ✅ Never commit API keys to Git
- ✅ Use environment variables
- ✅ Rotate keys every 90 days
- ✅ Use separate keys for dev/prod
- ✅ Set usage limits

### 2. n8n Security

- ✅ Enable basic auth (self-hosted)
- ✅ Use HTTPS only
- ✅ Restrict workflow execution
- ✅ Enable 2FA on n8n account

### 3. GitHub Security

- ✅ Use fine-grained tokens (beta)
- ✅ Limit token scope to specific repos
- ✅ Set token expiration
- ✅ Review GitHub App permissions regularly

### 4. OpenAI Security

- ✅ Set spending limits
- ✅ Monitor usage daily
- ✅ Use project-specific keys
- ✅ Enable email alerts

---

## ✅ Setup Checklist

Before running the workflow, ensure:

- [ ] n8n instance running
- [ ] OpenAI API key valid and funded
- [ ] Firecrawl API key valid and has credits
- [ ] GitHub token valid with `repo` scope
- [ ] All credentials added to n8n
- [ ] Workflow imported successfully
- [ ] All nodes connected to credentials
- [ ] `GITHUB_OWNER` environment variable set
- [ ] Test execution successful

---

## 🎉 Next Steps

Once setup is complete:

1. ✅ Review [ARCHITECTURE.md](ARCHITECTURE.md) to understand workflow
2. ✅ Follow [QUICK-START-LEADINFO.md](QUICK-START-LEADINFO.md) for first run
3. ✅ Customize for your specific needs
4. ✅ Set up monitoring and alerts

---

## 📞 Support

If you encounter issues:

- 📧 Email: support@example.com
- 💬 GitHub Discussions: [Link]
- 📖 n8n Docs: [docs.n8n.io](https://docs.n8n.io)
- 📖 OpenAI Docs: [platform.openai.com/docs](https://platform.openai.com/docs)

---

**Your environment is now ready for the Startup Factory workflow!** 🚀
