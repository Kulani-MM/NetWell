# NetWell

**Your health, compounded.**

NetWell is a mobile health tracking app that gamifies wellness using accounting principles. It treats health decisions as financial transactions, with a double-entry ledger system that rewards positive behaviors and penalizes negative ones.

## Concept

The app uses familiar accounting concepts to make health tracking intuitive and motivating:

- **Asset (Allowance)**: Monthly allowance (e.g., R30k) that's locked by default
- **Income (Credits)**: Positive actions (15k steps, calorie deficit) unlock allowance for spending
- **Expense (Debits)**: Negative actions (missed goals) deduct from savings goal (Furniture Fund)
- **Goal**: Maximize "Furniture Savings" and "Unlocked Allowance" by month-end

## Tech Stack

- **Frontend**: React Native + Expo + TypeScript
- **Navigation**: React Navigation (Bottom Tabs)
- **Backend**: Supabase (PostgreSQL + Auth)
- **Integrations**: Apple HealthKit (via react-native-health)
- **Charts**: Victory Native (future)

## Project Structure

```
src/
├── components/       # Reusable UI components
├── screens/         # Main app screens
│   ├── DashboardScreen.tsx
│   ├── LogEntryScreen.tsx
│   ├── TransactionsScreen.tsx
│   └── ProfileScreen.tsx
├── navigation/      # React Navigation setup
├── models/          # TypeScript interfaces
│   ├── User.ts
│   ├── Account.ts
│   ├── Transaction.ts
│   └── DailyLog.ts
├── services/        # API and external services
│   └── supabase.ts
├── hooks/           # Custom React hooks
├── utils/           # Helper functions
└── constants/       # Colors, rewards, etc.
```

## Getting Started

### Prerequisites

- Node.js 18+
- macOS with Xcode (for iOS development)
- iOS Simulator or physical iPhone

### Installation

1. Install dependencies:
```bash
npm install
```

2. Configure Supabase:
```bash
cp .env.example .env
```

Edit `.env` with your Supabase credentials:
```
EXPO_PUBLIC_SUPABASE_URL=your-project-url.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

3. Start the development server:
```bash
npm start
```

4. Run on iOS:
```bash
npm run ios
```

## Data Models

### User
- Personal info and health goals (weight, steps, calories)

### Account
- Chart of accounts (Daily Allowance, Furniture Fund, Rewards, Penalties)
- Double-entry accounting structure

### Transaction
- General ledger entries
- Links health actions to account movements

### DailyLog
- Summary of daily health metrics
- Streak tracking

## Reward Rules

### Steps
- **15,000+ steps**: Unlock R100
- **10,000-14,999 steps**: Unlock R50
- **< 10,000 steps**: -R50 penalty

### Calories
- **At or under budget**: +R100 to Furniture Fund
- **Over budget**: -R0.50 per excess calorie

## Development Roadmap

### Phase 1: Core Functionality ✅
- [x] Project setup
- [x] Data models
- [x] Navigation structure
- [ ] Dashboard UI
- [ ] Manual log entry
- [ ] Transaction history

### Phase 2: Integration
- [ ] Supabase database setup
- [ ] Apple HealthKit integration
- [ ] Auto-sync steps
- [ ] Reward/penalty logic

### Phase 3: Polish
- [ ] Charts and analytics
- [ ] Gamification features
- [ ] TestFlight deployment

## License

Private project - All rights reserved
