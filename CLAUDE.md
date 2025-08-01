# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is an Expo Next.js Monorepo Starter built with Turborepo featuring full React Native and web integration with Storybook support.

**Tech Stack:**

- Turborepo v2.5.5 monorepo with npm workspaces
- Next.js 15.4.2 with React 19.0.0 and App Router
- Expo ~53.0.20 with Expo Router for React Native apps
- React Native 0.79.5 with react-native-web for cross-platform development
- Storybook 9.0.18 for component development (web + mobile)
- TypeScript 5.8.x (100% TypeScript codebase)
- ESLint v9 with zero warnings policy
- Prettier for code formatting
- Jest + Testing Library for testing
- Husky + lint-staged for pre-commit hooks
- Node.js >=18 required

## Development Commands

**Root commands (run from project root):**

- `npm run dev` - Start all development servers (Next.js web app + mobile)
- `npm run build` - Build all apps and packages
- `npm run lint` - Run ESLint across all packages (--max-warnings 0)
- `npm run format` - Format code with Prettier
- `npm run check-types` - TypeScript type checking across monorepo
- `npm run test` - Run all tests across packages

**Test-specific commands (from individual app/package directories):**

- `npm run test:watch` - Run tests in watch mode (web app and mobile app)
- `npm run test:coverage` - Run tests with coverage report (web app only)
- `npm run test:watchAll` - Run tests in watch all mode (mobile app only)

**Filtered commands for specific apps:**

- `turbo dev --filter=web` - Run only Next.js web app (port 3000)
- `turbo dev --filter=mobile` - Run only mobile app via Expo
- `turbo dev --filter=mobile-storybook` - Run mobile Storybook
- `turbo dev --filter=web-storybook` - Run web Storybook

**Mobile-specific commands (from apps/mobile or storybook/mobile):**

- `npm run android` - Open Android app
- `npm run ios` - Open iOS app  
- `npm run web` - Open mobile app in web browser
- `npm run storybook-generate` - Generate Storybook stories (mobile storybook only)

**EAS Build commands (from apps/mobile):**

- `npm run build:configure` - Configure EAS Build (creates eas.json)
- `npm run build:dev` - Development builds for all platforms
- `npm run build:dev:ios:simulator` - Development build for iOS Simulator
- `npm run build:preview` - Preview builds for internal testing (APK/Ad Hoc)
- `npm run build:production` - Production builds for app stores (AAB/App Store)
- `npm run build:local` - Local development builds (requires Xcode/Android Studio)
- `npm run submit:production` - Submit production builds to app stores

## Project Structure

```
apps/
  mobile/           # Expo React Native app with Expo Router
  web/              # Next.js application (port 3000)
packages/
  babel-config/     # Shared Babel configurations (@repo/babel-config)
  eslint-config/    # Shared ESLint configurations (@repo/eslint-config)
  jest-config/      # Shared Jest configurations (@repo/jest-config)
  metro-config/     # Shared Metro bundler config for monorepo (@repo/metro-config)  
  prettier-config/  # Shared Prettier configuration (@repo/prettier-config)
  typescript-config/ # Shared TypeScript configurations (@repo/typescript-config)
storybook/
  mobile/           # React Native Storybook app (mobile-storybook)
  web/              # Web Storybook (web-storybook)
ui/
  mobile/           # Mobile React Native component library (@repo/mobile)
  web/              # Web React component library (@repo/web)
```

## Architecture Overview

### Monorepo Metro Configuration
- **@repo/metro-config** provides shared Metro bundler configuration
- Handles monorepo module resolution and React Native web compatibility
- Automatically resolves React Native internal modules for web builds
- Used by both mobile app and mobile storybook

