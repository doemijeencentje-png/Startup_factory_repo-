# CLAUDE.md - AI Assistant Guide for Startup Factory Repository

**Last Updated:** 2026-01-24
**Repository:** Startup_factory_repo-
**Purpose:** A comprehensive guide for AI assistants working with this startup factory codebase

---

## Table of Contents

1. [Repository Overview](#repository-overview)
2. [Codebase Structure](#codebase-structure)
3. [Development Workflows](#development-workflows)
4. [Key Conventions](#key-conventions)
5. [AI Assistant Guidelines](#ai-assistant-guidelines)
6. [Technology Stack](#technology-stack)
7. [Common Tasks](#common-tasks)
8. [Troubleshooting](#troubleshooting)

---

## Repository Overview

### Purpose
This repository serves as a **Startup Factory** - a comprehensive framework for rapidly prototyping, developing, and launching startup projects. It provides:

- Reusable templates and boilerplates
- Common infrastructure configurations
- Shared libraries and utilities
- Development tools and workflows
- Documentation and best practices

### Repository Status
- **Current State:** Initial setup phase
- **Primary Branch:** `main` (to be established)
- **Feature Branches:** Use `claude/` prefix for AI-assisted development

---

## Codebase Structure

### Recommended Directory Layout

```
Startup_factory_repo-/
├── docs/                      # Documentation
│   ├── architecture/          # Architecture diagrams and decisions
│   ├── guides/               # Developer guides
│   └── api/                  # API documentation
├── templates/                 # Project templates
│   ├── web-app/              # Web application template
│   ├── api-service/          # API service template
│   ├── mobile-app/           # Mobile app template
│   └── landing-page/         # Landing page template
├── shared/                    # Shared code and utilities
│   ├── components/           # Reusable UI components
│   ├── utils/                # Utility functions
│   ├── configs/              # Configuration files
│   └── types/                # TypeScript type definitions
├── infrastructure/            # Infrastructure as Code
│   ├── terraform/            # Terraform configurations
│   ├── kubernetes/           # K8s manifests
│   └── docker/               # Docker configurations
├── tools/                     # Development tools
│   ├── scripts/              # Automation scripts
│   ├── generators/           # Code generators
│   └── cli/                  # CLI tools
├── examples/                  # Example implementations
├── tests/                     # Test suites
│   ├── unit/                 # Unit tests
│   ├── integration/          # Integration tests
│   └── e2e/                  # End-to-end tests
├── .github/                   # GitHub configurations
│   ├── workflows/            # CI/CD workflows
│   └── templates/            # Issue/PR templates
├── CLAUDE.md                  # This file
├── README.md                  # Project README
├── CONTRIBUTING.md            # Contribution guidelines
└── LICENSE                    # License information
```

### File Naming Conventions

- **Components:** PascalCase (e.g., `UserProfile.tsx`, `AuthButton.tsx`)
- **Utilities:** camelCase (e.g., `formatDate.ts`, `apiClient.ts`)
- **Constants:** UPPER_SNAKE_CASE (e.g., `API_ENDPOINTS.ts`)
- **Configuration:** kebab-case (e.g., `webpack.config.js`, `tsconfig.json`)
- **Tests:** Match source file with `.test` or `.spec` suffix (e.g., `UserProfile.test.tsx`)

---

## Development Workflows

### Branch Strategy

1. **Main Branch:** `main` - Production-ready code
2. **Feature Branches:** `claude/[description]-[session-id]` for AI-assisted work
3. **Development Branch:** `develop` - Integration branch for features
4. **Release Branches:** `release/v[version]` - Release preparation

### Git Commit Guidelines

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks
- `perf`: Performance improvements
- `ci`: CI/CD changes

**Examples:**
```
feat(templates): add Next.js web app template
fix(utils): correct date formatting in timezone conversion
docs(api): update authentication endpoint documentation
```

### Pull Request Process

1. **Create Feature Branch:** Branch from `main` or `develop`
2. **Implement Changes:** Follow coding conventions
3. **Write Tests:** Ensure adequate test coverage
4. **Update Documentation:** Keep docs in sync with code
5. **Submit PR:** Use PR template, reference issues
6. **Code Review:** Address feedback promptly
7. **Merge:** Squash and merge to keep history clean

---

## Key Conventions

### Code Style

#### TypeScript/JavaScript
- Use **TypeScript** for all new code
- Enable strict mode in `tsconfig.json`
- Prefer `const` over `let`, avoid `var`
- Use functional programming patterns where appropriate
- Document complex logic with JSDoc comments

```typescript
/**
 * Formats a date string according to the specified locale
 * @param date - The date to format
 * @param locale - The locale string (default: 'en-US')
 * @returns Formatted date string
 */
export const formatDate = (date: Date, locale: string = 'en-US'): string => {
  return new Intl.DateTimeFormat(locale).format(date);
};
```

#### Python
- Follow PEP 8 style guide
- Use type hints for function signatures
- Document modules, classes, and functions with docstrings
- Use `black` for code formatting
- Use `pylint` or `ruff` for linting

#### React/Frontend
- Use functional components with hooks
- Implement proper error boundaries
- Optimize re-renders with `useMemo` and `useCallback`
- Keep components small and focused (single responsibility)
- Co-locate tests with components

### Testing Standards

- **Unit Tests:** Test individual functions and components
- **Integration Tests:** Test interactions between modules
- **E2E Tests:** Test complete user workflows
- **Minimum Coverage:** Aim for 80% code coverage
- **Test Files:** Place tests adjacent to source files or in `tests/` directory

### Security Best Practices

1. **Never commit secrets:** Use environment variables
2. **Validate inputs:** Sanitize all user inputs
3. **Use HTTPS:** Encrypt data in transit
4. **Implement CORS:** Configure proper CORS policies
5. **Rate limiting:** Protect APIs from abuse
6. **Dependencies:** Regularly update and audit dependencies
7. **Authentication:** Use industry-standard auth (OAuth, JWT)

### Documentation Requirements

- **README.md:** Project overview, setup instructions, usage
- **API Documentation:** OpenAPI/Swagger specs for all APIs
- **Code Comments:** Explain "why" not "what"
- **Architecture Decisions:** Document in `docs/architecture/`
- **Changelog:** Maintain `CHANGELOG.md` for version history

---

## AI Assistant Guidelines

### When Working on This Repository

#### 1. Always Read Before Writing
- **NEVER** modify files without reading them first
- Understand existing patterns before suggesting changes
- Check for similar implementations in the codebase

#### 2. Follow Existing Patterns
- Match the coding style of surrounding code
- Use established naming conventions
- Follow the project's architectural patterns

#### 3. Maintain Quality Standards
- Write tests for new functionality
- Update documentation alongside code changes
- Run linters and formatters before committing
- Verify builds pass before creating PRs

#### 4. Be Security-Conscious
- Never introduce SQL injection vulnerabilities
- Sanitize user inputs
- Avoid XSS vulnerabilities
- Don't expose sensitive data in logs or errors
- Use parameterized queries for databases

#### 5. Keep It Simple
- **Avoid over-engineering:** Only add complexity when necessary
- **YAGNI principle:** You Aren't Gonna Need It
- **Don't add unnecessary abstractions:** Three similar lines are better than premature abstraction
- **No speculative features:** Only implement what's requested

#### 6. Communication
- Explain changes clearly and concisely
- Reference file paths with line numbers: `path/to/file.ts:123`
- Provide context for significant decisions
- Ask clarifying questions when requirements are unclear

#### 7. Task Management
- Use TodoWrite tool for multi-step tasks
- Mark todos as completed immediately after finishing
- Keep only one todo in_progress at a time
- Remove completed or irrelevant todos

### Common AI Assistant Mistakes to Avoid

❌ **Don't:**
- Add features not requested by the user
- Refactor code unnecessarily
- Add extensive error handling for impossible scenarios
- Create abstractions for single-use code
- Add comments that just restate the code
- Use backwards-compatibility hacks for unused code
- Commit secrets or sensitive data

✅ **Do:**
- Make minimal, focused changes
- Delete unused code completely
- Trust internal code and framework guarantees
- Validate only at system boundaries
- Write self-documenting code
- Ask when requirements are unclear

### Tool Usage Best Practices

1. **Read Tool:** Use for reading specific files
2. **Glob Tool:** Use for finding files by pattern
3. **Grep Tool:** Use for searching code content
4. **Edit Tool:** Use for targeted file modifications
5. **Write Tool:** Only for new files (prefer Edit for existing files)
6. **Bash Tool:** For git operations, testing, building
7. **Task Tool:** For complex multi-step operations or codebase exploration

### Git Operations for AI Assistants

#### Creating Commits
```bash
# Stage changes
git add <files>

# Create commit with conventional commit message
git commit -m "$(cat <<'EOF'
feat(scope): add new feature

Detailed description of changes and why they were made.
EOF
)"

# Verify commit
git status
```

#### Creating Pull Requests
```bash
# Ensure on correct branch
git checkout claude/feature-name-session-id

# Push to remote
git push -u origin claude/feature-name-session-id

# Create PR using GitHub CLI
gh pr create --title "feat: feature description" --body "$(cat <<'EOF'
## Summary
- Brief summary of changes
- Key implementation details

## Test Plan
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed
EOF
)"
```

---

## Technology Stack

### Current/Recommended Technologies

#### Frontend
- **Framework:** React, Next.js, or Vue.js
- **Language:** TypeScript
- **Styling:** Tailwind CSS, CSS Modules, or Styled Components
- **State Management:** React Context, Zustand, or Redux Toolkit
- **Testing:** Jest, React Testing Library, Playwright

#### Backend
- **Runtime:** Node.js, Python (FastAPI), or Go
- **Framework:** Express.js, NestJS, FastAPI, or Gin
- **Database:** PostgreSQL, MongoDB, or Redis
- **ORM:** Prisma, TypeORM, or SQLAlchemy
- **Testing:** Jest, pytest, or Go testing

#### Infrastructure
- **Containerization:** Docker
- **Orchestration:** Kubernetes or Docker Compose
- **IaC:** Terraform or Pulumi
- **CI/CD:** GitHub Actions
- **Monitoring:** Prometheus, Grafana, Sentry

#### Development Tools
- **Package Manager:** npm, yarn, or pnpm
- **Linting:** ESLint, Prettier, Pylint
- **Version Control:** Git
- **Code Review:** GitHub Pull Requests

---

## Common Tasks

### Setting Up a New Project Template

```bash
# Create template directory
mkdir -p templates/my-template

# Initialize with package.json or requirements.txt
cd templates/my-template
npm init -y  # or pip init, etc.

# Add template files
# Update README with usage instructions
```

### Adding a Shared Component

```typescript
// shared/components/Button.tsx
import React from 'react';

export interface ButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = 'primary',
  disabled = false,
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant}`}
    >
      {label}
    </button>
  );
};
```

### Running Tests

```bash
# Run all tests
npm test

# Run specific test file
npm test -- path/to/test.test.ts

# Run with coverage
npm test -- --coverage

# Run in watch mode
npm test -- --watch
```

### Building and Deploying

```bash
# Build for production
npm run build

# Run production build locally
npm run start

# Deploy (specific to infrastructure)
./tools/scripts/deploy.sh [environment]
```

---

## Troubleshooting

### Common Issues

#### Issue: Tests Failing
**Solution:**
1. Check test output for specific failures
2. Ensure dependencies are installed: `npm install`
3. Verify environment variables are set
4. Clear cache: `npm run clean` or `rm -rf node_modules`

#### Issue: Build Errors
**Solution:**
1. Check TypeScript errors: `npx tsc --noEmit`
2. Verify all imports are correct
3. Check for circular dependencies
4. Ensure all environment variables are defined

#### Issue: Git Push Failures
**Solution:**
1. Verify branch name starts with `claude/` and has session ID
2. Check network connectivity
3. Retry with exponential backoff (2s, 4s, 8s, 16s)
4. Verify remote repository URL is correct

#### Issue: Dependency Conflicts
**Solution:**
1. Check `package.json` for version conflicts
2. Update dependencies: `npm update`
3. Clear lock file and reinstall: `rm package-lock.json && npm install`
4. Use `npm ls [package]` to identify dependency tree issues

---

## Contributing

### For Human Developers

1. Read this CLAUDE.md thoroughly
2. Follow the conventions and workflows outlined
3. Ask questions if anything is unclear
4. Submit PRs with clear descriptions and test coverage

### For AI Assistants

1. **Always read files before modifying them**
2. **Follow existing patterns in the codebase**
3. **Make minimal, focused changes**
4. **Write tests for new functionality**
5. **Update documentation alongside code**
6. **Use TodoWrite for tracking multi-step tasks**
7. **Commit with conventional commit messages**
8. **Push to branches with `claude/` prefix**

---

## Version History

### v1.0.0 - 2026-01-24
- Initial CLAUDE.md created
- Established repository structure
- Defined development workflows
- Set coding conventions
- Created AI assistant guidelines

---

## Additional Resources

- [Conventional Commits](https://www.conventionalcommits.org/)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [React Best Practices](https://react.dev/learn)
- [Testing Best Practices](https://testing-library.com/docs/)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)

---

## Contact and Support

For questions or issues:
1. Check existing documentation in `docs/`
2. Search GitHub issues
3. Create a new issue with detailed description
4. Tag relevant team members for review

---

**Remember:** This is a living document. Keep it updated as the codebase evolves!
