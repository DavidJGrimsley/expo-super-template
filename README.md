# Echoes of Light - React Native Template

A comprehensive React Native + Expo template featuring advanced parallax scroll views, interactive game integration, and modern UI components. Built for creating engaging mobile applications with stunning visual effects.

**NOT READY FOR USE** I just need to refine a few things after trying it out once or twice.

## 🚀 Features

- **Authentication** - Complete auth system with Supabase
- **Navigation** - Expo Router with drawer and tab navigation
- **State Management** - Zustand for global state
- **Styling** - NativeWind (Tailwind CSS for React Native)
- **Animations** - Lottie animations support
- **TypeScript** - Full TypeScript support
- **Custom Components** - Pre-built reusable components

## 📦 Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router
- **Authentication**: Supabase
- **State Management**: Zustand
- **Styling**: NativeWind (Tailwind CSS)
- **Animations**: Lottie React Native and Reanimated 4
- **TypeScript**: Full type safety
- **Storage**: AsyncStorage + Expo SecureStore

## 🎨 Components Included

### Core Components
- **Auth** - Sign in/up forms with Supabase integration
- **Account** - User profile management
- **Button** - Customizable button component
- **Container** - Layout wrapper with consistent spacing
- **Error** - Error display component with email support
- **LoadingAnim** - Lottie loading animations

### UI Components  
- **AppText** - Styled text components
- **Clock** - Digital clock component
- **ComingSoon** - Coming soon placeholder
- **DocumentPage** - Document viewer component
- **FontShowcase** - Typography demonstration
- **HeaderComponents** - Navigation header elements
- **NewestFeature** - Feature highlight component
- **PrettyText** - Enhanced text styling
- **ScreenContent** - Screen layout wrapper
- **ShowAgreement** - Terms/agreement display
- **SupabaseAPITester** - API testing utility
- **TabBarIcon** - Tab navigation icons

### 🆕 Advanced Components (New!)

#### Themed Components
- **ThemedText** - Text component that adapts to light/dark themes
- **ThemedView** - View container with automatic theme support  

#### Parallax Scroll Views
- **ParallaxScrollView** - Basic parallax header with smooth animations
- **TeamParallaxScrollView** - Advanced parallax with floating elements and dev icons
- **MultiLayerParallaxScrollView** - Multi-layer parallax with customizable backgrounds

#### Interactive Components
- **Collapsible** - Smooth expanding/collapsing content with animations
- **DevComponents** - Development showcase for all components

#### Component Development Tools
- **ComponentTitle** - Styled titles for development showcasing
- **ComponentShowcase** - Wrapper for demonstrating components during development

### 🎨 Design System

#### Colors & Theming
The template includes a comprehensive color system:
- **Primary Colors**: `app-primary`, `app-secondary`, `app-accent`
- **Status Colors**: `app-success`, `app-warning`, `app-error`, `app-info`
- **Surface Colors**: `app-surface`, `app-background`, `app-border`
- **Interactive**: `app-muted`, `app-disabled`, `app-icon`

All colors automatically adapt to light/dark themes via NativeWind classes.

#### Typography Scale
- **Title**: Large, bold headings (32px)
- **Subtitle**: Medium headings (20px)
- **Default SemiBold**: Semi-bold body text (16px)
- **Link**: Styled links with primary color
- **Default**: Regular body text (16px)
- **Small Muted**: Secondary text (14px)

#### Component Usage
1. **Access Components Showcase**: Navigate to Social → Components tab
2. **View Live Examples**: See all components with interactive demos
3. **Copy Implementation**: Each component includes usage examples
4. **Customize Colors**: Edit `src/constants/style/colors.ts`
5. **Extend Components**: Follow existing patterns for consistency

## � Project Structure

This template follows a clean, scalable folder structure:

```
src/
├── app/                    # Expo Router screens & layouts
│   ├── (drawer)/          # Drawer navigation routes
│   ├── (onboarding)/      # Onboarding flow screens  
│   ├── _layout.tsx        # Root layout
│   └── ...screens         # Auth, profile, info pages
├── components/            # Reusable UI components
├── hooks/                 # Custom React hooks
├── store/                 # Global state (Zustand stores)
├── utils/                 # Pure helpers & API clients
├── provider/              # React Context providers
├── types/                 # Shared TypeScript types
└── constants/             # Theme, colors, fonts, config
tests/                     # Unit & integration tests
supabase-template/         # Complete Supabase backend (sql for supabase.co) setup
```