### Cross-Platform Component Development  
- **ui/mobile/** - React Native components with Storybook stories
- **ui/web/** - Web React components with Storybook stories
- Components support platform-specific extensions (.web.ts, .ios.ts, .android.ts)
- Shared component patterns between platforms where possible

### Bundle Identifiers & App Configuration
- **Mobile App**: `com.yourcompany.mobile` (scheme: `mobile://`)
- **Mobile Storybook**: `com.yourcompany.mobile.storybook` (scheme: `mobile-storybook://`)
- Each app has unique bundle identifiers to prevent installation conflicts

### Shared Configuration Strategy
All configuration packages follow `@repo/` naming convention:
- Babel configs for Expo and Expo+Storybook environments  
- ESLint configs for Next.js, Expo, and component libraries
- Jest configs for web and Expo testing environments
- TypeScript configs for different build targets (Next.js, Expo, libraries)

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

## Command Reliability & Timeout Protection

**Timeout Safeguards:**

All long-running commands have timeout protection to prevent hanging processes:

- **Setup script** (`npm run setup`): 
  - `npm install`: 120 seconds (2 minutes)
  - `lint` and `check-types`: 30 seconds each
  - Provides clear timeout warnings with next steps

- **Dev commands**: All dev servers properly start and can be terminated
  - `npm run dev` - Starts all development servers concurrently
  - `turbo dev --filter=<app>` - Starts specific app development server
  - All dev commands are marked as persistent in turbo.json

**Command Categories:**

- **Build commands**: All complete successfully with proper error handling
- **Lint/format commands**: Execute with zero warnings policy, complete within 30s
- **Test commands**: All test suites pass across the monorepo  
- **Setup command**: Interactive setup with timeout protection and validation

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

## Mobile Development Notes

**Expo Configuration:**
- Expo SDK ~53.0.20 with Expo Router for file-based routing
- Metro bundler configured for monorepo with React Native web compatibility
- Platform-specific bundle identifiers prevent app installation conflicts
- Both mobile apps support iOS, Android, and web platforms

**EAS Build Configuration:**
- **Development Profile**: Uses `expo-dev-client` for hot reload and debugging
- **Development-Simulator Profile**: Dedicated iOS Simulator builds
- **Preview Profile**: Internal distribution for testing (APK for Android, Ad Hoc for iOS)
- **Production Profile**: Store-ready builds with auto-increment versioning (AAB/App Store)
- **Local Builds**: Use `--local` flag for cost-effective local builds (requires Xcode/Android Studio)

**GitHub Integration (Native Expo GitHub App):**
- **Automatic Builds**: Push to main branch triggers builds automatically
- **Build Triggers**: Configure in EAS Dashboard for specific branches/PRs
- **No Tokens Required**: Uses direct GitHub account linking via Expo Dashboard
- **GitHub Checks**: Builds appear natively in GitHub's checks section

**Setup Requirements:**
- **Initial Setup**: Run `eas build:configure` to create project on expo.dev
- **One-time Build**: Complete successful local build per platform first
- **GitHub Linking**: Connect GitHub account at expo.dev/settings
- **App Installation**: Install Expo GitHub App on your repository
- **Repository Connection**: Link repository in EAS Dashboard project settings
- **Build Triggers**: Configure automatic builds for desired branches

**Build Requirements:**
- **Cloud Builds**: Expo account with EAS Build access
- **Local iOS Builds**: macOS with Xcode, Apple Developer Program for store builds
- **Local Android Builds**: Android Studio with SDK, auto-generated keystore

**Storybook Integration:**
- Mobile Storybook runs as separate Expo app with unique bundle ID
- Use `npm run storybook-generate` to update story imports
- Stories are automatically discovered from `ui/mobile/src/**/*.stories.*`
- On-device controls, actions, and notes addons available

**Cross-Platform Considerations:**
- React Native components work on web via react-native-web
- Use platform-specific file extensions when needed (.web.ts, .native.ts)
- Metro resolver handles React Native internal module compatibility for web builds
- Shared component libraries maintain consistent APIs across platforms

## Development Workflow

**Pre-commit Hooks:**
- Husky runs lint-staged on commit
- Automatically formats code with Prettier
- Runs ESLint with --max-warnings 0 policy
- All checks must pass before commit

**File Creation Policy:**
- ALWAYS prefer editing existing files over creating new ones
- NEVER create files unless absolutely necessary for the goal
- NEVER proactively create documentation files (*.md) or README files
- Only create documentation files if explicitly requested

**Monorepo Benefits:**
- Shared configurations prevent drift between apps
- Cross-package dependencies handled automatically
- Turborepo caching speeds up builds and tests  
- Consistent tooling across web and mobile development
