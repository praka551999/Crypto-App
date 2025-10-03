# Quick Start Guide

## 🚀 Get Your Crypto App Running in 5 Minutes!

### Step 1: Install Dependencies (2 minutes)

```bash
cd crypto-mobile-app
npm install
```

This installs all required packages (~200MB download).

### Step 2: Install Expo CLI (Optional - Easiest Way)

For the fastest development experience, use Expo Go:

```bash
npm install -g expo-cli
npm install expo
```

Then update `package.json` scripts:
```json
"scripts": {
  "start": "expo start",
  "android": "expo start --android",
  "ios": "expo start --ios"
}
```

### Step 3: Run the App

**Option A: Using Expo (Recommended for Quick Testing)**

1. Install "Expo Go" app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) | [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

2. Start the development server:
```bash
npm start
```

3. Scan the QR code with your phone camera (iOS) or Expo Go app (Android)

**Option B: Using Android Emulator**

1. Open Android Studio → AVD Manager → Start an emulator

2. Run:
```bash
npm run android
```

**Option C: Using iOS Simulator (Mac only)**

```bash
npm run ios
```

### Step 4: Test the App

Once the app loads, you should see:
- ✅ List of top 50 cryptocurrencies
- ✅ Real-time prices from CoinGecko
- ✅ Pull down to refresh
- ✅ Dark theme by default
- ✅ Sparkline charts next to each coin

### Step 5: Try Features

1. **Pull to Refresh:** Drag down on the list to fetch latest prices
2. **Change Theme:** Go to Settings → Toggle "Dark Mode"
3. **Switch Currency:** Settings → Tap "USD" to change to "EUR"
4. **Change View:** Settings → Cycle through Compact/Standard/Detailed views

## Troubleshooting

### "npm install" fails
```bash
rm -rf node_modules package-lock.json
npm install
```

### Metro bundler won't start
```bash
npx react-native start --reset-cache
```

### Android build fails
Make sure Android Studio is installed and ANDROID_HOME environment variable is set.

### App crashes on launch
Check if you have an active internet connection (needed for CoinGecko API).

## What's Included

| Feature | Status |
|---------|--------|
| Real-time crypto prices | ✅ Done |
| Dark/Light themes | ✅ Done |
| Pull-to-refresh | ✅ Done |
| Sparkline charts | ✅ Done |
| 3 View modes | ✅ Done |
| Currency switching | ✅ Done |
| Bottom navigation | ✅ Done |
| TypeScript | ✅ Done |
| Responsive design | ✅ Done |

## Next Steps

See `README.md` for:
- Full setup instructions
- Development guidelines
- Planned features (alerts, widgets, offline mode, etc.)
- Troubleshooting guide

## Need Help?

1. Check `README.md` for detailed docs
2. Review the brainstorming session results in `docs/brainstorming-session-results.md`
3. Look at code comments for implementation details

**Happy coding! 🎉**
