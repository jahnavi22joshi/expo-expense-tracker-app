# Expense Tracker App

A modern and clean Expense Tracker mobile application built using React Native, Expo, TypeScript, and Zustand.
This app helps users manage their income and expenses with a smooth and premium user experience.

---

## Features

* Add Income & Expense Transactions
* Edit Existing Transactions
* Delete with Confirmation Alert
* Swipe Actions for Quick Controls
* Animated Statistics Chart
* Currency Formatting (`₹ 12,500`)
* Zustand State Management
* Persistent Storage
* Toast Notifications with Undo Update
* Responsive & Premium UI
* Reusable Components
* Clean Folder Structure
* TypeScript Support

---

## Tech Stack

* React Native
* Expo
* TypeScript
* Zustand
* React Navigation
* React Native Chart Kit
* React Native Toast Message
* React Native Gesture Handler

---

## Installation

```bash
# Clone repository

# Install dependencies
npm install

# Start Expo server
npx expo start
```

---

## Project Structure

```bash
src/
 ├── components/
 ├── navigation/
 ├── screens/
 ├── store/
 ├── utils/
 ├── constants/
```

---

## State Management

The app uses Zustand for lightweight and scalable state management.

Example:

```ts
const expenses = useExpenseStore(
  (state) => state.expenses
);
```

---

## Future Improvements

* Dark Mode
* Categories & Filters
* Monthly Reports
* Cloud Sync
* Authentication
* Export PDF Reports

---

## Author

Developed by Jahnavi Joshi 🚀
