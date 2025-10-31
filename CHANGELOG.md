# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### /feat - Frontend-backend integration with authentication system
- Created AuthContext (contexts/AuthContext.jsx) to manage authentication state across the application
- Implemented Login component (components/Login.jsx) with form validation and error handling
- Implemented Register component (components/Register.jsx) with user registration functionality
- Updated App.jsx to handle authentication flow and protect routes
- Updated LandingPage to integrate with backend API for CSV upload via expensesAPI.uploadCSV
- Updated LandingPage to support loading default CSV from backend via expensesAPI.readDefaultCSV
- Added logout functionality to both LandingPage and Dashboard components
- All API requests now include JWT authentication tokens from localStorage
- Frontend now properly handles authentication state and redirects unauthenticated users to login
- Added loading states and error handling throughout authentication flow

