# GitHub Copilot Instructions for TemplateApp Project

This project is a React Native + Expo template app with authentication, navigation, state management, and modern styling. Follow these guidelines for code generation and modifications.

**For app context and purpose, always refer to the main README.md file first to understand the app's functionality and layout before making code changes.**

## 📂 Project Structure Overview

```
src/
├── app/                    # Expo Router screens & layouts
├── components/            # Reusable UI components
├── hooks/                 # Custom React hooks  
├── store/                 # Global state (Zustand stores)
├── utils/                 # Pure helpers & API clients
├── provider/              # React Context providers
├── types/                 # Shared TypeScript types
└── constants/             # Theme, colors, fonts, config
tests/                     # Unit & integration tests
supabase-template/         # Complete Supabase backend setup
```

### File Organization Rules
- **Components**: Place in `src/components/` - reusable UI elements
- **Screens**: Place in `src/app/` - Expo Router handles routing
- **Hooks**: Place in `src/hooks/` - custom React hooks with `use` prefix
- **Stores**: Place in `src/store/` - Zustand stores for global state
- **Utils**: Place in `src/utils/` - pure functions, API clients, helpers
- **Types**: Place in `src/types/` - shared TypeScript interfaces
- **Constants**: Place in `src/constants/` - theme, config, static data
- **Tests**: Place in `tests/` at project root - mirror src structure

## Core Stack Overview

*   **Framework:** Expo (React Native)
*   **Language:** TypeScript
*   **Routing:** Expo Router (file-based routing)
*   **Styling:** NativeWind (Tailwind CSS)
*   **Backend & Auth:** Supabase
*   **Animations:** React Native Reanimated, Gesture Handler, Lottie
*   **Client State:** Zustand stores in `src/store/`
*   **Testing:** Jest with tests in `tests/` directory

## General Rules

*   **Terminal:** Use ; in between commands (I run windows)
*   **Language:** All new code and modifications should be in TypeScript. Prefer interfaces over types for object shapes.
*   **Styling:** This project uses **NativeWind**.
    *   Apply styles using Tailwind CSS utility classes in the `className` prop.
    *   Use `clsx` or `tailwind-merge` for conditionally applying classes.
    *   Avoid `StyleSheet.create`. For theme configuration, see `tailwind.config.js`.
    *   **Custom Theme Tokens:**
        *   Use the following custom colors in your Tailwind classes:
            - `app-primary`, `app-secondary`, `app-background`, `app-accent`, `app-brown`, `app-text`, `app-white`, `app-red`, `app-flag`
        *   Custom font families available:
            - `modak`, `press-start`, `roboto-slab`, `roboto-condensed`, `roboto`, `roboto-mono`, `molle`, `knewave`
        *   Custom spacing tokens:
            - `18` (4.5rem), `88` (22rem)
        *   Custom border radius:
            - `app` (12px)
        *   Custom box shadows:
            - `app-small`, `app-large`
    *   Example usage:
        ```tsx
        <Text className="text-app-primary font-modak shadow-app-small rounded-app p-18">Hello!</Text>
        ```
*   **Component Structure:**
    *   Functional components are preferred. Use named exports.
    *   Component files should use the `.tsx` extension.
*   **File Naming:**
    *   Use PascalCase for component files (e.g., `MyComponent.tsx`).
    *   Use kebab-case for utility files or directories (e.g., `utils/date-helpers.ts`).
*   **Imports:**
    *   Organize imports: React/Expo, then third-party libraries, then local project imports.
    *   **Use absolute path aliases (e.g., `@/components/...`)** for internal project imports.

## Key Technologies & Patterns

*   **Navigation:** This project uses **Expo Router** for file-based routing. Create new routes by adding files to the `app` directory.
*   **Animations & Gestures:**
    *   Use **React Native Reanimated** for animations. Prioritize creating new animations with features from **Reanimated 4**, as the project is transitioning.
    *   Use **React Native Gesture Handler** for gesture-based interactions.
    *   For complex 2D graphics, use **React Native Skia**.
    *   For pre-made animations, use **Lottie**.
