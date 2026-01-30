# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

React Native map demo app built with Expo managed workflow. Uses TypeScript with strict mode enabled. Targets iOS, Android, and web platforms with the new architecture enabled.

## Development Commands

```bash
npm start        # Start Expo development server
npm run android  # Run on Android emulator
npm run ios      # Run on iOS simulator
npm run web      # Run in web browser
```

## Architecture

- **Entry point**: `index.ts` registers the root component via Expo's `registerRootComponent`
- **Main component**: `App.tsx` - currently a placeholder, serves as the app shell
- **Config**: `app.json` contains Expo configuration (app name, icons, splash screen, platform settings)
- **TypeScript**: Extends `expo/tsconfig.base` with strict mode

## Tech Stack

- Expo SDK 54 (managed workflow)
- React 19.1 / React Native 0.81
- TypeScript 5.9
- No navigation, state management, or testing frameworks configured yet
