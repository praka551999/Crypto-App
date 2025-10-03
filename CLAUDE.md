# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React Native + Expo cryptocurrency tracking app using TypeScript, Zustand for state management, and React Navigation. Fetches real-time data from CoinGecko API.

## Development Commands

### Running the App
- `npm start` - Start Expo dev server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator/device (Mac only)
- `npm run web` - Run in web browser

### Development Tools
- `npm test` - Run Jest tests
- `npm run lint` - Run ESLint

### Troubleshooting
- Clear Metro cache: `npx react-native start --reset-cache`
- Clean Android build: `cd android && ./gradlew clean && cd ..`
- Clean iOS build: `cd ios && rm -rf Pods Podfile.lock && pod install && cd ..`

## Architecture

### State Management (Zustand)
- **useCryptoStore** (src/store/useCryptoStore.ts): Manages cryptocurrency data, loading states, currency (USD/EUR), view modes (compact/standard/detailed), and watchlist
- **useThemeStore** (src/store/useThemeStore.ts): Manages dark/light theme switching and theme object generation

### API Layer (src/services/coinGeckoApi.ts)
- All CoinGecko API interactions go through `CoinGeckoAPI` class
- Free tier: ~50 calls/minute, no API key required
- Methods: `getMarkets()`, `getCoinDetails()`, `getMarketChart()`, `searchCoins()`, `getTrending()`

### Navigation (src/navigation/AppNavigator.tsx)
- Bottom tab navigation with 4 screens: Home, Markets, Portfolio, Settings
- Theme-aware tab bar and headers

### Theme System (src/theme/)
- Centralized theme with dark/light color schemes
- Standardized spacing, typography, and border radius values
- Dynamic theme creation via `createTheme(isDark)` function
- Dark mode default (matches web dashboard design)

### TypeScript Path Aliases (tsconfig.json)
Configured with `@/` prefix for cleaner imports:
```typescript
import { CoinGeckoAPI } from '@services/coinGeckoApi';
import { useCryptoStore } from '@store/useCryptoStore';
import { Cryptocurrency } from '@types/crypto';
```

### Project Structure
```
src/
├── components/
│   ├── common/           # Reusable UI components
│   └── crypto/           # Crypto-specific components (CryptoCard, Sparkline)
├── screens/              # Main screen components
├── navigation/           # Navigation configuration
├── services/             # API layer (CoinGecko)
├── store/                # Zustand stores
├── theme/                # Theme system
├── types/                # TypeScript type definitions
└── utils/                # Helper functions (formatters)
```

## Key Dependencies
- **Expo SDK 54** (managed workflow)
- **React Native 0.73.2**
- **React Navigation** (bottom tabs + native stack)
- **Zustand** for state management
- **Axios** for API calls
- **react-native-svg + d3-shape** for sparkline charts
- **react-native-reanimated** + **react-native-gesture-handler** for animations

## Important Notes
- Babel configured with `react-native-reanimated/plugin` (must be last in plugins array)
- Node.js >= 18 required
- Android: Gradle handles dependencies automatically
- iOS: Requires `pod install` in ios/ directory after dependency changes
