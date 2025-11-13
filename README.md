# SwiftInvoice AI

A modern, AI-powered invoice management app built with React Native (Expo) and NativeWind.

## Features

- **Dashboard**: Overview of total income, paid and pending invoices
- **AI Invoice Creator**: Create invoices using natural language or manual input
- **Invoice Preview**: View and edit invoice details before sending
- **Send Invoice**: Multiple sending options (Email, WhatsApp, PDF download)
- **Invoice Details**: Track invoice status and activity
- **Settings**: Manage business info, AI features, and subscription

## Tech Stack

- **React Native** (Expo SDK 54)
- **TypeScript**
- **NativeWind** (TailwindCSS for React Native)
- **React Navigation** (Stack Navigator)
- **React Native Gesture Handler**
- **React Native Reanimated**

## Design System

### Colors
- Background: `#0a0a0a`
- Surface: `#111213`
- Card: `#18191B`
- Primary: `#6D6AFF`
- Primary Light: `#9D9BFF`
- Secondary: `#2C2C2C`
- Text Primary: `#ffffff`
- Text Secondary: `#A9A9A9`
- Success: `#27AE60`
- Warning: `#F2C94C`
- Error: `#EB5757`

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tesssst
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Run on your preferred platform:
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## Project Structure

```
.
├── screens/              # Screen components
│   ├── DashboardScreen.tsx
│   ├── CreateInvoiceScreen.tsx
│   ├── InvoicePreviewScreen.tsx
│   ├── SendInvoiceScreen.tsx
│   ├── InvoiceDetailsScreen.tsx
│   └── SettingsScreen.tsx
├── components/           # Reusable components
│   ├── Button.tsx
│   ├── Card.tsx
│   ├── Header.tsx
│   ├── StatusBar.tsx
│   └── StatusBadge.tsx
├── types/               # TypeScript type definitions
│   └── index.ts
├── App.tsx              # Main app component with navigation
├── global.css           # Global Tailwind styles
├── tailwind.config.js   # Tailwind configuration
├── babel.config.js      # Babel configuration
└── metro.config.js      # Metro bundler configuration
```

## Screens

### 1. Dashboard
- Displays total income summary
- Shows paid and pending invoice counts
- Lists recent invoices with status badges

### 2. AI Invoice Creator
- AI-powered invoice generation with natural language
- Manual invoice creation form
- Client name, amount, and description fields

### 3. Invoice Preview
- Professional invoice layout
- Edit option before sending
- Save as draft functionality

### 4. Send Invoice
- Email sending with AI-generated messages
- Alternative sharing options (WhatsApp, Copy Link, Share, PDF)
- Customizable email message

### 5. Invoice Details
- Invoice status tracking
- Payment actions (Mark as Paid, Send Reminder)
- Activity timeline
- Edit and delete options

### 6. Settings
- Business information management
- AI features toggle
- Subscription details
- Support and privacy policy links

## Customization

### Tailwind Config
All theme colors and styles can be customized in `tailwind.config.js`.

### Typography
The app uses system fonts with monospace for amounts to maintain a professional look.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.
