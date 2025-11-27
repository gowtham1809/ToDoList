# React Native TodoList

A lightweight, cross-platform Todo List built with React Native. Designed for quick note-taking and task management with a minimal, responsive UI.

## Features
- Add, edit, and delete tasks
- Mark tasks as completed
- Persistent local storage
- Simple, accessible UI suitable for both Android and iOS

## Tech stack
- React Native
- TypeScript / JavaScript (project dependent)
- AsyncStorage for persistence


## Getting started

Prerequisites:
- Node.js (LTS)
- Yarn or npm
- Android Studio (Android) or Xcode (iOS) configured
- Java JDK (if running Android builds)

Install and run:
1. Clone
   git clone <repo-url>
   cd TodoList
2. Install dependencies
   yarn install
   # or
   npm install
3. Run Metro bundler
   yarn start
4. Run on Android
   yarn android
5. Run on iOS
   yarn ios

Notes:
- On macOS, iOS requires Xcode and CocoaPods (run `cd ios && pod install`).
- Ensure an emulator or device is connected.

## Project structure (typical)
- android/ ios/ — native projects
- src/
  - components/ — UI components
  - screens/ — screen views
  - hooks/ — custom hooks
  - store/ — state management
  - utils/ — helpers
- __tests__/ — unit and integration tests

## Scripts
- yarn start — start Metro
- yarn android — build and run on Android
- yarn ios — build and run on iOS
- yarn test — run tests
- yarn lint — run lint checks

## Contributing
- Fork the repository, create a feature branch, open a PR with clear description.
- Keep changes focused and add tests for new behavior.

## License
MIT — See LICENSE file for details.