*   **Data Fetching & Backend:**
    *   **Supabase** is the primary backend for database and authentication. Use the official Supabase client for these interactions.
    *   Reference the `supabase-template/` folder for complete database schema and setup instructions.
    *   `axios` is available for other general-purpose API requests.
*   **State Management:** For global client state (e.g., UI state, user settings), **Zustand is the preferred solution**. Place stores in `src/store/`.
*   **Custom Hooks:** Place React hooks in `src/hooks/` - use for shared logic and state management patterns.
*   **Utilities:** Place pure helper functions and API clients in `src/utils/`.
*   **Assets:**
    *   Place static assets bundled with the app (images, fonts) in the **`assets` directory**.
    *   For web-specific static files (e.g., `favicon.ico`), use the **`public` directory**.
*   **Testing:** When creating or modifying components, add tests in the `tests/` directory. Use Jest and React Native Testing Library. Mirror the `src/` structure in your test files.

## Age-Based User Features

This app implements an age-based user management system for compliance and safety:
- **13+ users**: Can access social features (following COPPA guidelines)
- **18+ users**: Have adult status for future features
- **Under 13**: Limited to basic app features only

When implementing new features, consider age-based access:
- Use `useUserAge` hook from `src/hooks/useUserAge.ts` to check user permissions
- Implement appropriate UI messaging for restricted features
- Follow patterns in existing protected routes for age verification
- Always err on the side of caution for user safety

## Core Components

The project includes several reusable components:
- `Button`: Standard button component with theme integration
- `PrettyText`: Enhanced text component with styling options
- `ShowAgreement`: Used for user agreements display

When creating new UI components, follow the patterns established in these core components for consistency.

## Supabase Implementation

- **Client Setup**: Use `supabaseClient.ts` for all interactions with Supabase
- **Environment Variables**: Required variables:
  - `EXPO_PUBLIC_SUPABASE_URL`
  - `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- **Error Handling**: Implement detailed error handling for Supabase operations
- **Diagnostics**: For debugging, use utilities in `supabaseDiagnostics.ts`
- **Database Template**: Reference the `supabase-template/` folder for complete database schema and setup instructions

## Authentication & User Management

- **Authentication Flow**: Use `useAuthStore` from `src/utils/authStore.ts` for all authentication operations
- **User Profiles**: Profile data includes username, birthdate, bio, and avatar_url
- **Anonymous Users**: Support anonymous event participation with migration to authenticated accounts
- **Age Verification**: Implement age checks for feature access using computed properties from auth store
- **Data Migration**: Use `migrate_anonymous_to_user` function for seamless user onboarding

## Theme System

This project uses a custom theme system alongside NativeWind:
- Import from `@/constants/style/theme` 
- Structure: `Theme` (complete object) or destructured components (`typography`, `colors`, `spacing`, etc.)
- Apply theme styles consistently with object spreading: `...typography.header`
- For custom components that need theme access, follow patterns in `PrettyText.tsx`

## State Management

- **Authentication**: Use `useAuthStore` from `src/store/authStore.ts` for user session management
- **Onboarding**: Use `useOnboardingStore` from `src/store/onboardingStore.ts` for onboarding state
- **New Stores**: Create in `src/store/` directory following established patterns
- **Persisted State**: For stores that need persistence, use `persist` middleware like existing stores
- **Hook Integration**: Access stores through custom hooks in `src/hooks/` when complex logic is needed

## Build & Deployment

- **Environment Setup**: Ensure all env variables are set in both:
  - Local `.env` file for development
  - EAS cloud using `eas env:create` for production builds
- **Production Builds**: Use `eas build --platform android --profile production`
- **Optimizations**: Use `.easignore` to exclude unnecessary files from builds
- **Version Management**: Version code is automatically incremented by EAS Build

## Code Quality & Best Practices

- **Type Safety**: Always use proper TypeScript types and interfaces
- **Error Boundaries**: Wrap components that might fail with error boundaries
- **Loading States**: Implement proper loading and error states for async operations
- **Accessibility**: Include accessibility labels and hints for interactive elements
- **Performance**: Use React.memo, useMemo, and useCallback where appropriate for optimization
- **Security**: Never expose sensitive data in client code; validate all user inputs