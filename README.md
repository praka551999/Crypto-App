# Crypto Mobile App

A cross-platform mobile application for tracking cryptocurrency prices and market data, built with React Native and TypeScript.

## Features

- ✅ Real-time cryptocurrency prices from CoinGecko API
- ✅ Dark/Light theme support (matching your web dashboard design)
- ✅ Swipeable crypto cards with sparkline charts
- ✅ Pull-to-refresh for latest data
- ✅ Three view modes: Compact, Standard, Detailed
- ✅ Currency switching (USD/EUR)
- ✅ Bottom tab navigation
- ✅ TypeScript for type safety
- ✅ Zustand for state management

## Tech Stack

- **Framework:** React Native 0.73.2
- **Language:** TypeScript
- **State Management:** Zustand
- **Navigation:** React Navigation (Bottom Tabs)
- **API:** CoinGecko API
- **Charts:** react-native-svg + d3-shape
- **Gestures:** react-native-gesture-handler

## Project Structure

```
crypto-mobile-app/
├── src/
│   ├── components/
│   │   ├── common/           # Reusable components
│   │   └── crypto/           # Crypto-specific components
│   │       ├── CryptoCard.tsx
│   │       └── Sparkline.tsx
│   ├── screens/
│   │   ├── HomeScreen.tsx
│   │   ├── MarketsScreen.tsx
│   │   ├── PortfolioScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── navigation/
│   │   └── AppNavigator.tsx
│   ├── services/
│   │   └── coinGeckoApi.ts  # API service layer
│   ├── store/
│   │   ├── useCryptoStore.ts
│   │   └── useThemeStore.ts
│   ├── theme/
│   │   ├── colors.ts
│   │   └── index.ts
│   ├── types/
│   │   └── crypto.ts
│   └── utils/
│       └── formatters.ts
├── App.tsx
├── index.js
├── package.json
└── tsconfig.json
```

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn**
- **React Native CLI** - Install with: `npm install -g react-native-cli`

### For Android Development:
- **Android Studio** - [Download](https://developer.android.com/studio)
- **JDK 17** - [Download](https://www.oracle.com/java/technologies/downloads/)
- Set up Android emulator or connect physical device

### For iOS Development (Mac only):
- **Xcode** (v14 or higher) - Install from App Store
- **CocoaPods** - Install with: `sudo gem install cocoapods`
- **iOS Simulator** or physical iOS device

## Installation & Setup

### 1. Install Dependencies

```bash
cd crypto-mobile-app
npm install
```

### 2. iOS Setup (Mac only)

```bash
cd ios
pod install
cd ..
```

### 3. Android Setup

No additional setup required. Android dependencies are handled by Gradle.

## Running the App

### Start Metro Bundler

First, start the React Native development server:

```bash
npm start
```

### Run on Android

In a new terminal (keep Metro running):

```bash
npm run android
```

Or manually:
```bash
npx react-native run-android
```

### Run on iOS (Mac only)

In a new terminal (keep Metro running):

```bash
npm run ios
```

Or manually:
```bash
npx react-native run-ios
```

## Development

### Available Scripts

- `npm start` - Start Metro bundler
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator/device
- `npm run lint` - Run ESLint
- `npm test` - Run tests

### Hot Reloading

- **Android/iOS:** Double-tap `R` or shake device to reload
- **Android:** `Ctrl + M` (Windows/Linux) or `Cmd + M` (Mac) for dev menu
- **iOS:** `Cmd + D` for dev menu

## Features Overview

### Home Screen
- Displays top 50 cryptocurrencies by market cap
- Real-time price updates
- Pull-to-refresh functionality
- Sparkline charts showing 7-day price trend
- Swipeable cards for quick actions

### View Modes
1. **Compact:** Minimal view with just name, price, and 24h change
2. **Standard:** Adds 7-day sparkline chart
3. **Detailed:** Includes market cap, volume, and 24h high/low

### Settings Screen
- Toggle dark/light theme
- Switch currency (USD/EUR)
- Change view mode

### Theme System
- **Dark Mode:** Matches your web dashboard's midnight blue theme
- **Light Mode:** Clean, modern light theme
- Auto-detects system preference on first launch

## API Information

This app uses the **CoinGecko API** (free tier):
- No API key required for basic usage
- Rate limit: ~50 calls/minute
- Data updates: Every 30 seconds when app is active
- [API Documentation](https://www.coingecko.com/en/api/documentation)

## Troubleshooting

### Metro Bundler Issues

```bash
# Clear cache and restart
npx react-native start --reset-cache
```

### Android Build Fails

```bash
# Clean build
cd android
./gradlew clean
cd ..
npm run android
```

### iOS Build Fails

```bash
# Clean build
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..
npm run ios
```

### Dependencies Issues

```bash
# Remove node_modules and reinstall
rm -rf node_modules
npm install
```

## Next Steps / Roadmap

Based on the brainstorming session, here are planned features:

### Phase 2 (Next Sprint)
- [ ] Smart price alerts and notifications
- [ ] Home screen widgets
- [ ] Offline mode with caching
- [ ] Search and filter cryptocurrencies
- [ ] Watchlist/Favorites functionality

### Phase 3 (Future)
- [ ] Detailed coin pages with full charts
- [ ] Portfolio tracking
- [ ] News feed integration
- [ ] Multi-coin chart comparison
- [ ] Advanced filtering and sorting

### Phase 4 (Advanced)
- [ ] Trading integration
- [ ] AI-powered insights
- [ ] Social features
- [ ] Wearable app (Apple Watch/Wear OS)

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - Feel free to use this project for learning or commercial purposes.

## Acknowledgments

- **CoinGecko API** for cryptocurrency data
- **React Native** community for excellent tooling
- Design inspired by modern crypto dashboard interfaces

## Support

For issues or questions:
1. Check existing issues on GitHub
2. Create a new issue with detailed description
3. Include device info, React Native version, and error logs

---

**Built with ❤️ using React Native + TypeScript**
