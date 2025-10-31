# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A Personal Trainer Dashboard application built with React 19.1.1, TypeScript, Vite 5.4, and Material-UI (MUI) v7. This is a frontend-only fitness tracking application that allows users to log fitness metrics, set body composition goals, and generate personalized diet plans based on their stats.

## Development Commands

- `npm start` - Start development server with HMR (alias for `npm run dev`)
- `npm run build` - Type-check with TypeScript and build for production
- `npm run lint` - Run ESLint on the codebase
- `npm run preview` - Preview production build locally

**Important:** The build command runs TypeScript compilation (`tsc -b`) before building, which will fail if there are type errors.

## Technology Stack

- **React 19.1.1** - UI framework using React 19 features
- **TypeScript 5.9** - Type-safe development
- **Vite 5.4** - Build tool using `@vitejs/plugin-react` (Babel-based Fast Refresh)
- **Material-UI v7** - Component library (@mui/material, @mui/icons-material)
- **Emotion** - CSS-in-JS styling (@emotion/react, @emotion/styled)

## Application Architecture

### State Management
The application uses **local component state** with React hooks - there is no global state management library. All user data is managed in `App.tsx` and passed down through props.

### Data Flow Pattern
App.tsx maintains a centralized `UserData` interface containing:
- Authentication state (`isLoggedIn`, `username`)
- Profile data (`sex`, `height`)
- Current stats (`weight`, `skeletalMuscleMass`, `bodyFatPercent`, `objective`, `mealsPerDay`)
- Metrics history (array of timestamped body measurements)

Data flows downward via props, and updates flow upward via callback handlers (`onLogin`, `onUpdateProfile`, `onUpdateStats`, `onAddMetric`).

### Component Structure

**Main Components:**
- `App.tsx` - Root component managing application state and tab-based navigation
- `Login.tsx` - Authentication screen (currently accepts any credentials)
- `Profile.tsx` - User profile management (username display, sex, height, logout)
- `Goals.tsx` - Current stats & training preferences (weight, muscle mass, body fat, objective, meals per day)
- `Metrics.tsx` - Progress tracking with visual bar charts for historical data
- `MonthDiet.tsx` - Auto-generated diet plan with macro calculations and meal breakdown
- `Register.tsx` - Registration component (currently unused in main app flow)

### Key Features

**Macro Calculation Logic** (MonthDiet.tsx:29-61):
- Calculates daily macros based on lean body mass and objective
- Cutting: ~26 cal/kg LBM, Bulking: ~33 cal/kg LBM
- Protein: 2.2g/kg bodyweight
- Fats: 0.8g/kg bodyweight
- Carbs: Remaining calories divided by 4

**Metrics Tracking** (Metrics.tsx):
- Records snapshots of current stats with timestamps
- Displays three separate bar charts for weight, muscle mass, and body fat percentage
- Simple bar chart implementation using MUI Box components with dynamic height

### Styling Approach

- Uses MUI's `createTheme` with custom purple gradient palette
- Primary color: `#667eea`, Secondary: `#764ba2`
- Consistent gradient background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`
- Styled with `sx` prop (Emotion-based)
- Global styles in `index.css`

### TypeScript Configuration

- Project references architecture with separate configs
- `tsconfig.json` - Root config referencing app and node configs
- `tsconfig.app.json` - Application code configuration
- `tsconfig.node.json` - Build/config files (vite.config.ts, etc.)

### Navigation

Uses controlled tabs in App.tsx with `activeTab` state (0-3):
- Tab 0: Profile
- Tab 1: Stats (Goals component)
- Tab 2: Metrics
- Tab 3: Diet Plan (MonthDiet component)

## Current Limitations

- **No backend integration** - All data is stored in memory and lost on refresh
- **Mock authentication** - Login accepts any username/password combination
- **No data persistence** - No localStorage, session storage, or API calls
- **Register component unused** - Registration flow not implemented in main app

## Future Backend Integration Notes

When connecting to a backend, the following handlers in App.tsx will need API integration:
- `handleLogin` (App.tsx:67) - Authentication endpoint
- `handleUpdateProfile` (App.tsx:96) - PATCH /profile
- `handleUpdateStats` (App.tsx:106) - PATCH /stats
- `handleAddMetric` (App.tsx:119) - POST /metrics
