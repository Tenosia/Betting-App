# BetApp

A modern TypeScript React application for placing bets on football matches with live odds integration. The application provides a comprehensive betting platform with user authentication, bet management, and payment processing capabilities.

## Features

- **User Authentication**: Secure sign-up and login functionality with Firebase Authentication
- **Live Match Odds**: Real-time football match odds from The Odds API
- **League Browsing**: Browse multiple football leagues and competitions
- **Bet Slip Management**: Select matches, choose markets, and manage your bet slip
- **Bet Placement**: Place single and accumulator bets with calculated potential winnings
- **Bet History**: View and track all your placed bets
- **Account Management**: Credit account balance and manage funds
- **Payment Integration**: Paystack integration for secure payment processing
- **Responsive Design**: Mobile-friendly interface with dedicated mobile bet slip
- **State Management**: Redux for centralized state management
- **Form Validation**: Formik and Yup for robust form handling and validation

## Tech Stack

- **Frontend Framework**: React 16.13.1
- **Language**: TypeScript 4.2.3
- **State Management**: Redux 4.0.5 with Redux Thunk
- **Routing**: React Router DOM 5.2.0
- **Styling**: SCSS with custom animations and mixins
- **Form Handling**: Formik 2.1.4 with Yup validation
- **HTTP Client**: Axios 0.19.2
- **Payment**: React Paystack 3.0.1
- **UI Components**: UIkit 3.5.4
- **Build Tool**: Create React App with React Scripts 3.4.1

## Prerequisites

- Node.js 12.16.1 or higher
- npm 6.13.4 or higher
- Yarn (recommended) or npm

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd BetApp-typescript
```

2. Install dependencies:
```bash
yarn install
# or
npm install
```

3. Create a `.env` file in the root directory and add the following environment variables:
```env
REACT_APP_ODDS_API_KEY=your_odds_api_key
REACT_APP_FIREBASE_STORE_URL=your_firebase_realtime_database_url
REACT_APP_FIREBASE_API_KEY=your_firebase_api_key
REACT_APP_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
REACT_APP_FIREBASE_PROJECT_ID=your_firebase_project_id
REACT_APP_PAYSTACK_PUBLIC_KEY=your_paystack_public_key
```

4. Start the development server:
```bash
yarn start
# or
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

## Available Scripts

### `yarn start`
Runs the app in development mode. The page will reload automatically when you make edits. You will also see any lint errors in the console.

### `yarn build`
Builds the app for production to the `build` folder. It correctly bundles React in production mode and optimizes the build for the best performance. The build is minified and filenames include hashes. Your app is ready to be deployed.

### `yarn test`
Launches the test runner in interactive watch mode. See the [Create React App testing documentation](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `yarn eject`
**Note: This is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project and copy all configuration files and dependencies into your project so you have full control over them.

## Project Structure

```
BetApp-typescript/
├── public/                 # Static assets
│   ├── css/              # Global CSS files
│   └── index.html        # HTML template
├── src/
│   ├── apis/             # API configuration
│   │   └── the-odds-api.ts
│   ├── assets/           # Static assets
│   │   ├── css/         # SCSS stylesheets
│   │   └── icons/       # SVG icons
│   ├── Components/       # React components
│   │   ├── Nav/         # Navigation components
│   │   ├── Loaders/     # Loading components
│   │   └── ...          # Other components
│   ├── pages/           # Page components
│   ├── store/           # Redux store configuration
│   │   ├── actions/    # Redux actions
│   │   └── reducers/   # Redux reducers
│   ├── types/           # TypeScript type definitions
│   ├── utils/           # Utility functions
│   ├── App.tsx          # Main app component
│   └── index.tsx        # Application entry point
├── package.json
├── tsconfig.json
└── README.md
```

## Key Components

- **App.tsx**: Main application component with routing and layout
- **AuthForm.tsx**: User authentication (login/signup) form
- **BetInfo.tsx**: Bet slip information and management
- **BetAmount.tsx**: Bet amount input and calculation
- **BookBet.tsx**: Bet placement functionality
- **LeaguesList.tsx**: League selection and navigation
- **SelectedMatchesList.tsx**: Display selected matches in bet slip
- **PlacedBetList.tsx**: History of placed bets
- **CreditAccount.tsx**: Account balance management
- **MobileBets.tsx**: Mobile-optimized bet slip

## State Management

The application uses Redux for state management with the following main state slices:

- **matches**: Available football matches
- **selectedMatches**: Matches selected for betting
- **leagues**: Available football leagues
- **authUser**: Current authenticated user
- **betAmount**: User account balance
- **placedBets**: History of placed bets
- **appLoaded**: Application loading state

## API Integration

### The Odds API
The application integrates with [The Odds API](https://the-odds-api.com/) to fetch:
- Available sports and leagues
- Match odds and betting markets
- Real-time odds updates

### Firebase
Firebase is used for:
- User authentication
- Storing user bet history
- Managing user account data

### Paystack
Paystack integration enables:
- Secure payment processing
- Account balance top-ups
- Transaction management

## Development

### Code Style
- TypeScript strict mode enabled
- ESLint configuration extends `react-app`
- SCSS for styling with BEM-like naming conventions

### Browser Support
- Production: >0.2% browser usage, not dead, not op_mini all
- Development: Last 1 version of Chrome, Firefox, and Safari

## Deployment

Before deploying, ensure:
1. All environment variables are properly configured
2. Build the production bundle: `yarn build`
3. Test the production build locally
4. Deploy the `build` folder to your hosting service

For deployment options, see the [Create React App deployment documentation](https://facebook.github.io/create-react-app/docs/deployment).

## License

This project is private and proprietary.

## Contributing

This is a private project. Contributions are not accepted at this time.