### 📁 Folder Guidelines

#### `src/app/` - Screens & Navigation
File-based routing with Expo Router. Each file becomes a route.
- **What goes here**: Screen components, layouts, route groups
- **Examples**: `index.tsx`, `sign-in.tsx`, `(drawer)/_layout.tsx`
- **Pattern**: Use route groups `()` for navigation structure

#### `src/components/` - Reusable UI Components  
Presentational components that can be used across multiple screens.
- **What goes here**: Buttons, forms, cards, lists, modals
- **Examples**: `Button.tsx`, `LoadingAnim.tsx`, `Auth.tsx`
- **Pattern**: Named exports, focus on reusability

#### `src/hooks/` - Custom React Hooks
React hooks for shared logic and state management.
- **What to put here**: 
  - Data fetching hooks (`useProfile`, `useAuth`)
  - UI state hooks (`useLocalState`, `useToggle`)
  - Utility hooks (`useDebounce`, `useKeyboard`)
- **Examples**: `useUserAge.ts`, `useSupabaseAuth.ts`
- **Pattern**: Start with `use`, return objects with named properties

#### `src/store/` - Global State Management
Zustand stores for app-wide state that needs to persist across screens.
- **What to put here**:
  - Authentication state (`authStore.ts`)
  - User preferences (`settingsStore.ts`) 
  - Onboarding progress (`onboardingStore.ts`)
  - Feature flags (`featureStore.ts`)
- **Examples**: `authStore.ts`, `onboardingStore.ts`
- **Pattern**: Use `create` from Zustand, include persist for data that should survive app restarts

#### `src/utils/` - Pure Helpers & API Clients
Pure functions and API integration utilities.
- **What to put here**:
  - API clients (`supabaseClient.ts`, `apiClient.ts`)
  - Helper functions (`dateHelpers.ts`, `validation.ts`)
  - Formatters (`currency.ts`, `text.ts`)
  - Constants specific to utilities
- **Examples**: `supabaseClient.ts`, `helperFX.ts`, `cn.ts`
- **Pattern**: Pure functions, no React dependencies

#### `src/provider/` - React Context Providers
Context providers for app-wide concerns.
- **What to put here**:
  - Theme providers (`ThemeProvider.tsx`)
  - Auth context wrappers (`AuthProvider.tsx`)
  - App state providers (`AppProvider.tsx`)
- **Examples**: `AuthProvider.tsx`, `ThemeProvider.tsx`
- **Pattern**: Wrap children, provide context values

#### `src/types/` - TypeScript Definitions
Shared TypeScript interfaces and types.
- **What to put here**:
  - Database types (`database.ts`)
  - API response types (`api.ts`)
  - Component prop types (`components.ts`)
  - App-wide interfaces (`app.ts`)
- **Examples**: `index.ts` with Profile, Session, AppConfig
- **Pattern**: Export interfaces, use consistent naming

#### `src/constants/` - App Configuration
Global constants, theme, and configuration.
- **What to put here**:
  - Theme configuration (`style/theme.ts`, `style/colors.ts`)
  - App constants (`config.ts`, `features.ts`)
  - Static data (`categories.ts`, `options.ts`)
- **Examples**: `style/theme.ts`, `config.ts`
- **Pattern**: Export const objects, organize by domain

#### `tests/` - Test Files
Unit and integration tests for the application.
- **What to put here**:
  - Component tests (`Button.test.tsx`)
  - Hook tests (`useAuth.test.ts`)
  - Utility tests (`helpers.test.ts`)
  - Store tests (`authStore.test.ts`)
- **Examples**: `ageCalculationTest.ts`, `authStore.test.ts`
- **Pattern**: Mirror src structure, use `.test.ts` suffix

## 📱 Navigation Structure

### Drawer Navigation
- **Home** - Main dashboard with features overview
- **Events** - Community events and challenges
- **Resources** - Help and resource pages
- **Social** - Social features and community

### Authentication Flow
- **Sign In** - User authentication
- **Sign Up** - User registration  
- **Profile** - User profile management

