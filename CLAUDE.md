# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Expo Next.js Monorepo Starter built with Turborepo. Currently contains the standard Turborepo template with Next.js - Expo integration is planned but not yet implemented.

**Tech Stack:**

- Turborepo v2.5.5 monorepo with npm workspaces
- Next.js 15.4.2 with React 19.0.0 and App Router
- TypeScript 5.8.x (100% TypeScript codebase)
- ESLint v9 with zero warnings policy
- Prettier for code formatting
- Node.js >=18 required

## Development Commands

**Root commands (run from project root):**

- `npm run dev` - Start all development servers (uses Turbopack)
- `npm run build` - Build all apps and packages
- `npm run lint` - Run ESLint across all packages (--max-warnings 0)
- `npm run format` - Format code with Prettier
- `npm run check-types` - TypeScript type checking across monorepo

**Filtered commands for specific packages:**

- `turbo dev --filter=web` - Run only web app development
- `turbo build --filter=@repo/ui` - Build only UI package

## Project Structure

```
apps/
  web/              # Next.js application (port 3000)
packages/
  ui/               # Shared React component library (@repo/ui)
  eslint-config/    # Shared ESLint configurations (@repo/eslint-config)
  typescript-config/ # Shared TypeScript configurations (@repo/typescript-config)
```

## Code Conventions

**TypeScript:**

- Strict mode with `noUncheckedIndexedAccess: true`
- ES2022 target with NodeNext module resolution
- All packages use `"type": "module"` (ESM)

**Code Style:**

- Components: PascalCase (Button.tsx, Card.tsx)
- Files: kebab-case for non-components
- Zero warnings ESLint policy enforced
- Prettier formatting for .ts, .tsx, .md files
- Use `"use client"` directive for client components

**Package Organization:**

- Internal packages use `@repo/` prefix
- Clean imports via package.json exports field
- Shared configurations in dedicated packages

## Task Completion Workflow

After making changes, always run in this order:

1. `npm run format` - Format code
2. `npm run check-types` - Verify TypeScript
3. `npm run lint` - Check code quality (must pass --max-warnings 0)
4. `npm run build` - Verify build success

## Git Workflow

**Commit Regularly:**

- Commit changes after completing logical units of work
- Commit after all task completion workflow checks pass
- Don't let changes accumulate - frequent small commits are better than large ones

**Use Conventional Commits:**
Follow the conventional commit format: `type(scope): description`

**Common types:**

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, no logic change)
- `refactor:` - Code refactoring without feature changes
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks, dependency updates

**Examples:**

- `feat(ui): add Button component with variants`
- `fix(web): resolve hydration error in layout`
- `docs: update README with development setup`
- `refactor(ui): extract common props interface`
- `chore: update dependencies to latest versions`

## Development Notes

- Web app runs on port 3000 with Turbopack in development
- All packages build TypeScript declarations with source maps
- Use `turbo generate:component` in packages/ui for new components
- Monorepo orchestration handles cross-package dependencies automatically
