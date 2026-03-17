# Backend Switching Guide

## Quick Start

The app supports two state management backends: **Redux** and **Zustand**.

## Configuration

Backend selection is controlled by the `EXPO_PUBLIC_STORE_BACKEND` environment variable in the `.env` file.

### Available Options:
- `redux` - Use Redux Toolkit with Redux Persist (default)
- `zustand` - Use Zustand with persistence middleware

## How to Switch Backends

1. **Stop the development server** (Ctrl+C)

2. **Edit the .env file**:
   ```bash
   EXPO_PUBLIC_STORE_BACKEND=zustand  # or 'redux'
   ```

3. **Clear cache and restart**:
   ```bash
   pnpm start --clear
   ```

4. **Reload your app** (press 'r' in terminal or refresh browser)

## Important Notes

- Changes require a full restart with cache clear (`--clear` flag)
- Both backends store data separately in AsyncStorage
- Switching backends won't delete existing data
- Each backend maintains its own persistent storage

## Verification

Check the Settings tab in the app to see which backend is currently active.

## Example

To switch from Redux to Zustand:
```bash
# Edit .env
echo "EXPO_PUBLIC_STORE_BACKEND=zustand" > .env

# Restart with clear cache
pnpm start --clear
```