### Onboarding
- **Welcome Screens** - Multi-step onboarding
- **Final Screen** - Onboarding completion with confetti animation

## 🛠️ Setup & Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd TemplateApp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a Supabase project
   - Add your Supabase credentials to environment variables
   - Set up authentication tables and RLS policies

4. **Configure environment variables**
   ```bash
   # Add to your .env file
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. **Run the development server**
   ```bash
   npm start
   ```

## Server (Generic Counter API)

This repository includes a small Express server at `server.cjs` (project root) that provides a file-backed "generic counter" API with optional Supabase sync. It's useful for simple event counters, per-player contributions, and admin overview endpoints.

Key points
- Location: `d:\ReactNativeProjects\Template\server.cjs`
- Data storage: local `data/` directory (created automatically). Each item uses a JSON file named {sanitized_itemName}_counter.json containing count, players, created, lastUpdated.
- Optional Supabase sync: when SUPABASE_URL and SUPABASE_KEY are provided the server upserts to a table (default `event_counters`) with columns like `item_name`, `count`, `last_updated`. Ensure a unique constraint on `item_name` for upsert to work.

Environment variables
- SUPABASE_URL — your Supabase URL (optional)
- SUPABASE_KEY — your Supabase service/anon key (optional)
- SUPABASE_TABLE — Supabase table name (defaults to `event_counters`)
- PORT — server port (defaults to 3000)
- CORS_ORIGIN — allowed CORS origin (defaults to '*')

Main endpoints
- GET /counter/:itemName
  - Returns { count, lastUpdated, itemName }
- POST /counter/:itemName/increment
  - Body: { "playerId": "player123" } (playerId optional)
  - Increments global counter, tracks per-player contribution, returns { count, lastUpdated, playerCount, itemName }
- GET /counter/:itemName/player/:playerId
  - Returns player-specific contribution plus global count
- GET /counters
  - Returns a summary list of all tracked items (itemName, count, lastUpdated, playerCount)
- GET /health and GET /debug
  - Health and debug info

Notes
- The server exposes the same endpoints with an `/api` prefix as well (e.g. `/api/counter/:itemName`).
- Item filenames are sanitized (lowercased, non-alphanumerics -> `-`) and suffixed with `_counter.json`.
- If Supabase is configured, the server will attempt to upsert the latest count on each increment; Supabase errors are logged but do not block the response.

Run examples
- Start server:
  - Unix/macOS: SUPABASE_URL=... SUPABASE_KEY=... PORT=3000 node server.cjs
  - Windows (PowerShell): $env:SUPABASE_URL="..."; $env:SUPABASE_KEY="..."; node server.cjs
- Example curl usage:
  - Get count: curl http://localhost:3000/counter/my-event
  - Increment (no player): curl -X POST -H "Content-Type: application/json" -d '{}' http://localhost:3000/counter/my-event/increment
  - Increment (with player): curl -X POST -H "Content-Type: application/json" -d '{"playerId":"player123"}' http://localhost:3000/counter/my-event/increment
  - Get player count: curl http://localhost:3000/counter/my-event/player/player123
  - Get all counters: curl http://localhost:3000/counters

Security & production notes
- For production, bind to a proper host, configure CORS_ORIGIN, and provide secure Supabase credentials.
- Consider using process managers (pm2) or containerization and mounting a persistent volume for the `data/` directory.
- If you rely on Supabase as the canonical store, prefer configuring and migrating the `event_counters` table and rely on the DB rather than file storage.

## 🎨 Customization Guide

### Styling with NativeWind
This template uses NativeWind for styling with a comprehensive design system:

- **Colors**: Update `src/constants/style/colors.ts` - includes light/dark theme support
- **Typography**: Modify font families in `tailwind.config.js` and use custom font classes
- **Components**: Edit component styles using semantic Tailwind classes (`app-primary`, `app-surface`, etc.)

### Advanced Component Features

#### Parallax Scroll Views
Three levels of parallax components for different use cases:

```tsx
// Basic parallax with header image
<ParallaxScrollView 
  headerImage={<YourImageComponent />}
  headerBackgroundColor={{ light: '#fff', dark: '#000' }}
>
  {/* Your content */}
</ParallaxScrollView>

