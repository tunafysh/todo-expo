# Todo App with Switchable State Management

A React Native todo app built with Expo that demonstrates switching between Redux and Zustand state management backends at runtime.

## Features

- ✅ Complete Todo list with add/remove/clear functionality
- 🔄 Switch between Redux and Zustand backends
- 💾 Persistent storage with AsyncStorage
- 🎨 Modern UI with React Native Paper
- 🌗 Dark mode support
- 📱 Cross-platform (iOS, Android, Web)

## Tech Stack

- **React Native** with Expo
- **Expo Router** for navigation
- **React Native Paper** for UI components
- **Redux Toolkit** with Redux Persist
- **Zustand** with persistence middleware
- **TypeScript** for type safety

## State Management

This app showcases two popular state management solutions:

### Redux
- Full-featured state management with Redux Toolkit
- Persistent storage via Redux Persist
- Located in `hooks/db_redux.ts` and `constants/taskSlice.ts`

### Zustand
- Lightweight alternative with simple API
- Built-in persistence middleware
- Located in `hooks/db_zustand.ts`

The app uses a unified interface (`hooks/useTaskStore.ts`) that abstracts both backends, allowing seamless switching without changing component code.

## Installation

```bash
# Install dependencies
pnpm install

# Configure backend (optional)
cp .env.example .env
# Edit .env and set EXPO_PUBLIC_STORE_BACKEND to 'redux' or 'zustand'

# Start the development server
pnpm start
```

In the output, you'll find options to open the app:
- Press `a` for [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- Press `i` for [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- Press `w` for Web browser
- Scan QR code with [Expo Go](https://expo.dev/go)

## Web Support

The app runs on web with some considerations:

### First Launch
- The web version may show a loading indicator briefly while Redux Persist rehydrates from localStorage
- Material Icons are loaded from Google Fonts CDN
- All features work the same as mobile
- Backend switching on web uses `window.location.reload()` instead of expo-updates

### Key Web Optimizations
- **Conditional Imports**: `expo-updates` only loads on native platforms
- **Browser Reload**: Uses native `window.location.reload()` for backend switching
- **Material Icons**: Loaded from CDN for proper icon rendering
- **Metro Bundler**: Configured for optimal web compatibility

### Troubleshooting Web Issues
If you see a blank screen or errors on web:

1. **Clear Cache & Restart**
   ```bash
   cd /home/tunafysh/Desktop/todo
   pnpm start --clear
   # Then press 'w' for web
   ```

2. **Check Browser Console** (F12)
   - Look for errors in the Console tab
   - Should see: "🌐 Running on Web" and "✅ App mounted successfully"

3. **Hard Refresh Browser**
   - Press `Ctrl+Shift+R` (Windows/Linux) or `Cmd+Shift+R` (Mac)
   - Clears cached JavaScript bundles

4. **Clear Browser Storage**
   - Open DevTools → Application → Local Storage
   - Delete all items for localhost:8081
   - Refresh page

The web version uses the same codebase as mobile with React Native Web.

## Usage

1. **Add Tasks**: Type in the text input and press the + button or Enter
2. **Delete Tasks**: Click the trash icon next to any task
3. **Clear All**: Use the "Clear All" button to remove all tasks
4. **Switch Backend**: Edit `.env` file and change `EXPO_PUBLIC_STORE_BACKEND` to `redux` or `zustand`, then restart with `pnpm start --clear`

## Project Structure

```
├── app/
│   ├── (tabs)/
│   │   ├── index.tsx        # Main todo screen
│   │   └── explore.tsx      # Settings screen
│   └── _layout.tsx          # Root layout with providers
├── hooks/
│   ├── db_redux.ts          # Redux store configuration
│   ├── db_zustand.ts        # Zustand store configuration
│   ├── useTaskStore.ts      # Unified store interface
│   └── storeConfig.ts       # Backend preference storage
└── constants/
    └── taskSlice.ts         # Redux slice for tasks
```

## How It Works

1. **Backend Selection**: The backend is configured via the `EXPO_PUBLIC_STORE_BACKEND` environment variable in `.env`
2. **Unified Interface**: `useTaskStore` hook provides the same API regardless of backend
3. **Runtime Switching**: Change the env variable and restart the dev server with `--clear` flag
4. **Data Persistence**: Both backends persist data independently, so switching won't lose data

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Zustand](https://github.com/pmndrs/zustand)

## License

MIT
