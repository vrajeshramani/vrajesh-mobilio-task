# React User Directory

A modern, responsive React application for managing and displaying user data with advanced features.

## Features

- **Search & Filter**: Real-time search across name, email, and company
- **Sorting**: Click column headers to sort data
- **Pagination**: Configurable page sizes (5, 10, 20 items)
- **User Details**: Modal view for detailed user information
- **Authentication**: Demo login system
- **Responsive Design**: Works on all device sizes
- **Error Handling**: Comprehensive error boundaries and states
- **Performance Optimized**: Debounced search, memoized components

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── DataTable.jsx   # Main data table with sorting/pagination
│   ├── SearchBar.jsx   # Search input component
│   ├── Pagination.jsx  # Pagination controls
│   ├── UserModal.jsx   # User details modal
│   ├── LoginPage.jsx   # Authentication component
│   ├── Loader.jsx      # Loading spinner
│   ├── ErrorBoundary.jsx # Error handling
│   └── EmptyState.jsx  # Empty state component
├── hooks/              # Custom React hooks
│   ├── useAsync.js     # Async operations hook
│   ├── useDebouncedValue.js # Debouncing hook
│   └── useUsers.js     # User data management
├── api/                # API layer
│   ├── axiosClient.js  # HTTP client configuration
│   └── userService.js  # User API endpoints
├── constants/          # Application constants
│   └── index.js        # Shared constants
├── utils/              # Utility functions
│   └── index.js        # Helper functions
└── App.jsx             # Main application component
```

## Code Quality Features

- **TypeScript-ready**: Clean JavaScript with consistent patterns
- **Performance**: Memoized components and optimized re-renders
- **Accessibility**: ARIA labels, keyboard navigation, screen reader support
- **Error Handling**: Graceful error states and recovery
- **Reusable Components**: Modular, composable architecture
- **Constants Management**: Centralized configuration
- **Utility Functions**: Pure, testable helper functions

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Login with demo credentials:
   - Email: admin@example.com
   - Password: password123

## Performance Optimizations

- Debounced search (300ms delay)
- Memoized sorting and filtering
- Virtualized pagination
- Optimized re-renders with React.memo
- Efficient event handlers with useCallback

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+