// Advanced parallax with floating elements  
<TeamParallaxScrollView
  headerBackgroundColor={{ light: '#fff', dark: '#000' }}
  backgroundImage={<YourBackground />}
  floatingElement={<YourFloatingElement />}
>
  {/* Your content */}
</TeamParallaxScrollView>

// Multi-layer parallax with full customization
<MultiLayerParallaxScrollView
  headerBackgroundColor={{ light: '#fff', dark: '#000' }}
  title="Your App Name"
  backgroundGrid={<YourGrid />}
  titleElement={<YourLogo />}
  floatingElement={<YourAnimation />}
>
  {/* Your content */}
</MultiLayerParallaxScrollView>
```

#### Themed Components
All themed components automatically adapt to system theme:

```tsx
<ThemedView className="bg-app-surface p-4">
  <ThemedText type="title" className="text-app-primary">
    Automatically themed!
  </ThemedText>
</ThemedView>
```

#### Interactive Collapsibles
Create smooth collapsing content:

```tsx
<Collapsible
  title="FAQ Item"
  isOpen={isOpen}
  onToggle={setIsOpen}
  animatedOpen={true} // Enable advanced animations
>
  <ThemedText>Your collapsible content here</ThemedText>
</Collapsible>
```

### Color System Customization
The template uses a semantic color system that automatically handles light/dark themes:

1. **Edit Core Colors** in `src/constants/style/colors.ts`:
```typescript
export default {
  light: {
    primary: '#007AFF',    // Your brand color
    secondary: '#5856D6',  // Secondary brand color
    accent: '#34C759',     // Accent/success color
    // ... other colors
  },
  dark: {
    primary: '#0A84FF',    // Dark mode variant
    // ... dark mode colors
  }
}
```

2. **Update NativeWind Classes** in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      'app-primary': '#007AFF',    // Match your colors.ts
      'app-secondary': '#5856D6',
      // ... other custom colors
    }
  }
}
```

3. **Use Semantic Classes** in components:
```tsx
<View className="bg-app-primary">           {/* Primary background */}
<Text className="text-app-muted">           {/* Muted text */}
<View className="border-app-border">        {/* Consistent borders */}
```

### State Management
Global state is managed with Zustand stores:

- **Auth Store** (`~/store/authStore`): User authentication state
- **Onboarding Store** (`~/store/onboardingStore`): Onboarding progress
- Add your own stores in the `~/store/` directory following the same patterns

### Adding New Features
1. **New Screen**: Create in `src/app/` - Expo Router handles routing automatically
2. **New Component**: Add to `src/components/` - focus on reusability
3. **New Hook**: Place in `src/hooks/` - for shared React logic
4. **New Store**: Add to `src/store/` - for global state that persists
5. **New Utility**: Put in `src/utils/` - for pure helper functions
6. **New Types**: Define in `src/types/` - for shared TypeScript interfaces

### Database Integration
The template includes Supabase integration:

- Authentication is pre-configured
- Add your own database schemas
- Create API utilities in `~/utils/`

## 📚 Package Guide

### Core Dependencies
- **expo**: React Native framework
- **expo-router**: File-based navigation
- **@supabase/supabase-js**: Backend integration
- **zustand**: State management
- **nativewind**: Tailwind CSS for React Native
- **lottie-react-native**: Animations

### UI & Navigation
- **@react-navigation/drawer**: Drawer navigation
- **react-native-gesture-handler**: Touch gestures
- **react-native-reanimated**: Smooth animations
- **react-native-screens**: Native screen handling

### Storage & Security
- **@react-native-async-storage/async-storage**: Local storage
- **expo-secure-store**: Secure credential storage
- **react-native-url-polyfill**: URL polyfill for React Native

### Development Tools
- **typescript**: Type safety
- **eslint**: Code linting
- **prettier**: Code formatting

## 🚀 Deployment

### Development Build
```bash
npx expo install --fix
npx expo run:ios    # iOS
npx expo run:android # Android
```

### Production Build
```bash
npm run build:ios
npm run build:android
```

### EAS Build (Recommended)
```bash
npx eas build --platform ios
npx eas build --platform android
```

## 📝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Support

For support or questions:
- Open an issue on GitHub
- Email: support@templateapp.app

---

**Happy coding! 🚀**